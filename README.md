# Spirit-Link IoT: Ghibli-Inspired Telemetry Dashboard

An interactive, real-time hardware monitoring system that transforms clinical system data into an "Emotional UI" inspired by the boiler room in Studio Ghibli's *Spirited Away*.

## The Innovation
Most system monitors are boring. **Spirit-Link** treats hardware vitals as a living ecosystem. Using WebSockets, it streams live CPU, RAM, and Thermal data from a Raspberry Pi (or MacBook) into a React-based "Bathhouse" environment.

## Tech Stack
- **Frontend:** React, Framer Motion (for physics-based animations), Socket.io-client.
- **Backend:** Python (Flask-SocketIO), Psutil for hardware abstraction.
- **Networking:** Real-time bi-directional WebSockets.
- **Design:** Custom CSS with "Paper-Texture" overlays and hand-painted Ghibli aesthetics.

## Key Features
- **Soot Sprite Vitals:** A character that jitters and changes color based on CPU stress.
- **Steam Simulation:** Dynamic CSS/Framer-Motion particles that trigger when the CPU temperature exceeds 45°C.
- **Hardware Agnostic:** Automatically detects if it's running on a Raspberry Pi or simulated on a Mac.

## Installation & Setup
1. **Backend:**
   ```bash
   cd pi-backend
   pip install -r requirements.txt
   python app.py
Frontend:

Bash
cd dashboard-frontend
npm install
npm run dev
Developed with ❤️ by Ekene Cynthia Nwume