# OmniTransit: Smart Campus Shuttle Tracking & Adaptive ML ETA Platform

An end-to-end intelligent transportation digital twin and arrival prediction platform developed for university campuses (modeled on **VIT Vellore**). OmniTransit combines vehicle-mounted **ESP32 GPS telemetry**, a serverless **AWS cloud ingestion pipeline**, Google Earth **KML route modeling**, and an **online multivariate Machine Learning ETA engine** to eliminate blind shuttle waiting and crowding.

---

## 🚀 Key Highlights & Performance

- **91.8% ETA Accuracy (24.5 s MAE):** Online multivariate ML regression cuts arrival estimation error by **70.3%** compared to traditional kinematic baselines.
- **Sub-35 ms Cloud Latency:** Event-driven serverless architecture (AWS Lambda + DynamoDB + WebSocket) achieves real-time synchronization.
- **$0.00 / month Idle Cost:** Zero infrastructure charges during off-hours through fully serverless pay-per-request scaling.
- **Universal KML Route Engine:** Drop any Google Earth `.KML` file to automatically configure campus stops, forward/reverse bidirectional loops, and road splines.
- **Disruption & Weather Simulator:** Real-time simulation of weather penalties (e.g. monsoon rain 30% speed penalty) and roadway bottlenecks (e.g. 80 m crawl at 4 km/h).

---

## 📑 Project Documents & Deliverables

| Deliverable | Format | Description |
| :--- | :--- | :--- |
| **2-Page Project Write-Up** | [VIT_Campus_Transit_Writeup_2Pages.pdf](./VIT_Campus_Transit_Writeup_2Pages.pdf) | Concise 2-page executive summary with key metrics, hardware breakdown, and system photos. |
| **A3 Technical Poster** | [VIT_Campus_Transit_Poster_A3.pdf](./VIT_Campus_Transit_Poster_A3.pdf) | 420mm × 297mm landscape high-resolution presentation poster with system screenshots and benchmark graphs. |
| **4-Page Detailed Write-Up** | [VIT_Campus_Transit_Project_Writeup_4Pages.pdf](./VIT_Campus_Transit_Project_Writeup_4Pages.pdf) | Comprehensive technical report including survey analytics ($N=75$), equations, and IEEE-style references. |
| **IEEE Conference Paper** | [paper_final.pdf](./paper_final.pdf) | Complete IEEE-formatted conference manuscript with LaTeX sources ([main.tex](./main.tex)). |
| **Project Presentation** | [VIT_Campus_Transit_AI_Presentation.pptx](./VIT_Campus_Transit_AI_Presentation.pptx) | Slide deck detailing project motivation, hardware setup, cloud backend, and ML validation. |

---

## 📸 System Previews

### 1. Live Transit Command Center
Interactive satellite fleet view tracking active shuttles across campus stops, live seat occupancy bars, KML importer, and disruption testing controls:
![OmniTransit Command Center](assets/command_center.png)

### 2. Serverless AWS Cloud Pipeline
Live telemetry monitoring from edge units via AWS IoT Core MQTT, AWS Lambda compute logs, and Amazon DynamoDB storage:
![AWS Cloud Pipeline](assets/aws_cloud_ui.png)

---

## 🏗️ System Architecture

```
[ ESP32 + NEO-6M GPS ]  -- TLS 1.2 MQTT (1 Hz) -->  [ AWS IoT Core ]
                                                            |
                                                   [ AWS Lambda Engine ]
                                                            |
                                        +-------------------+-------------------+
                                        |                                       |
                                [ Amazon DynamoDB ]                   [ Web Command Center ]
                                (Historical Logs)                     (Live WebSockets & ETA)
```

1. **IoT Edge Node:** ESP32-WROOM-32 microcontroller coupled with a u-blox NEO-6M GPS receiver and OLED status display, transmitting NMEA `$GPRMC` coordinates at 1 Hz over TLS 1.2.
2. **AWS Cloud Pipeline (`eu-north-1`):** Ingests telemetry via AWS IoT Core topic `VIT/CAMPUS/SHUTTLE/TELEMETRY`, processed in 31.4 ms by AWS Lambda, and stored in Amazon DynamoDB.
3. **Multi-Model ETA Engine:**
   - **Model 1 (Kinematic):** Instantaneous smoothed velocity baseline ($82.4\text{ s}$ MAE).
   - **Model 2 (Historical Lookup):** Segment travel times + stop dwell delays ($48.2\text{ s}$ MAE).
   - **Model 3 (Online ML Regression):** Z-score normalized gradient descent model adapting dynamically to weather drag, remaining stops, and congestion ($24.5\text{ s}$ MAE, **91.8% accuracy**).

---

## 🛠️ Getting Started Locally

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone <REPO_URL>
   cd vit-shuttle-tracker
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Start the local server:**
   ```bash
   npm start
   ```
   Open your browser at `http://localhost:3000` to access the Live Transit Command Center.

4. **(Optional) Generate PDFs & Poster:**
   ```bash
   node generate_2page_and_poster.js
   node generate_writeup_pdf.js
   ```

---

## 📄 License
This project is licensed under the ISC License.
