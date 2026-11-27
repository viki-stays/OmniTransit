const fs = require('fs');
const { spawnSync } = require('child_process');

const chromeExe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// ============================================================================
// 1. TWO-PAGE CONCISE PROJECT WRITE-UP (A4 Portrait)
// ============================================================================
const writeupHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>OmniTransit — 2-Page Project Write-Up</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #ffffff;
    color: #1e293b;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    font-size: 9pt;
    line-height: 1.38;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .page {
    width: 210mm;
    height: 297mm;
    padding: 11mm 13mm 12mm 13mm;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #ffffff;
  }

  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* Header Banner (Page 1) */
  .hero-header {
    background: linear-gradient(135deg, #0f172a 0%, #0369a1 100%);
    color: #ffffff;
    border-radius: 6pt;
    padding: 10pt 14pt;
    margin-bottom: 8pt;
  }

  .hero-kicker {
    font-size: 7.2pt;
    font-weight: 700;
    letter-spacing: 0.9pt;
    text-transform: uppercase;
    color: #7dd3fc;
    margin-bottom: 3pt;
  }

  .hero-title {
    font-size: 15.5pt;
    font-weight: 800;
    line-height: 1.18;
    letter-spacing: -0.2pt;
    margin-bottom: 3pt;
  }

  .hero-sub {
    font-size: 8.6pt;
    color: #e0f2fe;
    line-height: 1.3;
  }

  /* KPI Strip */
  .kpi-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 7pt;
    margin-bottom: 9pt;
  }

  .kpi-card {
    background: #f8fafc;
    border: 0.75pt solid #cbd5e1;
    border-top: 2.5pt solid #0284c7;
    border-radius: 4pt;
    padding: 5pt 7pt;
    text-align: center;
  }

  .kpi-val {
    font-size: 12pt;
    font-weight: 800;
    color: #0369a1;
    line-height: 1.15;
  }

  .kpi-lbl {
    font-size: 7pt;
    font-weight: 600;
    color: #475569;
    text-transform: uppercase;
    margin-top: 2pt;
  }

  /* Running Header (Page 2) */
  .running-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7.5pt;
    font-weight: 700;
    color: #475569;
    text-transform: uppercase;
    letter-spacing: 0.5pt;
    border-bottom: 1.5pt solid #0284c7;
    padding-bottom: 4pt;
    margin-bottom: 9pt;
  }

  /* Section Headings */
  .sec-title {
    font-size: 10pt;
    font-weight: 800;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.4pt;
    border-left: 3pt solid #0284c7;
    padding-left: 6pt;
    margin-bottom: 5pt;
  }

  .card {
    background: #f8fafc;
    border: 0.75pt solid #e2e8f0;
    border-radius: 5pt;
    padding: 7.5pt 9.5pt;
    margin-bottom: 8pt;
  }

  p {
    margin-bottom: 4.5pt;
    text-align: justify;
  }

  p:last-child {
    margin-bottom: 0;
  }

  ul.clean-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  ul.clean-list li {
    position: relative;
    padding-left: 10pt;
    margin-bottom: 3.5pt;
    font-size: 8.7pt;
    line-height: 1.33;
  }

  ul.clean-list li::before {
    content: "\\25B8";
    position: absolute;
    left: 0;
    color: #0284c7;
    font-weight: 800;
  }

  /* Grid Layouts */
  .grid-2 {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 9pt;
    align-items: stretch;
  }

  .grid-60-40 {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    gap: 9pt;
    align-items: stretch;
  }

  /* Photo Showcase Cards */
  .photo-box {
    background: #0f172a;
    border: 1pt solid #1e293b;
    border-radius: 5pt;
    padding: 5pt;
    margin-bottom: 8pt;
  }

  .photo-box img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 3pt;
    object-fit: cover;
  }

  .photo-cap {
    font-size: 7.8pt;
    color: #e2e8f0;
    padding: 4.5pt 3pt 1pt 3pt;
    line-height: 1.3;
  }

  .photo-cap b {
    color: #38bdf8;
  }

  /* Hardware Mini Row */
  .hw-wrap {
    display: grid;
    grid-template-columns: 76pt minmax(0, 1fr);
    gap: 7pt;
    align-items: center;
  }

  .hw-wrap img {
    width: 76pt;
    height: 76pt;
    object-fit: cover;
    border-radius: 4pt;
    border: 0.75pt solid #cbd5e1;
  }

  /* Pipeline Pill Strip */
  .pipe-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 5pt;
    margin-bottom: 7pt;
  }

  .pipe-step {
    background: #eff6ff;
    border: 0.75pt solid #bfdbfe;
    border-radius: 4pt;
    padding: 4pt 5pt;
    text-align: center;
  }

  .pipe-step .step-num {
    font-size: 7pt;
    font-weight: 800;
    color: #0284c7;
    text-transform: uppercase;
  }

  .pipe-step .step-name {
    font-size: 7.8pt;
    font-weight: 700;
    color: #0f172a;
    margin-top: 1pt;
  }

  /* Compact Table */
  table.bench {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.1pt;
    margin-top: 4pt;
    background: #ffffff;
  }

  table.bench th {
    background: #0f172a;
    color: #ffffff;
    font-weight: 700;
    text-align: left;
    padding: 4pt 5.5pt;
    font-size: 7.6pt;
    text-transform: uppercase;
  }

  table.bench td {
    padding: 4pt 5.5pt;
    border-bottom: 0.6pt solid #e2e8f0;
  }

  table.bench tr.best-row {
    background: #f0f9ff;
    font-weight: 700;
    color: #0369a1;
  }

  .chart-inset {
    background: #ffffff;
    border: 0.75pt solid #cbd5e1;
    border-radius: 4pt;
    padding: 4pt;
    text-align: center;
  }

  .chart-inset img {
    width: 100%;
    max-height: 37mm;
    object-fit: contain;
    display: block;
  }

  .chart-cap {
    font-size: 7.3pt;
    color: #475569;
    margin-top: 2.5pt;
  }

  /* Summary Banner */
  .conclusion-box {
    background: #f0f9ff;
    border: 0.75pt solid #bae6fd;
    border-left: 3.5pt solid #0284c7;
    border-radius: 4pt;
    padding: 6.5pt 9pt;
    font-size: 8.5pt;
    line-height: 1.35;
  }

  /* Page Footer */
  .page-footer {
    position: absolute;
    bottom: 6mm;
    left: 13mm;
    right: 13mm;
    display: flex;
    justify-content: space-between;
    font-size: 7.5pt;
    color: #64748b;
    border-top: 0.6pt solid #cbd5e1;
    padding-top: 3pt;
  }
</style>
</head>
<body>

<!-- ============================= PAGE 1 ============================= -->
<div class="page">
  <div class="hero-header">
    <div class="hero-kicker">VIT Vellore &bull; Smart Campus Mobility, IoT &amp; Cloud Computing Project</div>
    <div class="hero-title">OmniTransit: IoT Digital Twin, Serverless AWS Telemetry &amp; Adaptive ML Campus Shuttle ETA Platform</div>
    <div class="hero-sub">Eliminating blind shuttle waiting through real-time ESP32 GPS telemetry, Google Earth KML geospatial routing, and online multivariate arrival prediction.</div>
  </div>

  <div class="kpi-row">
    <div class="kpi-card">
      <div class="kpi-val">24.5 sec</div>
      <div class="kpi-lbl">ML ETA Mean Error (91.8%)</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-val">&lt; 35 ms</div>
      <div class="kpi-lbl">AWS Cloud Latency</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-val">5 Shuttles</div>
      <div class="kpi-lbl">16 Stops &bull; Dual Loops</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-val">$0.00 / mo</div>
      <div class="kpi-lbl">Idle Serverless Cost</div>
    </div>
  </div>

  <div class="card">
    <div class="sec-title">1. Problem Statement &amp; Project Overview</div>
    <p>On large campuses like VIT Vellore, commuters experience unpredictable shuttle arrivals, congestion hotspots, and zero live fleet visibility. In a campus survey (<em>N</em> = 75), <b>70.3%</b> reported waiting over 10 minutes without arrival cues and <b>82.7%</b> cited peak-hour crowding uncertainty. <b>OmniTransit</b> resolves this via a full-stack digital twin combining vehicle-mounted ESP32 GPS nodes, an event-driven AWS Serverless backend (<code>eu-north-1</code>), and an interactive Command Center supporting live arrival estimation and stress testing.</p>
  </div>

  <div class="photo-box">
    <img src="assets/command_center.png" alt="OmniTransit Live Transit Command Center" style="max-height: 112mm;">
    <div class="photo-cap"><b>Fig. 1 — OmniTransit Live Transit Command Center:</b> Satellite fleet map for VIT Vellore Main Campus displaying 16 stops across Forward Route A and Reverse Route B, 5 active shuttles (<code>S01–S05</code>) with live seat occupancy, Google Earth <code>.KML</code> drop-in route import, and interactive Weather / Bottleneck stress toggles.</div>
  </div>

  <div class="grid-2">
    <div class="card" style="margin-bottom: 0;">
      <div class="sec-title">2. IoT Edge Node &amp; Digital Twin</div>
      <div class="hw-wrap">
        <img src="frontend/public/images/esp32-board.png" alt="ESP32 Hardware Node">
        <div>
          <ul class="clean-list">
            <li><b>Microcontroller:</b> ESP32-WROOM-32 with OLED status readout &amp; Wi-Fi telemetry.</li>
            <li><b>GNSS Receiver:</b> u-blox NEO-6M parsing 1 Hz <code>$GPRMC</code> NMEA sentences.</li>
            <li><b>Map-Matching:</b> Haversine snap-to-track filters GPS drift along KML loops.</li>
            <li><b>Security:</b> TLS 1.2 X.509 MQTT publish to AWS IoT Core.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom: 0;">
      <div class="sec-title">3. Core Platform Capabilities</div>
      <ul class="clean-list">
        <li><b>Universal KML Routing:</b> Drop any Google Earth <code>.KML</code> file to instantly auto-configure campus stops and bidirectional loops.</li>
        <li><b>Disruption &amp; Weather Simulator:</b> Simulates monsoon rain drag (30% speed penalty) and 80 m bottleneck zones (4 km/h crawl) for resilience testing.</li>
        <li><b>Smart Shuttle Finder:</b> Recommends the optimal approaching unit between user-selected Boarding and Destination stops.</li>
        <li><b>Real-Time WebSocket Sync:</b> Sub-15 ms UI updates across fleet status, speeds, and seat capacity bars.</li>
      </ul>
    </div>
  </div>

  <div class="page-footer">
    <span>OmniTransit &bull; Smart Campus Shuttle Tracking &amp; ETA Platform (VIT Vellore)</span>
    <span>Page 1 of 2</span>
  </div>
</div>

<!-- ============================= PAGE 2 ============================= -->
<div class="page">
  <div class="running-header">
    <span>OmniTransit &bull; Serverless AWS Cloud Pipeline &amp; ML Benchmarks</span>
    <span>VIT Vellore &bull; Page 2 of 2</span>
  </div>

  <div class="sec-title">4. Event-Driven Serverless AWS Cloud Architecture</div>
  <div class="pipe-strip">
    <div class="pipe-step">
      <div class="step-num">Stage 1 &bull; Edge</div>
      <div class="step-name">ESP32 TLS 1.2 MQTT</div>
    </div>
    <div class="pipe-step">
      <div class="step-num">Stage 2 &bull; Broker</div>
      <div class="step-name">AWS IoT Core Rule</div>
    </div>
    <div class="pipe-step">
      <div class="step-num">Stage 3 &bull; Compute</div>
      <div class="step-name">AWS Lambda (31.4 ms)</div>
    </div>
    <div class="pipe-step">
      <div class="step-num">Stage 4 &bull; Store &amp; API</div>
      <div class="step-name">DynamoDB + WebSocket</div>
    </div>
  </div>

  <div class="photo-box">
    <img src="assets/aws_cloud_ui.png" alt="OmniTransit AWS Cloud Pipeline UI" style="max-height: 105mm;">
    <div class="photo-cap"><b>Fig. 2 — AWS Cloud Pipeline &amp; Serverless Inspector:</b> End-to-end cloud link inspecting live MQTT packets on topic <code>VIT/CAMPUS/SHUTTLE/TELEMETRY</code>, serverless execution logs in <code>PROCESSSHUTTLETELEMETRY</code> (Node.js 20), and NoSQL persistence inside Amazon DynamoDB table <code>ShuttleTelemetry (Live)</code>.</div>
  </div>

  <div class="grid-60-40">
    <div class="card" style="margin-bottom: 0;">
      <div class="sec-title">5. Multi-Model ETA Prediction Engine</div>
      <p style="margin-bottom: 5pt;">To prevent static schedule drift, OmniTransit runs three progressively smarter ETA predictors in parallel and feeds live segment errors back into online training:</p>
      <ul class="clean-list">
        <li><b>Model 1 — Kinematic Physics:</b> Instantaneous distance-over-speed calculation using real-time smoothed velocity.</li>
        <li><b>Model 2 — Historical Segment Lookup:</b> Combines spatial segment baselines with empirical stop dwell averages (e.g., Foodys &amp; SMV bottlenecks).</li>
        <li><b>Model 3 — Online Multivariate Regression:</b> Z-score normalized gradient-descent predictor adapting dynamically to current speed, remaining stops, weather drag, and congestion state.</li>
      </ul>

      <table class="bench">
        <thead>
          <tr>
            <th>ETA Prediction Model</th>
            <th>MAE Error</th>
            <th>Accuracy</th>
            <th>Latency</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Model 1: Kinematic Baseline</td>
            <td>82.4 sec</td>
            <td>71.6%</td>
            <td>&lt; 1 ms</td>
          </tr>
          <tr>
            <td>Model 2: Historical Lookup</td>
            <td>48.2 sec</td>
            <td>83.9%</td>
            <td>2.1 ms</td>
          </tr>
          <tr class="best-row">
            <td>Model 3: Online Multivariate ML</td>
            <td>24.5 sec</td>
            <td>91.8%</td>
            <td>4.8 ms</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div style="display: flex; flex-direction: column; gap: 7pt;">
      <div class="chart-inset">
        <img src="paper_figures/fig4_error_convergence.png" alt="ETA Error Convergence">
        <div class="chart-cap"><b>Fig. 3 — Error Convergence:</b> Online ML stabilizes to 24.5 s MAE vs. 82.4 s kinematic baseline.</div>
      </div>

      <div class="card" style="margin-bottom: 0; padding: 6.5pt 8.5pt;">
        <div class="sec-title" style="font-size: 9pt; margin-bottom: 4pt;">6. Cloud Latency &amp; Cost</div>
        <ul class="clean-list">
          <li><b>Lambda Compute:</b> 31.4 ms mean execution.</li>
          <li><b>DynamoDB Write:</b> 4.2 ms partition-key lookup.</li>
          <li><b>Idle Cost:</b> <b>$0.00/mo</b> via pay-per-request serverless billing.</li>
        </ul>
      </div>
    </div>
  </div>

  <div class="conclusion-box" style="margin-top: 8pt;">
    <b>Conclusion &amp; Next-Phase Deployment:</b> OmniTransit delivers a low-cost, high-accuracy campus transit digital twin achieving <b>91.8% ETA accuracy</b> and sub-35 ms serverless cloud processing. Phase 2 focuses on IP67 weatherproof vehicle enclosures with 12V-to-5V buck converters, automated fleet dispatch balancing, and student push alerts.
  </div>

  <div class="page-footer">
    <span>OmniTransit &bull; Smart Campus Shuttle Tracking &amp; ETA Platform (VIT Vellore)</span>
    <span>Page 2 of 2</span>
  </div>
</div>

</body>
</html>`;

// ============================================================================
// 2. A3 LANDSCAPE SHOWCASE POSTER (420mm x 297mm, 1 Page)
// ============================================================================
const posterHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>OmniTransit — A3 Project Poster</title>
<style>
  @page {
    size: A3 landscape;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #e2e8f0;
    color: #0f172a;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .poster {
    width: 420mm;
    height: 297mm;
    padding: 9mm 11mm 8mm 11mm;
    background: #f1f5f9;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }

  /* Top Banner */
  .poster-header {
    background: linear-gradient(125deg, #091326 0%, #0f172a 45%, #0369a1 100%);
    color: #ffffff;
    border-radius: 8pt;
    padding: 10pt 16pt;
    display: grid;
    grid-template-columns: minmax(0, 1.85fr) minmax(0, 1fr);
    gap: 14pt;
    align-items: center;
    box-shadow: 0 3pt 10pt rgba(15, 23, 42, 0.18);
  }

  .banner-kicker {
    font-size: 9pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.2pt;
    color: #38bdf8;
    margin-bottom: 3pt;
  }

  .banner-title {
    font-size: 21pt;
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -0.3pt;
    margin-bottom: 4pt;
  }

  .banner-sub {
    font-size: 10.5pt;
    color: #cbd5e1;
    line-height: 1.28;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6pt;
  }

  .kpi-pill {
    background: rgba(255, 255, 255, 0.1);
    border: 1pt solid rgba(56, 189, 248, 0.35);
    border-radius: 5pt;
    padding: 5pt 8pt;
    text-align: center;
  }

  .kpi-pill .val {
    font-size: 15pt;
    font-weight: 800;
    color: #38bdf8;
    line-height: 1.1;
  }

  .kpi-pill .lbl {
    font-size: 7.8pt;
    font-weight: 600;
    color: #e2e8f0;
    text-transform: uppercase;
    margin-top: 2pt;
  }

  /* 3-Column Poster Body */
  .poster-body {
    display: grid;
    grid-template-columns: 26fr 48fr 26fr;
    gap: 8mm;
    flex: 1;
    margin: 6mm 0 5mm 0;
    min-height: 0;
  }

  .col-stack {
    display: flex;
    flex-direction: column;
    gap: 5.5mm;
    height: 100%;
    min-height: 0;
  }

  .panel {
    background: #ffffff;
    border: 1pt solid #cbd5e1;
    border-radius: 7pt;
    padding: 9pt 11pt;
    box-shadow: 0 2pt 6pt rgba(15, 23, 42, 0.06);
  }

  .panel-head {
    font-size: 11.5pt;
    font-weight: 800;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.4pt;
    border-bottom: 2pt solid #0284c7;
    padding-bottom: 3.5pt;
    margin-bottom: 6pt;
    display: flex;
    align-items: center;
    gap: 6pt;
  }

  .badge-num {
    background: #0284c7;
    color: #ffffff;
    font-size: 9pt;
    font-weight: 800;
    width: 16pt;
    height: 16pt;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .panel p {
    font-size: 9.8pt;
    line-height: 1.36;
    color: #334155;
    margin-bottom: 5pt;
  }

  ul.poster-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  ul.poster-list li {
    position: relative;
    padding-left: 11pt;
    margin-bottom: 4.5pt;
    font-size: 9.6pt;
    line-height: 1.34;
    color: #1e293b;
  }

  ul.poster-list li:last-child {
    margin-bottom: 0;
  }

  ul.poster-list li::before {
    content: "\\25B8";
    position: absolute;
    left: 0;
    color: #0284c7;
    font-weight: 900;
  }

  /* Hardware Split */
  .hw-poster {
    display: grid;
    grid-template-columns: 88pt minmax(0, 1fr);
    gap: 9pt;
    align-items: center;
  }

  .hw-poster img {
    width: 88pt;
    height: 88pt;
    object-fit: cover;
    border-radius: 5pt;
    border: 1pt solid #94a3b8;
  }

  /* Center Screenshot Cards */
  .ui-panel {
    background: #0f172a;
    border: 1.5pt solid #1e293b;
    border-radius: 7pt;
    padding: 7pt 9pt;
    color: #f8fafc;
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .ui-panel-head {
    font-size: 10pt;
    font-weight: 800;
    color: #38bdf8;
    text-transform: uppercase;
    letter-spacing: 0.3pt;
    margin-bottom: 5pt;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 6pt;
    white-space: nowrap;
  }

  .ui-tag {
    background: rgba(56, 189, 248, 0.16);
    border: 0.8pt solid #38bdf8;
    color: #bae6fd;
    font-size: 7.4pt;
    padding: 1.5pt 6pt;
    border-radius: 10pt;
    white-space: nowrap;
  }

  .ui-panel img {
    width: auto;
    max-width: 100%;
    height: 77mm;
    margin: 0 auto;
    display: block;
    border-radius: 4pt;
    border: 0.75pt solid #334155;
  }

  .ui-cap {
    font-size: 8.6pt;
    color: #cbd5e1;
    margin-top: 5pt;
    line-height: 1.28;
  }

  /* Flow Bar under Center Screenshots */
  .flow-bar {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 5pt;
    background: #ffffff;
    border: 1pt solid #cbd5e1;
    border-radius: 6pt;
    padding: 5.5pt 8pt;
  }

  .flow-node {
    background: #f0f9ff;
    border: 0.8pt solid #7dd3fc;
    border-radius: 4pt;
    padding: 4pt 6pt;
    text-align: center;
  }

  .flow-node b {
    display: block;
    font-size: 8.6pt;
    color: #0369a1;
  }

  .flow-node span {
    font-size: 7.6pt;
    color: #334155;
  }

  /* Right Column Table & Chart */
  table.poster-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9pt;
    margin-bottom: 6pt;
  }

  table.poster-table th {
    background: #0f172a;
    color: #ffffff;
    text-align: left;
    padding: 4.5pt 6pt;
    font-size: 8.2pt;
    text-transform: uppercase;
  }

  table.poster-table td {
    padding: 4.5pt 6pt;
    border-bottom: 0.75pt solid #e2e8f0;
  }

  table.poster-table tr.hl {
    background: #e0f2fe;
    color: #0369a1;
    font-weight: 800;
  }

  .poster-chart {
    border: 0.75pt solid #cbd5e1;
    border-radius: 5pt;
    padding: 4pt;
    text-align: center;
    background: #ffffff;
  }

  .poster-chart img {
    width: 100%;
    max-height: 44mm;
    object-fit: contain;
    display: block;
  }

  .poster-chart span {
    display: block;
    font-size: 8pt;
    color: #475569;
    margin-top: 2pt;
  }

  /* Poster Footer */
  .poster-footer {
    background: #0f172a;
    color: #cbd5e1;
    border-radius: 5pt;
    padding: 5pt 12pt;
    font-size: 8.5pt;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .poster-footer strong {
    color: #38bdf8;
  }
</style>
</head>
<body>

<div class="poster">
  <!-- TOP HEADER -->
  <div class="poster-header">
    <div>
      <div class="banner-kicker">VIT Vellore &bull; Smart Campus IoT, Cloud Serverless &amp; Machine Learning Showcase</div>
      <div class="banner-title">OmniTransit: Real-Time Campus Shuttle Digital Twin &amp; Adaptive ML ETA Engine</div>
      <div class="banner-sub">End-to-end ESP32 GPS telemetry, AWS Serverless processing, Google Earth KML universal routing &amp; live commuter arrival intelligence.</div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-pill">
        <div class="val">91.8%</div>
        <div class="lbl">ML ETA Accuracy (24.5s MAE)</div>
      </div>
      <div class="kpi-pill">
        <div class="val">&lt; 35 ms</div>
        <div class="lbl">Cloud Telemetry Latency</div>
      </div>
      <div class="kpi-pill">
        <div class="val">16 Stops</div>
        <div class="lbl">5 Shuttles &bull; Dual Loops</div>
      </div>
      <div class="kpi-pill">
        <div class="val">$0.00/mo</div>
        <div class="lbl">Idle Serverless Cost</div>
      </div>
    </div>
  </div>

  <!-- 3-COLUMN BODY -->
  <div class="poster-body">
    <!-- COLUMN 1: PROBLEM, HARDWARE, GEOSPATIAL -->
    <div class="col-stack">
      <div class="panel">
        <div class="panel-head"><span class="badge-num">1</span>Problem &amp; Campus Survey (N = 75)</div>
        <p>Unscheduled delays and peak-hour bottlenecks force blind shuttle waiting across large university campuses.</p>
        <ul class="poster-list">
          <li><b>70.3%</b> wait more than 10 minutes without live vehicle location.</li>
          <li><b>82.7%</b> experience uncertainty over bus seat availability at peak hours.</li>
          <li><b>Zero Hardware Visibility:</b> Traditional timetables ignore monsoon weather drag and gate/Foodys bottlenecks.</li>
        </ul>
      </div>

      <div class="panel">
        <div class="panel-head"><span class="badge-num">2</span>IoT Edge Hardware Node</div>
        <div class="hw-poster">
          <img src="frontend/public/images/esp32-board.png" alt="ESP32 GPS Node">
          <ul class="poster-list">
            <li><b>ESP32-WROOM-32:</b> Dual-core edge controller with live OLED telemetry display.</li>
            <li><b>u-blox NEO-6M GPS:</b> Parses 1 Hz NMEA <code>$GPRMC</code> coordinate frames.</li>
            <li><b>TLS 1.2 MQTT:</b> X.509 certificate-secured payload streaming at 1 Hz.</li>
          </ul>
        </div>
      </div>

      <div class="panel" style="flex: 1;">
        <div class="panel-head"><span class="badge-num">3</span>Universal KML &amp; Stress Engine</div>
        <ul class="poster-list">
          <li><b>Plug-and-Play KML Import:</b> Parses any Google Earth <code>.KML</code> export to generate custom campus stops and Forward (A) / Reverse (B) route loops.</li>
          <li><b>Haversine Snap-to-Track:</b> Eliminates GPS urban multipath jitter along road splines.</li>
          <li><b>Disruption Simulation:</b> Injects monsoon rain drag (30% slowdown) and 80 m road bottlenecks (4 km/h crawl) in real time.</li>
          <li><b>Smart Shuttle Finder:</b> Ranks optimal approaching shuttles for any Boarding &rarr; Destination pair.</li>
        </ul>
      </div>
    </div>

    <!-- COLUMN 2: GIVEN SCREENSHOTS SHOWCASE -->
    <div class="col-stack" style="justify-content: space-between;">
      <div class="ui-panel">
        <div class="ui-panel-head">
          <span>Live Transit Command Center</span>
          <span class="ui-tag">VIT Vellore &bull; 5 Active Units</span>
        </div>
        <img src="assets/command_center.png" alt="OmniTransit Live Transit Command Center">
        <div class="ui-cap"><b>Command Center UI:</b> Interactive satellite map tracking shuttles <code>S01–S05</code> across 16 campus stops, live seat capacity bars, Google Earth KML loader, and one-click Weather / Bottleneck testing.</div>
      </div>

      <div class="ui-panel">
        <div class="ui-panel-head">
          <span>Serverless AWS Cloud Pipeline</span>
          <span class="ui-tag">AWS Region: eu-north-1</span>
        </div>
        <img src="assets/aws_cloud_ui.png" alt="AWS Cloud Pipeline Inspector">
        <div class="ui-cap"><b>Serverless Inspector UI:</b> Live observability across AWS IoT Core MQTT ingestion (<code>VIT/CAMPUS/SHUTTLE/TELEMETRY</code>), AWS Lambda Node.js 20 compute logs, and Amazon DynamoDB <code>ShuttleTelemetry</code> records.</div>
      </div>

      <div class="flow-bar">
        <div class="flow-node"><b>1. Edge Node</b><span>ESP32 + NEO-6M 1Hz</span></div>
        <div class="flow-node"><b>2. AWS IoT Core</b><span>TLS 1.2 MQTT Broker</span></div>
        <div class="flow-node"><b>3. AWS Lambda</b><span>31.4 ms Processing</span></div>
        <div class="flow-node"><b>4. DynamoDB + UI</b><span>4.2 ms DB / &lt;15 ms WS</span></div>
      </div>
    </div>

    <!-- COLUMN 3: ML ENGINE, BENCHMARKS, DEPLOYMENT -->
    <div class="col-stack">
      <div class="panel">
        <div class="panel-head"><span class="badge-num">4</span>Multi-Model ETA Prediction</div>
        <ul class="poster-list">
          <li><b>Model 1 (Kinematic Physics):</b> Pure distance / instantaneous speed estimation.</li>
          <li><b>Model 2 (Historical Lookup):</b> Incorporates segment travel baselines &amp; stop dwell delays.</li>
          <li><b>Model 3 (Online Multivariate ML):</b> Z-score normalized gradient-descent regression adapting continuously to speed, stops, weather &amp; congestion.</li>
        </ul>
      </div>

      <div class="panel">
        <div class="panel-head"><span class="badge-num">5</span>Empirical Accuracy Benchmarks</div>
        <table class="poster-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>MAE</th>
              <th>Accuracy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Kinematic Physics</td>
              <td>82.4 s</td>
              <td>71.6%</td>
            </tr>
            <tr>
              <td>Historical Lookup</td>
              <td>48.2 s</td>
              <td>83.9%</td>
            </tr>
            <tr class="hl">
              <td>Online Multivariate ML</td>
              <td>24.5 s</td>
              <td>91.8%</td>
            </tr>
          </tbody>
        </table>
        <div class="poster-chart">
          <img src="paper_figures/fig4_error_convergence.png" alt="ETA Error Convergence Chart">
          <span><b>Error Convergence:</b> Model 3 cuts ETA error by <b>70.3%</b> vs. baseline.</span>
        </div>
      </div>

      <div class="panel" style="flex: 1;">
        <div class="panel-head"><span class="badge-num">6</span>Impact &amp; Phase 2 Roadmap</div>
        <ul class="poster-list">
          <li><b>Zero Idle Overhead:</b> Serverless AWS pricing scales to <code>$0.00/mo</code> when fleet is parked.</li>
          <li><b>Hardware Rollout:</b> IP67 weatherproof ESP32 enclosures powered via 12V-to-5V bus buck converters.</li>
          <li><b>Campus Portability:</b> Instant deployment to any university or transit loop via KML upload.</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="poster-footer">
    <span><strong>OmniTransit Platform</strong> &bull; IoT Digital Twin &bull; AWS Serverless &bull; Online Machine Learning</span>
    <span>VIT Vellore Campus Transit Project &bull; A3 Technical Poster</span>
  </div>
</div>

</body>
</html>`;

fs.writeFileSync('C:/aws/writeup_2pages.html', writeupHtml, 'utf8');
fs.writeFileSync('C:/aws/poster_a3.html', posterHtml, 'utf8');

function buildPdf(htmlFile, pdfPath, publicPdfPath) {
  const res = spawnSync(chromeExe, [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    '--print-to-pdf-no-header',
    '--user-data-dir=C:\\aws\\temp_chrome',
    '--print-to-pdf=' + pdfPath,
    'file:///' + htmlFile.replace(/\\/g, '/')
  ]);
  console.log(`\n--- Built ${pdfPath} ---`);
  console.log('Chrome exit status:', res.status);
  if (fs.existsSync(pdfPath)) {
    fs.copyFileSync(pdfPath, publicPdfPath);
    const buf = fs.readFileSync(pdfPath);
    const matches = buf.toString('latin1').match(/\/Type\s*\/Page\b/g);
    console.log('PDF Size (bytes):', buf.length);
    console.log('PDF Page Count:', matches ? matches.length : 0);
  } else {
    console.error('ERROR: PDF not created:', pdfPath);
  }
}

buildPdf(
  'C:/aws/writeup_2pages.html',
  'C:/aws/VIT_Campus_Transit_Writeup_2Pages.pdf',
  'C:/aws/public/VIT_Campus_Transit_Writeup_2Pages.pdf'
);

buildPdf(
  'C:/aws/poster_a3.html',
  'C:/aws/VIT_Campus_Transit_Poster_A3.pdf',
  'C:/aws/public/VIT_Campus_Transit_Poster_A3.pdf'
);
