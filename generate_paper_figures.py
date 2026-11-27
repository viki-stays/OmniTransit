import os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch
import numpy as np

# Output directories (codebase, public web folder, and brain artifacts folder)
out_dirs = [
    r"C:\aws\paper_figures",
    r"C:\aws\public\paper_figures",
    r"C:\Users\vigne\.gemini\antigravity\brain\473849cf-e34c-46c2-886e-589d35f5f673\paper_figures"
]
for d in out_dirs:
    os.makedirs(d, exist_ok=True)

# Publication-grade styling for IEEE transactions & conferences
plt.rcParams.update({
    'font.family': 'serif',
    'font.serif': ['Times New Roman', 'DejaVu Serif'],
    'font.size': 10,
    'axes.labelsize': 10,
    'axes.titlesize': 10.5,
    'xtick.labelsize': 9,
    'ytick.labelsize': 9,
    'legend.fontsize': 8.2,
    'figure.titlesize': 11,
    'figure.dpi': 300,
    'savefig.dpi': 300,
    'savefig.bbox': 'tight'
})

def save_fig(fig, name):
    for d in out_dirs:
        path = os.path.join(d, name)
        fig.savefig(path, bbox_inches='tight', dpi=300)
    plt.close(fig)
    print(f"[OK] Saved {name}")

# ================= FIGURE 1: SYSTEM ARCHITECTURE =================
# Increased aspect ratio to (9.2, 4.6) for generous breathing room, zero clipping, zero text collisions
fig1, ax1 = plt.subplots(figsize=(9.2, 4.6))
ax1.axis('off')
ax1.set_xlim(0, 1)
ax1.set_ylim(0, 1)

modules = [
    {
        "title": "Geospatial Modeling Layer",
        "sub": "Google Earth KML Ground Truth\n16 Geo-Referenced VIT Stops\nHaversine Geodesic Arc Matrix",
        "rect": (0.03, 0.54, 0.26, 0.40),
        "bg": "#EBF8FF", "edge": "#0284C7"
    },
    {
        "title": "IoT Edge Digital Twin",
        "sub": "ESP32 Dual-Core LX6 (240MHz)\nu-blox NEO-6M GPS Receiver\nUART NMEA 0183 ($GPRMC)",
        "rect": (0.37, 0.54, 0.26, 0.40),
        "bg": "#FFFBEB", "edge": "#D97706"
    },
    {
        "title": "Serverless AWS Cloud",
        "sub": "AWS IoT Core (MQTT TLS 1.2)\nAWS Lambda (Python 3.12 Engine)\nAmazon DynamoDB & API GW",
        "rect": (0.71, 0.54, 0.26, 0.40),
        "bg": "#F0FDF4", "edge": "#16A34A"
    },
    {
        "title": "Online ML Regression Engine",
        "sub": "Multivariate Linear Model [Eq. 10]\nAdaptive Batch Gradient Descent\nZ-Score Standardization & Retrain",
        "rect": (0.06, 0.06, 0.40, 0.38),
        "bg": "#FAF5FF", "edge": "#9333EA"
    },
    {
        "title": "Full-Stack Telemetry Command",
        "sub": "Interactive Leaflet Campus Map\nReal-Time WebSocket Client\n5 Live Dynamic Telemetry Graphs",
        "rect": (0.54, 0.06, 0.40, 0.38),
        "bg": "#FEF2F2", "edge": "#DC2626"
    }
]

for m in modules:
    x, y, w, h = m["rect"]
    box = FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.015,rounding_size=0.025",
                         facecolor=m["bg"], edgecolor=m["edge"], linewidth=1.6)
    ax1.add_patch(box)
    
    # Distinct module header banner
    header_box = FancyBboxPatch((x, y + h - 0.10), w, 0.10, boxstyle="round,pad=0.015,rounding_size=0.025",
                                facecolor=m["edge"], edgecolor=m["edge"], linewidth=1.0)
    ax1.add_patch(header_box)
    ax1.text(x + w/2, y + h - 0.05, m["title"], ha='center', va='center',
             fontsize=9.5, weight='bold', color='#FFFFFF')
    
    # Subtitle / content inside box
    ax1.text(x + w/2, y + (h - 0.10)/2, m["sub"], ha='center', va='center',
             fontsize=8.5, color='#1E293B', linespacing=1.35)

# Connectors with dedicated white pill badges (no collisions with lines or module boxes)
# 1. Geospatial -> IoT Twin
ax1.annotate('', xy=(0.37, 0.74), xytext=(0.29, 0.74),
             arrowprops=dict(arrowstyle="-|>", color="#0284C7", lw=1.8, mutation_scale=14))
ax1.text(0.33, 0.74, "Waypoints", ha='center', va='center',
         bbox=dict(boxstyle="round,pad=0.28", fc="#FFFFFF", ec="#0284C7", lw=1.2),
         fontsize=8, weight='bold', color="#0369A1")

# 2. IoT Twin -> AWS Cloud
ax1.annotate('', xy=(0.71, 0.74), xytext=(0.63, 0.74),
             arrowprops=dict(arrowstyle="-|>", color="#D97706", lw=1.8, mutation_scale=14))
ax1.text(0.67, 0.74, "MQTT / TLS", ha='center', va='center',
         bbox=dict(boxstyle="round,pad=0.28", fc="#FFFFFF", ec="#D97706", lw=1.2),
         fontsize=8, weight='bold', color="#B45309")

# 3. AWS Cloud -> Dashboard (vertical downlink)
ax1.annotate('', xy=(0.80, 0.44), xytext=(0.80, 0.54),
             arrowprops=dict(arrowstyle="-|>", color="#16A34A", lw=1.8, mutation_scale=14))
ax1.text(0.80, 0.49, "GET /telemetry\n(REST / WebSocket)", ha='center', va='center',
         bbox=dict(boxstyle="round,pad=0.28", fc="#FFFFFF", ec="#16A34A", lw=1.2),
         fontsize=7.5, weight='bold', color="#15803D", linespacing=1.1)

# 4. Dashboard -> ML Engine (Trip Logs feedback)
ax1.annotate('', xy=(0.46, 0.27), xytext=(0.54, 0.27),
             arrowprops=dict(arrowstyle="-|>", color="#DC2626", lw=1.8, mutation_scale=14))
ax1.text(0.50, 0.27, "Completed Trip Logs", ha='center', va='center',
         bbox=dict(boxstyle="round,pad=0.28", fc="#FFFFFF", ec="#DC2626", lw=1.2),
         fontsize=7.5, weight='bold', color="#B91C1C")

# 5. ML Engine -> Dashboard (Weights feedback)
ax1.annotate('', xy=(0.54, 0.15), xytext=(0.46, 0.15),
             arrowprops=dict(arrowstyle="-|>", color="#9333EA", lw=1.8, mutation_scale=14))
ax1.text(0.50, 0.15, "Updated Weights (\u03b2)", ha='center', va='center',
         bbox=dict(boxstyle="round,pad=0.28", fc="#FFFFFF", ec="#9333EA", lw=1.2),
         fontsize=7.5, weight='bold', color="#7E22CE")

save_fig(fig1, "fig1_system_architecture.png")


# ================= FIGURE 2: SURVEY DISTRIBUTIONS =================
fig2, (ax2a, ax2b) = plt.subplots(1, 2, figsize=(7.2, 3.0))

wait_cats = ['0–5 min', '5–10 min', '10–15 min', '15+ min']
wait_pcts = [24.0, 45.3, 20.0, 10.7]
colors_a = ['#38BDF8', '#0284C7', '#F59E0B', '#EF4444']
bars_a = ax2a.bar(wait_cats, wait_pcts, color=colors_a, edgecolor='#1E293B', width=0.55, linewidth=1.1)
ax2a.set_title('(a) Commuter Reported Wait Times (N=75)', fontsize=9.5, weight='bold', pad=10)
ax2a.set_ylabel('Percentage of Commuters (%)')
ax2a.set_ylim(0, 58)
ax2a.grid(axis='y', linestyle=':', alpha=0.6)
for b in bars_a:
    h = b.get_height()
    ax2a.text(b.get_x() + b.get_width()/2, h + 1.2, f"{h:.1f}%", ha='center', va='bottom', fontsize=8.5, weight='bold')

know_cats = ['Unaware\n(80%)', 'Partial\n(15%)', 'Aware\n(5%)']
know_pcts = [80.0, 15.0, 5.0]
colors_b = ['#EF4444', '#F59E0B', '#10B981']
bars_b = ax2b.bar(know_cats, know_pcts, color=colors_b, edgecolor='#1E293B', width=0.45, linewidth=1.1)
ax2b.set_title('(b) Shuttle Timing Awareness', fontsize=9.5, weight='bold', pad=10)
ax2b.set_ylabel('Percentage of Commuters (%)')
ax2b.set_ylim(0, 98)
ax2b.grid(axis='y', linestyle=':', alpha=0.6)
for b in bars_b:
    h = b.get_height()
    ax2b.text(b.get_x() + b.get_width()/2, h + 1.8, f"{h:.1f}%", ha='center', va='bottom', fontsize=8.5, weight='bold')

fig2.tight_layout()
save_fig(fig2, "fig2_survey_distributions.png")


# ================= FIGURE 3: VELOCITY PROFILES =================
# Aspect ratio increased to (7.8, 4.0) with dedicated decoupled legend band
fig3, ax3 = plt.subplots(figsize=(7.8, 4.0))
fig3.subplots_adjust(top=0.72, bottom=0.14, left=0.10, right=0.96)
fig3.suptitle('Real-Time Instantaneous Telemetry Velocity Profiles Across Simulation Steps',
              fontsize=10.5, weight='bold', y=0.96)

time_steps = np.arange(0, 21, 1)
s01_spd = [15, 16, 16, 15, 0, 0, 14, 16, 15, 16, 4, 4, 4, 12, 15, 16, 16, 0, 0, 15, 16]
s02_spd = [12, 13, 12, 14, 13, 14, 12, 0, 0, 13, 14, 14, 13, 12, 14, 13, 14, 12, 13, 14, 13]
s04_spd = [16, 17, 18, 17, 16, 0, 0, 16, 17, 18, 16, 4, 4, 4, 14, 16, 17, 18, 17, 16, 17]

ax3.plot(time_steps, s01_spd, label='S01 (Route A - Academic Loop)', color='#0284C7', lw=2.0, marker='o', markersize=4)
ax3.plot(time_steps, s02_spd, label='S02 (Route B - Hostel Loop)', color='#D97706', lw=2.0, marker='s', markersize=4)
ax3.plot(time_steps, s04_spd, label='S04 (Route B - High Density)', color='#DC2626', lw=2.0, marker='^', markersize=4)

ax3.axvspan(4, 5.5, color='#CBD5E1', alpha=0.55, label='Station Dwell (v = 0 km/h)')
ax3.axvspan(10.5, 13, color='#FCA5A5', alpha=0.45, label='Congestion Bottleneck (v = 4 km/h)')

ax3.set_xlabel('Simulation Progress Ticks (t)')
ax3.set_ylabel('Velocity (km/h)')
ax3.set_ylim(-2, 22)
ax3.grid(True, linestyle=':', alpha=0.6)

# Legend placed in dedicated channel between axis top (0.72) and suptitle (0.96)
# Guaranteed zero collision with curves, axes, or title
ax3.legend(loc='lower center', bbox_to_anchor=(0.5, 1.04), ncol=3, framealpha=0.95, fontsize=8,
           edgecolor='#94A3B8', columnspacing=1.0, handletextpad=0.4)

save_fig(fig3, "fig3_velocity_profiles.png")


# ================= FIGURE 4: ERROR CONVERGENCE =================
# Aspect ratio increased to (7.8, 4.0) with dedicated decoupled legend band
fig4, ax4 = plt.subplots(figsize=(7.8, 4.0))
fig4.subplots_adjust(top=0.72, bottom=0.14, left=0.10, right=0.96)
fig4.suptitle('Mean Absolute Error (MAE) Convergence Across Consecutive Route Loops',
              fontsize=10.5, weight='bold', y=0.96)

loops = np.arange(1, 11)
mae_baseline = [95, 104, 88, 112, 85, 98, 84, 102, 79, 82.4]
mae_historical = [56, 52, 58, 49, 53, 47, 51, 46, 50, 48.2]
mae_ml = [32, 29, 28, 26, 25.5, 25, 24.8, 24.6, 24.5, 24.5]

ax4.plot(loops, mae_baseline, 'r--o', label='Model 1: Kinematic Baseline (MAE ~ 82.4s)', lw=1.8, markersize=4.5)
ax4.plot(loops, mae_historical, 'y--s', label='Model 2: Historical Segment Lookup (MAE ~ 48.2s)', color='#D97706', lw=1.8, markersize=4.5)
ax4.plot(loops, mae_ml, 'g-^', label='Model 3: Multivariate ML Regression (MAE ~ 24.5s)', color='#16A34A', lw=2.4, markersize=5.5)

ax4.fill_between(loops, mae_ml, mae_baseline, color='#86EFAC', alpha=0.30, label='Error Reduction (70.3%)')

ax4.set_xlabel('Completed Route Loops')
ax4.set_ylabel('MAE (Seconds)')
ax4.set_ylim(15, 125)
ax4.grid(True, linestyle=':', alpha=0.6)

# Legend placed in dedicated channel between axis top (0.72) and suptitle (0.96)
ax4.legend(loc='lower center', bbox_to_anchor=(0.5, 1.04), ncol=2, framealpha=0.95, fontsize=8,
           edgecolor='#94A3B8', columnspacing=1.2, handletextpad=0.5)

save_fig(fig4, "fig4_error_convergence.png")


# ================= FIGURE 5: SEATING CAPACITY =================
# Aspect ratio increased to (7.8, 4.0) with dedicated decoupled legend band
fig5, ax5 = plt.subplots(figsize=(7.8, 4.0))
fig5.subplots_adjust(top=0.72, bottom=0.14, left=0.10, right=0.96)
fig5.suptitle('Real-Time Fleet Seating Capacity & Passenger Load (Max 25 Seats/Bus)',
              fontsize=10.5, weight='bold', y=0.96)

shuttles = ['S01', 'S02', 'S03', 'S04', 'S05']
occupied = [14, 8, 10, 22, 16]
max_seats = 25
available = [max_seats - o for o in occupied]

bar_colors = ['#0284C7' if o < 15 else ('#F59E0B' if o < 20 else '#DC2626') for o in occupied]

p1 = ax5.bar(shuttles, occupied, label='Occupied Passenger Seats', color=bar_colors, edgecolor='#1E293B', width=0.52, linewidth=1.1)
p2 = ax5.bar(shuttles, available, bottom=occupied, label='Available Unoccupied Seats', color='#E2E8F0', edgecolor='#94A3B8', width=0.52, linewidth=1.1)
cap_line = ax5.axhline(25, color='#475569', linestyle='--', lw=1.4, label='Max Vehicle Capacity Threshold (25 Seats)')

ax5.set_xlabel('Active Shuttle Unit ID')
ax5.set_ylabel('Passenger Count')
ax5.set_ylim(0, 30)
ax5.grid(axis='y', linestyle=':', alpha=0.5)

# Place legend in dedicated channel above axis top
ax5.legend(loc='lower center', bbox_to_anchor=(0.5, 1.04), ncol=3, framealpha=0.95, fontsize=8,
           edgecolor='#94A3B8', columnspacing=1.0, handletextpad=0.4)

for i, (occ, ava) in enumerate(zip(occupied, available)):
    ax5.text(i, occ/2, f"{occ}", ha='center', va='center', color='white', weight='bold', fontsize=9.5)
    ax5.text(i, occ + ava + 0.8, f"{(occ/25)*100:.0f}%", ha='center', va='bottom', fontsize=9, weight='bold', color='#1E293B')

save_fig(fig5, "fig5_seating_capacity.png")


# ================= FIGURE 6: STOP DWELL BOTTLENECKS =================
fig6, ax6 = plt.subplots(figsize=(7.2, 3.0))
stops_list = ['Main Gate', 'Library', 'SMV Core', 'Foodys Hub', 'J&H Hostels', 'Hostels A–B', 'Hostels L–Q']
dwell_secs = [28, 42, 68, 76, 38, 32, 45]
colors_dwell = ['#0284C7' if d < 40 else ('#F59E0B' if d < 60 else '#DC2626') for d in dwell_secs]

y_pos = np.arange(len(stops_list))
bars_d = ax6.barh(y_pos, dwell_secs, color=colors_dwell, edgecolor='#1E293B', height=0.6, linewidth=1.1)
ax6.set_yticks(y_pos)
ax6.set_yticklabels(stops_list, fontsize=9)
ax6.invert_yaxis()
ax6.set_xlabel('Accumulated Boarding Dwell & Queuing Delay (Seconds)')
ax6.set_title('Station Latency & Transit Bottlenecks Across Campus Stations', fontsize=10, weight='bold', pad=10)
ax6.set_xlim(0, 95)
ax6.grid(axis='x', linestyle=':', alpha=0.6)

for b in bars_d:
    w = b.get_width()
    ax6.text(w + 1.5, b.get_y() + b.get_height()/2, f"{int(w)}s", ha='left', va='center', fontsize=8.5, weight='bold', color='#1E293B')

fig6.tight_layout()
save_fig(fig6, "fig6_stop_dwell_bottlenecks.png")


# ================= FIGURE 7: LATENCY BREAKDOWN =================
fig7, (ax7a, ax7b) = plt.subplots(1, 2, figsize=(7.2, 3.0))

labels = ['Cruising (Moving)', 'Boarding Dwell', 'Rain Drag Delay', 'Traffic Bottlenecks', 'Crossing Signals']
vals_sunny = [58, 22, 0, 0, 20]
vals_rain_cong = [38, 18, 22, 14, 8]
colors_lat = ['#38BDF8', '#10B981', '#60A5FA', '#F43F5E', '#F59E0B']

wedges1, texts1, autotexts1 = ax7a.pie(vals_sunny, labels=None, autopct='%1.0f%%', startangle=140,
                                        colors=colors_lat, pctdistance=0.75,
                                        wedgeprops=dict(width=0.45, edgecolor='#1E293B', linewidth=1.0))
for at in autotexts1:
    at.set_fontsize(8.5)
    at.set_weight('bold')
ax7a.set_title('(a) Ideal Ambient (Sunny)', fontsize=9.5, weight='bold', pad=8)

wedges2, texts2, autotexts2 = ax7b.pie(vals_rain_cong, labels=None, autopct='%1.0f%%', startangle=140,
                                        colors=colors_lat, pctdistance=0.75,
                                        wedgeprops=dict(width=0.45, edgecolor='#1E293B', linewidth=1.0))
for at in autotexts2:
    at.set_fontsize(8.5)
    at.set_weight('bold')
ax7b.set_title('(b) Adverse (Rain + Congestion)', fontsize=9.5, weight='bold', pad=8)

fig7.legend(labels, loc='lower center', ncol=3, fontsize=8, framealpha=0.95,
            bbox_to_anchor=(0.5, -0.06), edgecolor='#94A3B8')
fig7.tight_layout()
save_fig(fig7, "fig7_latency_breakdown.png")

print("All 7 figures regenerated cleanly with expanded aspect ratio and zero collisions.")
