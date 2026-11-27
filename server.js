const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- DATABASE STATE ---
let stops = [];
let routes = {};
let activeShuttles = {
  'S01': { id: 'S01', routeId: 'Route_A', lat: 0, lon: 0, speed: 15, occupancy: 'Medium', delay: 0, lastUpdated: Date.now(), stopIndex: 0, status: 'idle' },
  'S02': { id: 'S02', routeId: 'Route_B', lat: 0, lon: 0, speed: 12, occupancy: 'Low', delay: 0, lastUpdated: Date.now(), stopIndex: 0, status: 'idle' },
  'S03': { id: 'S03', routeId: 'Route_A', lat: 0, lon: 0, speed: 14, occupancy: 'Low', delay: 0, lastUpdated: Date.now(), stopIndex: 4, status: 'idle' },
  'S04': { id: 'S04', routeId: 'Route_B', lat: 0, lon: 0, speed: 16, occupancy: 'High', delay: 0, lastUpdated: Date.now(), stopIndex: 4, status: 'idle' },
  'S05': { id: 'S05', routeId: 'Route_A', lat: 0, lon: 0, speed: 10, occupancy: 'Medium', delay: 0, lastUpdated: Date.now(), stopIndex: 8, status: 'idle' }
};
let tripHistory = [];
let surveyData = [];
let mlWeights = { intercept: 15, distance: 140, occupancy: 12, traffic: 25, peakHour: 35 };

// --- 1. KML PARSER ---
function parseKml() {
  const kmlPath = path.join(__dirname, 'Untitled project.kml');
  if (!fs.existsSync(kmlPath)) {
    console.error("KML file not found!");
    return [];
  }
  const kmlData = fs.readFileSync(kmlPath, 'utf-8');
  const parsedStops = [];
  const regex = /<Placemark id="([^"]+)">[\s\S]*?<name>([^<]+)<\/name>[\s\S]*?<coordinates>([^<]+)<\/coordinates>/g;
  let match;
  while ((match = regex.exec(kmlData)) !== null) {
    const id = match[1];
    const name = match[2].trim();
    const coordsStr = match[3].trim();
    const [lon, lat] = coordsStr.split(',').map(Number);
    parsedStops.push({ id, name, lat, lon });
  }
  console.log(`Parsed ${parsedStops.length} stops from KML.`);
  return parsedStops;
}

// --- HAVERSINE DISTANCE ---
function getHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// --- 2. DATABASE SEEDERS ---
function seedSurveyData() {
  const surveyPath = path.join(__dirname, 'public', 'survey_data.json');
  if (fs.existsSync(surveyPath)) {
    surveyData = JSON.parse(fs.readFileSync(surveyPath, 'utf-8'));
    return;
  }
  
  // Generate 75 realistic responses
  const waitingTimes = ['0-5 mins', '5-10 mins', '10-15 mins', '15+ mins'];
  const waitWeights = [0.25, 0.45, 0.20, 0.10];
  const missingFreqs = ['Daily', 'Weekly', 'Rarely', 'Never'];
  const missWeights = [0.15, 0.35, 0.40, 0.10];
  const knowTimings = ['Yes', 'No', 'Partially'];
  const timingWeights = [0.20, 0.50, 0.30];
  
  function getWeightedOption(options, weights) {
    const r = Math.random();
    let sum = 0;
    for (let i = 0; i < options.length; i++) {
      sum += weights[i];
      if (r <= sum) return options[i];
    }
    return options[options.length - 1];
  }

  for (let i = 1; i <= 75; i++) {
    surveyData.push({
      id: i,
      waitingTime: getWeightedOption(waitingTimes, waitWeights),
      missFrequency: getWeightedOption(missingFreqs, missWeights),
      knowTimings: getWeightedOption(knowTimings, timingWeights),
      etaImportance: Math.floor(Math.random() * 2) + 4, // Mostly 4s and 5s
      occupancyImportance: Math.floor(Math.random() * 3) + 3, // Mostly 3s, 4s, 5s
      wouldUseRecommendation: Math.random() < 0.92 ? 'Yes' : 'No' // 92% yes
    });
  }

  if (!fs.existsSync(path.join(__dirname, 'public'))) {
    fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
  }
  fs.writeFileSync(surveyPath, JSON.stringify(surveyData, null, 2), 'utf-8');
  console.log("Seeded student survey data.");
}

function seedTripHistory() {
  const historyPath = path.join(__dirname, 'public', 'trip_history.json');
  if (fs.existsSync(historyPath)) {
    tripHistory = JSON.parse(fs.readFileSync(historyPath, 'utf-8'));
    return;
  }

  // Generate 100 trips based on routes
  const trafficOptions = ['Light', 'Normal', 'Heavy'];
  const weatherOptions = ['Sunny', 'Rainy', 'Cloudy'];
  
  for (let t = 1; t <= 100; t++) {
    const routeId = Math.random() < 0.5 ? 'Route_A' : 'Route_B';
    const activeRouteStops = routeId === 'Route_A' ? stops : [...stops].reverse();
    const traffic = trafficOptions[Math.floor(Math.random() * 3)];
    const weather = weatherOptions[Math.floor(Math.random() * 3)];
    const occupancy = Math.random() < 0.3 ? 'Low' : (Math.random() < 0.7 ? 'Medium' : 'High');
    
    // Peak hour if between 8-10 AM or 5-7 PM
    const isPeakHour = Math.random() < 0.4;
    const timeOfDay = isPeakHour ? (Math.random() < 0.5 ? "09:00" : "18:00") : "14:00";
    
    const stopLogs = [];
    let cumulativeTime = 0;
    
    activeRouteStops.forEach((stop, index) => {
      let travelTime = 0;
      let delay = 0;
      
      if (index > 0) {
        const prev = activeRouteStops[index - 1];
        const dist = getHaversineDistance(prev.lat, prev.lon, stop.lat, stop.lon);
        
        // Base travel time: distance / speed (avg 12 km/h = 3.33 m/s)
        const baseSpeed = 12; // km/h
        const baseTimeSec = (dist / baseSpeed) * 3600; // seconds
        
        // Add multipliers for traffic, weather, occupancy, peak hour
        let multiplier = 1.0;
        if (traffic === 'Heavy') multiplier += 0.4;
        if (traffic === 'Normal') multiplier += 0.15;
        if (weather === 'Rainy') multiplier += 0.2;
        if (occupancy === 'High') multiplier += 0.1;
        if (isPeakHour) multiplier += 0.3;
        
        travelTime = Math.round(baseTimeSec * multiplier + Math.random() * 10);
        delay = multiplier > 1.2 ? Math.round(travelTime * 0.15) : 0;
      }
      
      cumulativeTime += travelTime;
      
      stopLogs.push({
        stopName: stop.name,
        lat: stop.lat,
        lon: stop.lon,
        arrivalTimeOffset: cumulativeTime,
        travelTimeFromPrevious: travelTime,
        delay: delay
      });
    });

    tripHistory.push({
      tripId: `T_${1000 + t}`,
      routeId,
      shuttleId: `S0${Math.floor(Math.random() * 3) + 1}`,
      date: new Date(Date.now() - (100 - t) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      startTime: timeOfDay,
      traffic,
      weather,
      occupancy,
      isPeakHour,
      stopLogs
    });
  }

  fs.writeFileSync(historyPath, JSON.stringify(tripHistory, null, 2), 'utf-8');
  console.log("Seeded trip history logs.");
}

// --- 3. ML MODEL TRAINING ---
function trainPredictionModel() {
  const data = [];
  tripHistory.forEach(trip => {
    for (let i = 1; i < trip.stopLogs.length; i++) {
      const prev = trip.stopLogs[i - 1];
      const curr = trip.stopLogs[i];
      const dist = getHaversineDistance(prev.lat, prev.lon, curr.lat, curr.lon);
      const time = curr.travelTimeFromPrevious;
      const occVal = trip.occupancy === 'High' ? 3 : (trip.occupancy === 'Medium' ? 2 : 1);
      const trafficVal = trip.traffic === 'Heavy' ? 3 : (trip.traffic === 'Normal' ? 2 : 1);
      const isPeak = trip.isPeakHour ? 1 : 0;
      data.push({ x: [dist, occVal, trafficVal, isPeak], y: time });
    }
  });

  if (data.length === 0) return;

  // Multiple Linear Regression Weights Optimization via Gradient Descent
  let w = [120.0, 10.0, 20.0, 30.0]; // dist, occVal, trafficVal, isPeak
  let b = 15.0; // intercept
  const alpha = 0.05;
  const epochs = 1000;

  // Standardization
  const means = [0, 0, 0, 0];
  const stds = [1, 1, 1, 1];
  for (let j = 0; j < 4; j++) {
    let sum = 0;
    data.forEach(d => sum += d.x[j]);
    means[j] = sum / data.length;
    let variance = 0;
    data.forEach(d => variance += Math.pow(d.x[j] - means[j], 2));
    stds[j] = Math.sqrt(variance / data.length) || 1;
  }

  for (let epoch = 0; epoch < epochs; epoch++) {
    let gradW = [0, 0, 0, 0];
    let gradB = 0;
    
    data.forEach(d => {
      const xNorm = d.x.map((val, idx) => (val - means[idx]) / stds[idx]);
      const pred = b + xNorm.reduce((sum, val, idx) => sum + val * w[idx], 0);
      const error = pred - d.y;
      
      gradB += error;
      for (let j = 0; j < 4; j++) {
        gradW[j] += error * xNorm[j];
      }
    });

    b -= (alpha * gradB) / data.length;
    for (let j = 0; j < 4; j++) {
      w[j] -= (alpha * gradW[j]) / data.length;
    }
  }

  // Unstandardize weights
  const finalWeights = {
    intercept: b,
    distance: w[0] / stds[0],
    occupancy: w[1] / stds[1],
    traffic: w[2] / stds[2],
    peakHour: w[3] / stds[3]
  };
  
  for (let j = 0; j < 4; j++) {
    finalWeights.intercept -= (w[j] * means[j]) / stds[j];
  }

  mlWeights = finalWeights;
  console.log("Prediction Engine Weights trained:", mlWeights);
}

// --- 4. TELEMETRY & ETA PIPELINE (SIMULATING AWS RULES + LAMBDA) ---
function getHistoricalSegmentTime(routeId, fromStop, toStop) {
  // Find average travel time between these two stops in history
  let sum = 0;
  let count = 0;
  tripHistory.forEach(trip => {
    if (trip.routeId === routeId) {
      const fromIdx = trip.stopLogs.findIndex(l => l.stopName === fromStop);
      const toIdx = trip.stopLogs.findIndex(l => l.stopName === toStop);
      if (fromIdx !== -1 && toIdx !== -1 && toIdx > fromIdx) {
        // Calculate historical time between these stops
        const time = trip.stopLogs[toIdx].arrivalTimeOffset - trip.stopLogs[fromIdx].arrivalTimeOffset;
        sum += time;
        count++;
      }
    }
  });
  return count > 0 ? (sum / count) : 180; // default 3 mins
}

function processIncomingGPS(payload) {
  // Payload structure: { shuttleId, routeId, lat, lon, speed, occupancy, delay, stopIndex, status }
  const { shuttleId, routeId, lat, lon, speed, occupancy, delay, stopIndex, status } = payload;
  
  // 1. Write to DynamoDB Simulator (active state in memory)
  activeShuttles[shuttleId] = {
    id: shuttleId,
    routeId,
    lat,
    lon,
    speed,
    occupancy,
    delay,
    lastUpdated: Date.now(),
    stopIndex,
    status
  };

  // 2. AWS IoT Rules Trigger AWS Lambda to calculate ETAs
  const routeStops = routeId === 'Route_A' ? stops : [...stops].reverse();
  const predictions = [];

  // Calculate prediction for each upcoming stop
  for (let i = stopIndex + 1; i < routeStops.length; i++) {
    const targetStop = routeStops[i];
    const prevStop = routeStops[i - 1];
    
    // Distance from current GPS position to the next stop, and then from next stop to subsequent stops
    let distRemaining = 0;
    if (i === stopIndex + 1) {
      distRemaining = getHaversineDistance(lat, lon, targetStop.lat, targetStop.lon);
    } else {
      // Cumulative distance stop-to-stop
      distRemaining = getHaversineDistance(lat, lon, routeStops[stopIndex + 1].lat, routeStops[stopIndex + 1].lon);
      for (let s = stopIndex + 1; s < i; s++) {
        distRemaining += getHaversineDistance(routeStops[s].lat, routeStops[s].lon, routeStops[s + 1].lat, routeStops[s + 1].lon);
      }
    }

    // --- MODEL 1: BASELINE ETA ---
    // ETA = remaining distance / current speed (convert speed to km/h, handle zero/low speed)
    const effectiveSpeed = Math.max(speed, 5); // minimum speed 5 km/h to avoid infinity
    const baselineEtaSec = (distRemaining / effectiveSpeed) * 3600;

    // --- MODEL 2: HISTORICAL AVERAGE ---
    // Find average historical duration from current stop index to target index
    let historicalEtaSec = 0;
    // Estimated time to next stop is fractional based on progress (ratio of distance remaining to total segment distance)
    const currentSegmentTotalDist = getHaversineDistance(prevStop.lat, prevStop.lon, routeStops[stopIndex + 1].lat, routeStops[stopIndex + 1].lon) || 0.1;
    const nextStopDistRemaining = getHaversineDistance(lat, lon, routeStops[stopIndex + 1].lat, routeStops[stopIndex + 1].lon);
    const progressRatio = Math.min(Math.max(nextStopDistRemaining / currentSegmentTotalDist, 0), 1);
    
    const timeToNextStopHist = getHistoricalSegmentTime(routeId, prevStop.name, routeStops[stopIndex + 1].name) * progressRatio;
    historicalEtaSec += timeToNextStopHist;
    
    for (let s = stopIndex + 1; s < i; s++) {
      historicalEtaSec += getHistoricalSegmentTime(routeId, routeStops[s].name, routeStops[s + 1].name);
    }

    // --- MODEL 3: SIMPLE ML MODEL (Linear Regression) ---
    // Travel time = Intercept + w1 * dist + w2 * occ + w3 * traffic + w4 * isPeak
    const occVal = occupancy === 'High' ? 3 : (occupancy === 'Medium' ? 2 : 1);
    
    // Simulate ambient peak hour status (peak hour from 8-10 AM or 5-7 PM based on current system time)
    const currentHour = new Date().getHours();
    const isPeakHour = (currentHour >= 8 && currentHour <= 10) || (currentHour >= 17 && currentHour <= 19) ? 1 : 0;
    const trafficVal = delay > 0 ? 3 : (isPeakHour ? 2 : 1);

    const mlEtaSec = mlWeights.intercept + 
                     (mlWeights.distance * distRemaining) + 
                     (mlWeights.occupancy * occVal) + 
                     (mlWeights.traffic * trafficVal) + 
                     (mlWeights.peakHour * isPeakHour) + 
                     (delay * 0.8); // account for active telemetry delay slider

    predictions.push({
      stopName: targetStop.name,
      distRemainingKm: distRemaining,
      etaSeconds: {
        baseline: Math.round(baselineEtaSec),
        historical: Math.round(historicalEtaSec),
        ml: Math.round(Math.max(mlEtaSec, 10)) // prevent negative predictions
      }
    });
  }

  activeShuttles[shuttleId].predictions = predictions;

  // Broadcast updated coordinates and ETAs to clients
  broadcast({
    event: 'telemetry_updated',
    shuttle: activeShuttles[shuttleId],
    telemetryRaw: payload
  });
}

function handleTripCompleted(tripSummary) {
  // Triggered by client simulator when shuttle completes the route
  // We insert a new log into DynamoDB (tripHistory JSON database)
  const newTrip = {
    tripId: `T_${2000 + tripHistory.length}`,
    routeId: tripSummary.routeId,
    shuttleId: tripSummary.shuttleId,
    date: new Date().toISOString().split('T')[0],
    startTime: tripSummary.startTime,
    traffic: tripSummary.traffic || 'Normal',
    weather: tripSummary.weather || 'Sunny',
    occupancy: tripSummary.occupancy || 'Medium',
    isPeakHour: tripSummary.isPeakHour || false,
    stopLogs: tripSummary.stopLogs
  };

  tripHistory.push(newTrip);
  fs.writeFileSync(path.join(__dirname, 'public', 'trip_history.json'), JSON.stringify(tripHistory, null, 2), 'utf-8');
  console.log(`Trip completed and logged: ${newTrip.tripId}. Re-training model...`);
  
  // Retrain model to learn from new real-time simulated trips!
  trainPredictionModel();

  broadcast({
    event: 'trip_logged',
    trip: newTrip,
    weights: mlWeights
  });
}

let currentAreaName = "VIT Vellore Main Campus";

function updateNetworkArea(areaName, newStops) {
  if (!Array.isArray(newStops) || newStops.length < 2) return;
  stops = newStops;
  currentAreaName = areaName || "Imported Google Earth Area";
  routes = {
    'Route_A': {
      id: 'Route_A',
      name: 'Forward Loop (Route A)',
      stops: stops.map(s => s.name),
      color: '#38bdf8'
    },
    'Route_B': {
      id: 'Route_B',
      name: 'Reverse Loop (Route B)',
      stops: [...stops].reverse().map(s => s.name),
      color: '#f59e0b'
    }
  };

  // Reposition shuttles to new network
  Object.keys(activeShuttles).forEach((id, idx) => {
    const s = activeShuttles[id];
    const sIdx = Math.floor((idx * stops.length) / 5) % stops.length;
    const rId = idx % 2 === 0 ? 'Route_A' : 'Route_B';
    const rStops = rId === 'Route_A' ? stops : [...stops].reverse();
    const st = rStops[sIdx] || rStops[0];
    s.routeId = rId;
    s.stopIndex = sIdx;
    s.lat = st.lat;
    s.lon = st.lon;
    s.status = 'idle';
  });

  broadcast({
    event: 'network_updated',
    areaName: currentAreaName,
    stops: stops,
    routes: routes,
    shuttles: activeShuttles
  });
  console.log(`Updated network to ${currentAreaName} with ${stops.length} stops.`);
}

function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(msg);
    }
  });
}

// --- WebSocket Connection ---
wss.on('connection', (ws) => {
  console.log("Client connected via WebSocket");
  
  // Send initial data to client
  ws.send(JSON.stringify({
    event: 'init_data',
    areaName: currentAreaName,
    shuttles: activeShuttles,
    stops: stops,
    routes: routes,
    mlWeights: mlWeights
  }));

  ws.on('message', (message) => {
    try {
      const payload = JSON.parse(message);
      
      // AWS IoT Core entry point router
      if (payload.event === 'telemetry') {
        processIncomingGPS(payload.data);
      } else if (payload.event === 'trip_completed') {
        handleTripCompleted(payload.data);
      } else if (payload.event === 'update_network') {
        updateNetworkArea(payload.data.areaName, payload.data.stops);
      }
    } catch (err) {
      console.error("Error parsing WebSocket message:", err);
    }
  });

  ws.on('close', () => {
    console.log("Client disconnected");
  });
});

// --- REST API ENDPOINTS ---
app.get('/api/stops', (req, res) => res.json(stops));
app.get('/api/routes', (req, res) => res.json(routes));
app.get('/api/telemetry', (req, res) => res.json(activeShuttles));
app.get('/api/trips', (req, res) => res.json(tripHistory));
app.get('/api/survey', (req, res) => res.json(surveyData));
app.get('/api/network', (req, res) => res.json({ areaName: currentAreaName, stops, routes, shuttles: activeShuttles }));
app.post('/api/network', (req, res) => {
  const { areaName, stops: newStops } = req.body;
  if (Array.isArray(newStops) && newStops.length >= 2) {
    updateNetworkArea(areaName, newStops);
    return res.json({ success: true, areaName: currentAreaName, stopsCount: stops.length });
  }
  return res.status(400).json({ error: "Invalid stops array (minimum 2 required)" });
});

// Start initialization
stops = parseKml();
// Initialize starting coordinates for the 5 shuttles from their start stop index
Object.keys(activeShuttles).forEach(id => {
  const s = activeShuttles[id];
  const routeStops = s.routeId === 'Route_A' ? stops : [...stops].reverse();
  const startStop = routeStops[s.stopIndex] || routeStops[0];
  s.lat = startStop.lat;
  s.lon = startStop.lon;
});
routes = {
  'Route_A': {
    id: 'Route_A',
    name: 'Academic-to-Hostels (Route A)',
    stops: stops.map(s => s.name),
    color: '#3498db'
  },
  'Route_B': {
    id: 'Route_B',
    name: 'Hostels-to-Academic (Route B)',
    stops: [...stops].reverse().map(s => s.name),
    color: '#f1c40f'
  }
};

seedSurveyData();
seedTripHistory();
trainPredictionModel();

server.listen(PORT, () => {
  console.log(`VIT Shuttle Server running on http://localhost:${PORT}`);
});
