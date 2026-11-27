import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    # 16:9 Widescreen standard dimensions
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Color Palette
    C_BG = RGBColor(11, 17, 32)         # #0B1120 Dark Navy
    C_CARD = RGBColor(23, 34, 58)       # #17223A Card background
    C_CARD_HI = RGBColor(16, 44, 48)    # #102C30 Highlight card
    C_BORDER = RGBColor(40, 56, 88)     # Card border
    C_PRIMARY = RGBColor(56, 189, 248)  # #38BDF8 Sky Cyan
    C_ACCENT = RGBColor(16, 185, 129)   # #10B981 Emerald Green
    C_WARNING = RGBColor(245, 158, 11)  # #F59E0B Amber
    C_DANGER = RGBColor(244, 63, 94)    # #F43F5E Rose Red
    C_PURPLE = RGBColor(168, 85, 247)   # #A855F7 Purple
    C_WHITE = RGBColor(248, 250, 252)   # #F8FAFC White Text
    C_MUTED = RGBColor(148, 163, 184)   # #94A3B8 Muted Text
    C_CODE = RGBColor(186, 230, 253)    # Terminal cyan

    def add_slide_base(title, subtitle, tag="VIT VELLORE CAMPUS TRANSIT"):
        slide = prs.slides.add_slide(blank_layout)
        
        # Background
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = C_BG
        bg.line.fill.background()

        # Top Tag
        tag_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.5), Inches(0.35))
        tf_tag = tag_box.text_frame
        tf_tag.word_wrap = True
        p_tag = tf_tag.paragraphs[0]
        p_tag.text = f"●  {tag.upper()}"
        p_tag.font.size = Pt(11)
        p_tag.font.bold = True
        p_tag.font.color.rgb = C_PRIMARY

        # Title
        t_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(11.7), Inches(0.7))
        tf_t = t_box.text_frame
        tf_t.word_wrap = True
        p_t = tf_t.paragraphs[0]
        p_t.text = title
        p_t.font.size = Pt(26)
        p_t.font.bold = True
        p_t.font.color.rgb = C_WHITE

        # Subtitle
        s_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.35), Inches(11.7), Inches(0.45))
        tf_s = s_box.text_frame
        tf_s.word_wrap = True
        p_s = tf_s.paragraphs[0]
        p_s.text = subtitle
        p_s.font.size = Pt(13)
        p_s.font.color.rgb = C_MUTED

        # Footer
        f_box = slide.shapes.add_textbox(Inches(0.8), Inches(7.0), Inches(11.7), Inches(0.3))
        tf_f = f_box.text_frame
        p_f = tf_f.paragraphs[0]
        p_f.text = "VIT Vellore Transit AI  |  IoT Digital Twin  |  Serverless AWS Cloud  |  Multivariate ML Regression"
        p_f.font.size = Pt(9.5)
        p_f.font.color.rgb = C_MUTED

        return slide

    def add_card(slide, left, top, width, height, title, body_bullets, card_color=C_CARD, title_color=C_WHITE, badge=None):
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
        shape.fill.solid()
        shape.fill.fore_color.rgb = card_color
        shape.line.color.rgb = C_BORDER
        shape.line.width = Pt(1.2)

        tf = shape.text_frame
        tf.word_wrap = True
        tf.vertical_anchor = MSO_ANCHOR.TOP
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.2)
        tf.margin_bottom = Inches(0.2)

        p0 = tf.paragraphs[0]
        if badge:
            p0.text = f"[{badge}]  {title}"
        else:
            p0.text = title
        p0.font.bold = True
        p0.font.size = Pt(14)
        p0.font.color.rgb = title_color
        p0.space_after = Pt(8)

        for b in body_bullets:
            p = tf.add_paragraph()
            p.text = f"•  {b}"
            p.font.size = Pt(11)
            p.font.color.rgb = C_MUTED
            p.space_after = Pt(5)

        return shape

    # ================= SLIDE 1: TITLE SLIDE =================
    s1 = prs.slides.add_slide(blank_layout)
    bg1 = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
    bg1.fill.solid()
    bg1.fill.fore_color.rgb = C_BG
    bg1.line.fill.background()

    # Main Hero Box
    hero = s1.shapes.add_textbox(Inches(1.0), Inches(1.2), Inches(11.3), Inches(2.2))
    th = hero.text_frame
    th.word_wrap = True
    
    p_tag = th.paragraphs[0]
    p_tag.text = "●  ENGINEERING CAPSTONE REVIEW  |  VELLORE INSTITUTE OF TECHNOLOGY"
    p_tag.font.size = Pt(12)
    p_tag.font.bold = True
    p_tag.font.color.rgb = C_PRIMARY
    p_tag.space_after = Pt(10)

    p_main = th.add_paragraph()
    p_main.text = "VIT Vellore Campus Transit Digital Twin"
    p_main.font.size = Pt(36)
    p_main.font.bold = True
    p_main.font.color.rgb = C_WHITE
    p_main.space_after = Pt(10)

    p_sub = th.add_paragraph()
    p_sub.text = "Real-Time Fleet Tracking, Multi-Model ETA Prediction & Serverless AWS Cloud Pipeline"
    p_sub.font.size = Pt(16)
    p_sub.font.color.rgb = C_ACCENT

    # 3 Summary Cards
    add_card(s1, 1.0, 3.6, 3.5, 2.6, "IoT Edge Twin", [
        "Simulated ESP32 microcontroller with NEO-6M GPS",
        "Authentic NMEA 0183 ($GPRMC, $GPGGA) UART output",
        "TLS 1.2 X.509 authenticated MQTT JSON telemetry",
        "Hot-swappable physical hardware compatibility"
    ], title_color=C_PRIMARY, badge="EDGE")

    add_card(s1, 4.9, 3.6, 3.5, 2.6, "Serverless AWS Cloud", [
        "Deployed via CloudFormation in Stockholm (eu-north-1)",
        "AWS IoT Core topic rules + Python 3.12 Lambda",
        "DynamoDB ShuttleTelemetry & TripHistory stores",
        "Zero idle cost ($0.00/mo) pay-per-request architecture"
    ], title_color=C_WARNING, badge="CLOUD")

    add_card(s1, 8.8, 3.6, 3.5, 2.6, "AI ETA Prediction", [
        "Multivariate regression with gradient descent",
        "Trained on 100 trips and 75 student survey inputs",
        "Features: distance, occupancy, traffic & peak hour",
        "70.3% error reduction over kinematic baselines"
    ], title_color=C_ACCENT, badge="MACHINE LEARNING")

    # ================= SLIDE 2: THE CAMPUS PROBLEM =================
    s2 = add_slide_base("Campus Mobility Pain Points & Empirical Survey", 
                        "Primary field research conducted across 75 VIT Vellore student commuters", "PROBLEM STATEMENT")
    
    # 4 Metric Cards
    add_card(s2, 0.8, 2.0, 2.7, 1.8, "85%", ["Wait 10-15+ mins at stops with zero visibility"], title_color=C_DANGER, badge="BLIND WAIT")
    add_card(s2, 3.8, 2.0, 2.7, 1.8, "80%", ["Have little to no knowledge of exact arrival times"], title_color=C_WARNING, badge="UNCERTAINTY")
    add_card(s2, 6.8, 2.0, 2.7, 1.8, "50%", ["Regularly miss shuttles during peak class transitions"], title_color=C_PRIMARY, badge="CLASS LATENCY")
    add_card(s2, 9.8, 2.0, 2.7, 1.8, "92%", ["Confirmed they would adopt a smart ETA planner"], title_color=C_ACCENT, badge="DEMAND")

    add_card(s2, 0.8, 4.1, 11.7, 2.6, "The Engineering Challenge at VIT Vellore", [
        "Geographic Scale: Campus spans extensive terrain from Main Gate / SMV to Men's and Women's hostel blocks (Q, L, P, J&H).",
        "Limitations of Traditional GPS: Simple speed-over-distance formulas cannot account for class dismissal crowd surges, high boarding dwell at Foodys, or monsoon rain slowdowns.",
        "System Mandate: A multi-agent digital twin, serverless cloud ingestion pipeline, and machine learning prediction engine trained on actual campus variables."
    ], card_color=C_CARD_HI, title_color=C_ACCENT)

    # ================= SLIDE 3: SYSTEM ARCHITECTURE =================
    s3 = add_slide_base("End-to-End System Architecture", 
                        "Comprehensive data pipeline from geospatial ground truth to serverless cloud and web clients", "ARCHITECTURE")
    
    add_card(s3, 0.8, 2.0, 3.7, 4.5, "1. Geospatial & Edge Layer", [
        "16 VIT Vellore stops parsed from Untitled project.kml",
        "Route A (Blue): Academic -> Hostels",
        "Route B (Yellow): Hostels -> Academic",
        "ESP32 Edge Microcontroller emulation",
        "NEO-6M GPS UART receiver parsing",
        "MQTT JSON telemetry payload dispatch"
    ], title_color=C_PRIMARY, badge="GROUND & EDGE")

    add_card(s3, 4.8, 2.0, 3.7, 4.5, "2. Serverless Cloud Pipeline", [
        "AWS IoT Core Message Broker (MQTT)",
        "IoT SQL Rule: SELECT * FROM vit/campus/shuttle/telemetry",
        "AWS Lambda: Python 3.12 sub-35ms ETA compute",
        "DynamoDB: ShuttleTelemetry (Live state)",
        "DynamoDB: TripHistory (Historical logs)",
        "HTTP API Gateway v2: Public CORS endpoint"
    ], title_color=C_WARNING, badge="AWS CLOUD")

    add_card(s3, 8.8, 2.0, 3.7, 4.5, "3. Prediction & Client Layer", [
        "Online Multivariate Linear Regression",
        "Feature standardization (Z-score normalization)",
        "Online gradient descent weight retraining",
        "Full-duplex WebSocket server (Node.js)",
        "Leaflet map with dynamic bearing rotation",
        "5-Graph real-time Fleet Analytics dashboard"
    ], title_color=C_ACCENT, badge="AI & DASHBOARD")

    # ================= SLIDE 4: HARDWARE & DIGITAL TWIN =================
    s4 = add_slide_base("ESP32 IoT Edge Node & Hardware Digital Twin", 
                        "Simulating authentic NMEA 0183 GPS telemetry and UART modem transmission", "IOT EDGE TWIN")
    
    add_card(s4, 0.8, 2.0, 5.7, 3.2, "Microcontroller & Sensor Specs", [
        "Microcontroller: ESP32-WROOM-32 (Dual Core 240 MHz, 520 KB SRAM)",
        "GPS Receiver: u-blox NEO-6M (UART Pins 16/17, 9600 Baud)",
        "Cellular Modem: SIM800L GPRS / GSM Module for field connectivity",
        "Security: TLS 1.2 X.509 Mutual Certificate Authentication on AWS IoT Core"
    ], title_color=C_PRIMARY, badge="SPECIFICATIONS")

    add_card(s4, 6.8, 2.0, 5.7, 3.2, "NMEA 0183 Serial Telemetry Stream", [
        "NEO-6M Output: $GPRMC,081530.00,A,1258.1120,N,07909.3680,E,8.1,45.0,071026,,,A*2E",
        "Fix Sentence: $GPGGA,081530.00,1258.1120,N,07909.3680,E,1,08,1.2,210.4,M,-28.0,M,,*47",
        "Edge MQTT Payload: {\"id\":\"S01\",\"lat\":12.968533,\"lon\":79.156136,\"spd\":15,\"occ\":\"Medium\"}",
        "Direct compatibility with physical NEO-6M sensor output"
    ], title_color=C_CODE, badge="UART PARSER")

    add_card(s4, 0.8, 5.4, 11.7, 1.4, "Hot-Swappable Hardware Architecture", [
        "Digital Twin Advantage: Allows complete software, ML, and cloud verification prior to physical bus installation.",
        "Zero-Code Transition: Flashing the physical ESP32 with our prepared Arduino sketch connects directly to the same AWS IoT endpoint with zero changes required to Lambda or frontend!"
    ], card_color=C_CARD_HI, title_color=C_ACCENT)

    # ================= SLIDE 5: AWS SERVERLESS PIPELINE =================
    s5 = add_slide_base("Production AWS Serverless Pipeline", 
                        "Zero-idle-cost cloud architecture deployed via CloudFormation in Stockholm (eu-north-1)", "AWS CLOUD")
    
    add_card(s5, 0.8, 2.0, 2.7, 3.2, "AWS IoT Core", [
        "Topic: vit/campus/shuttle/telemetry",
        "X.509 device certificates",
        "Topic Rule evaluates incoming payload",
        "Routes asynchronously to Lambda"
    ], title_color=C_WARNING, badge="INGESTION")

    add_card(s5, 3.8, 2.0, 2.7, 3.2, "AWS Lambda (Py 3.12)", [
        "Function: ProcessShuttleTelemetry",
        "Sub-35ms execution latency",
        "Parses GPS coordinates & speed",
        "Computes multi-stop ETAs"
    ], title_color=C_WARNING, badge="COMPUTE")

    add_card(s5, 6.8, 2.0, 2.7, 3.2, "Amazon DynamoDB", [
        "ShuttleTelemetry: Live vehicle states",
        "TripHistory: Historical loop logs",
        "Pay-Per-Request on-demand billing",
        "Single-digit millisecond latency"
    ], title_color=C_PRIMARY, badge="STORAGE")

    add_card(s5, 9.8, 2.0, 2.7, 3.2, "HTTP API Gateway", [
        "Public endpoint: GET /telemetry",
        "CORS enabled for web browser clients",
        "CloudWatch alarm monitoring",
        "Zero idle operational cost"
    ], title_color=C_ACCENT, badge="API")

    add_card(s5, 0.8, 5.4, 11.7, 1.4, "Serverless Cost Optimization Breakdown", [
        "Zero Provisioned Servers: No EC2 instances, NAT gateways, or idle containers incurring hourly costs.",
        "Monthly Idle Cost: Strictly $0.00/month. AWS only bills per millisecond of Lambda compute and per DynamoDB read/write request."
    ], card_color=C_CARD_HI, title_color=C_ACCENT)

    # ================= SLIDE 6: REAL-TIME TRACKING & MAP =================
    s6 = add_slide_base("High-Fidelity Live Campus Tracking Map", 
                        "Interactive GIS tracking across 16 VIT Vellore stops with smooth bearing angle rotation", "LIVE TRACKING")
    
    add_card(s6, 0.8, 2.0, 3.7, 3.2, "Dynamic Bearing Angle Rotation", [
        "Computes forward road bearing: theta = atan2(dLon, dLat)",
        "Applies 2D SVG rotation to custom vehicle markers",
        "Bus icons follow curves and road turns accurately",
        "Eliminates unrealistic static map icons"
    ], title_color=C_PRIMARY, badge="ORIENTATION")

    add_card(s6, 4.8, 2.0, 3.7, 3.2, "Presentation Simulation Accelerator", [
        "1-Click 'Run All 5 Shuttles' demo launcher",
        "Speed multipliers: 1x, 2x, 5x, and 10x",
        "Fast-forwards full campus loops in 30 seconds",
        "Enables rapid live evaluator verification"
    ], title_color=C_WARNING, badge="ACCELERATOR")

    add_card(s6, 8.8, 2.0, 3.7, 3.2, "Web Audio Arrival Chimes", [
        "Synthesizes harmonic two-tone arrival chimes",
        "Built using HTML5 Web Audio API (Oscillator/Gain)",
        "Zero external audio file dependencies",
        "Audio cues trigger upon reaching campus stops"
    ], title_color=C_ACCENT, badge="AUDIO SYNTH")

    add_card(s6, 0.8, 5.4, 11.7, 1.4, "16 Geo-Referenced VIT Vellore Stops", [
        "Main Gate  •  MGR Building  •  Central Library  •  SMV Academic Core  •  Foodys  •  J&H Block Hostels",
        "Hostels A, B, F, G, K, L  •  M&R Block  •  P Block  •  N Block  •  Q Block (Complete campus coverage across Route A & B)"
    ], card_color=C_CARD, title_color=C_WHITE)

    # ================= SLIDE 7: SMART JOURNEY PLANNER =================
    s7 = add_slide_base("Smart Journey Itinerary & Seating Capacity Planner", 
                        "Citymapper-style recommendation engine comparing walking vs. transit time savings", "ITINERARY ENGINE")
    
    add_card(s7, 0.8, 2.0, 5.7, 3.2, "Interactive Map Click Stop Selection", [
        "Click any campus stop marker on the map to trigger [Start] and [Destination] buttons",
        "Completely eliminates tedious scrolling through long dropdown lists",
        "Selected travel segment immediately illuminates in glowing emerald green on campus roads",
        "Dynamically determines whether Route A or Route B is the optimal path"
    ], title_color=C_PRIMARY, badge="UI/UX WORKFLOW")

    add_card(s7, 6.8, 2.0, 5.7, 3.2, "Live Bus Capacity Visualizer", [
        "Real-time seat availability progress bar: e.g. 18 / 25 seats occupied",
        "Color Transitions: Green (<60%) -> Yellow (60-80%) -> Red (>80%)",
        "Dynamic boarding & alighting simulation at each campus station",
        "Alerts commuters if an approaching shuttle is overcrowded"
    ], title_color=C_ACCENT, badge="BUS CAPACITY")

    add_card(s7, 0.8, 5.4, 11.7, 1.4, "Concrete Campus Commute Savings Example", [
        "Main Gate to Q Block Hostels: Walking takes 19 mins (1.4 km). Shuttle takes 5 mins transit time.",
        "Total Time Saved: 14 Minutes! System actively advises students whether walking or taking the shuttle is faster."
    ], card_color=C_CARD_HI, title_color=C_ACCENT)

    # ================= SLIDE 8: DYNAMIC ENVIRONMENT =================
    s8 = add_slide_base("Weather & Traffic Disruption Engine", 
                        "Real-world campus condition overrides with instant WebSocket ETA recalibration", "DISRUPTIONS")
    
    add_card(s8, 0.8, 2.0, 5.7, 3.2, "Monsoon Rainfall Speed Penalty", [
        "Trigger 'Weather: Rainy' applies an instant 30% speed penalty to all active shuttles",
        "Animated canvas rainfall overlay renders across the campus map",
        "Downstream arrival ETAs dynamically adjust upwards in real time",
        "Student dashboard alerts commuters to expect weather delays"
    ], title_color=C_PRIMARY, badge="RAIN OVERRIDE")

    add_card(s8, 6.8, 2.0, 5.7, 3.2, "Congestion Bottleneck Detection", [
        "Spawns an 80m collision radius at campus intersections (SMV Core, Library)",
        "Shuttles entering the bottleneck drop speed to 4 km/h and accrue delays",
        "Delay offsets feed directly into the multivariate regression feature vector",
        "Instant toast alert notifications broadcast to student screens"
    ], title_color=C_DANGER, badge="BOTTLENECK")

    add_card(s8, 0.8, 5.4, 11.7, 1.4, "Real-Time WebSocket Synchronization", [
        "Zero Page Refreshes: All environmental disruptions, speed adjustments, and delay penalties are broadcast via full-duplex WebSockets.",
        "Every connected student device updates synchronously within 15 milliseconds."
    ], card_color=C_CARD, title_color=C_WHITE)

    # ================= SLIDE 9: MULTI-MODEL ML PREDICTION =================
    s9 = add_slide_base("Multi-Model ETA Machine Learning Engine", 
                        "Mathematical derivation and comparison of transit duration algorithms", "MACHINE LEARNING")
    
    add_card(s9, 0.8, 2.0, 3.7, 3.3, "Model 1: Kinematic Baseline", [
        "Formula: ETA = Distance / Speed",
        "MAE: 82.4 seconds | MAPE: 28.4%",
        "Fails completely during stops, passenger boarding, and rain",
        "Grade: Low Confidence (71.6%)"
    ], title_color=C_DANGER, badge="BASELINE")

    add_card(s9, 4.8, 2.0, 3.7, 3.3, "Model 2: Historical Lookup", [
        "Formula: ETA = Sum(Historical Segment Mean)",
        "MAE: 48.2 seconds | MAPE: 16.1%",
        "Averages 100 historical campus trips",
        "Cannot adapt to sudden crowd surges or traffic",
        "Grade: Moderate Confidence (83.9%)"
    ], title_color=C_WARNING, badge="HISTORICAL")

    add_card(s9, 8.8, 2.0, 3.7, 3.3, "Model 3: Multivariate ML", [
        "Formula: T = b0 + b1(Dist) + b2(Occ) + b3(Traf) + b4(Peak)",
        "MAE: 24.5 seconds | MAPE: 8.2%",
        "Trained via gradient descent with Z-score standardization",
        "Online retraining after every completed campus loop!",
        "Grade: High Confidence (91.8%)"
    ], card_color=C_CARD_HI, title_color=C_ACCENT, badge="RECOMMENDED")

    add_card(s9, 0.8, 5.5, 11.7, 1.3, "Regression Feature Vector Specification", [
        "Distance (km): Haversine arc  |  Occupancy: Low (1), Med (2), High (3)  |  Traffic: Delay offset  |  Peak Hour: Class transition (8-10 AM, 5-7 PM)"
    ], card_color=C_CARD, title_color=C_WHITE)

    # ================= SLIDE 10: 5 LIVE SIMULATION GRAPHS =================
    s10 = add_slide_base("Real-Time Fleet Analytics & 5 Live Simulation Graphs", 
                         "Dynamic telemetry visualization driven directly by our real-time multi-agent simulation", "ANALYTICS")
    
    add_card(s10, 0.8, 2.0, 3.7, 2.2, "1. Fleet Velocity Profiles", [
        "Rolling multi-line speed series (km/h)",
        "Tracks S01 to S05 in real time",
        "Reflects rain drag and congestion drops"
    ], title_color=C_PRIMARY, badge="LINE")

    add_card(s10, 4.8, 2.0, 3.7, 2.2, "2. Seating Capacity Load", [
        "Stacked bar chart: Occupied vs Free seats",
        "Max 25 seats per shuttle",
        "Color transitions: Green -> Yellow -> Red"
    ], title_color=C_ACCENT, badge="BAR")

    add_card(s10, 8.8, 2.0, 3.7, 2.2, "3. Error Convergence", [
        "MAE error curves across completed loops",
        "Proves ML maintains tight 24s error",
        "Baseline error fluctuates up to 110s"
    ], title_color=C_WARNING, badge="LINE")

    add_card(s10, 0.8, 4.4, 5.7, 2.4, "4. Stop Dwell & Delay Distribution", [
        "Horizontal bar chart across 16 campus stops",
        "Tracks accumulated passenger boarding latency",
        "Pinpoints SMV Core and Foodys as primary bottlenecks"
    ], title_color=C_DANGER, badge="HORIZONTAL BAR")

    add_card(s10, 6.8, 4.4, 5.7, 2.4, "5. Environmental Latency Breakdown", [
        "Doughnut breakdown of transit time components",
        "Cruising vs Boarding Dwell vs Rain vs Congestion",
        "Spikes visibly when weather or traffic is triggered"
    ], title_color=C_PURPLE, badge="DOUGHNUT")

    # ================= SLIDE 11: BENCHMARKS & VALIDATION =================
    s11 = add_slide_base("Empirical Accuracy Benchmarks & Student Validation", 
                         "Rigorous empirical testing on 100+ recorded trips and 75 survey respondents", "BENCHMARKS")
    
    add_card(s11, 0.8, 2.0, 3.7, 3.2, "70.3% Error Reduction", [
        "Kinematic Baseline MAE: 82.4 seconds",
        "Historical Average MAE: 48.2 seconds",
        "Multivariate ML Model MAE: 24.5 seconds",
        "Direct 70.3% improvement in ETA reliability"
    ], title_color=C_ACCENT, badge="ACCURACY")

    add_card(s11, 4.8, 2.0, 3.7, 3.2, "< 35ms Cloud Latency", [
        "AWS Lambda execution duration: 28-35ms",
        "DynamoDB single-digit millisecond read/write",
        "WebSocket broadcast to client: < 15ms",
        "Total end-to-end latency: < 50ms"
    ], title_color=C_PRIMARY, badge="PERFORMANCE")

    add_card(s11, 8.8, 2.0, 3.7, 3.2, "92% Commuter Adoption", [
        "N = 75 VIT Vellore student respondents",
        "92% confirmed active daily intent to adopt",
        "Primary driver: Eliminating 15-minute blind waits",
        "Empirical proof of real-world demand"
    ], title_color=C_WARNING, badge="STUDENT VALIDATION")

    add_card(s11, 0.8, 5.4, 11.7, 1.4, "Comprehensive Model Metrics Comparison", [
        "Model 1 (Kinematic): MAE = 82.4s  |  RMSE = 112.5s  |  MAPE = 28.4%  |  Confidence: 71.6%",
        "Model 3 (Multivariate ML): MAE = 24.5s  |  RMSE = 31.2s  |  MAPE = 8.2%  |  Confidence: 91.8% (Crown Champion)"
    ], card_color=C_CARD_HI, title_color=C_ACCENT)

    # ================= SLIDE 12: CONCLUSION & ROADMAP =================
    s12 = add_slide_base("Summary, Phase 2 Hardware Rollout & Live Demo", 
                         "Software completeness verified, cloud operational, and ready for physical deployment", "CONCLUSION")
    
    add_card(s12, 0.8, 2.0, 5.7, 3.3, "Completed Project Deliverables", [
        "16 VIT Vellore stops extracted from authentic KML data",
        "Complete ESP32 UART NMEA 0183 digital twin emulator",
        "Production serverless AWS cloud pipeline in Stockholm (eu-north-1)",
        "Zero idle cost ($0.00/mo) architecture verified",
        "Multi-model ML regression engine trained on campus variables",
        "5-Graph real-time Fleet Analytics dashboard"
    ], card_color=C_CARD_HI, title_color=C_ACCENT, badge="MILESTONES COMPLETE")

    add_card(s12, 6.8, 2.0, 5.7, 3.3, "Phase 2 Physical Rollout Roadmap", [
        "Physical Hardware Enclosure: Weatherproof 3D-printed casing with 12V bus step-down for ESP32 & NEO-6M GPS",
        "Automated Fleet Dispatch: Dynamic shuttle re-routing when Foodys or SMV detects excessive student queues",
        "Mobile App Deployment: React Native / Flutter wrapper with background push arrival notifications"
    ], title_color=C_PRIMARY, badge="FUTURE WORK")

    add_card(s12, 0.8, 5.5, 11.7, 1.3, "System Ready for Live Interactive Demonstration", [
        "Running live at http://localhost:3000  •  Open for Evaluator Questions & Live Fleet Inspection"
    ], card_color=C_CARD, title_color=C_WARNING)

    # Save outputs
    out_dir = r"C:\aws"
    pptx_path = os.path.join(out_dir, "VIT_Campus_Transit_AI_Presentation.pptx")
    public_path = os.path.join(out_dir, "public", "VIT_Campus_Transit_AI_Presentation.pptx")

    prs.save(pptx_path)
    prs.save(public_path)
    print(f"Presentation saved successfully to:\n1. {pptx_path}\n2. {public_path}")

if __name__ == '__main__':
    create_presentation()
