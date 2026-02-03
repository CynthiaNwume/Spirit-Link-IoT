/**
 * SPIRIT-LINK FRONTEND - V1.0
 * Developed by Ekene Cynthia Nwume
 * * DESIGN PHILOSOPHY: 
 * This project utilizes an "Emotional UI" to bridge the gap between 
 * cold hardware telemetry and immersive digital storytelling.
 */

import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion'; 
/* eslint-enable no-unused-vars */
import './App.css';

// -----------------------------------------------------------------
// 1. MODULAR AMBIENT COMPONENTS
// -----------------------------------------------------------------

function Steam({ temp }) {
  if (temp < 45) return null; // Logic: Thermal stress generates particles
  return (
    <motion.div
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: [0, 0.5, 0], y: -60, scale: [1, 1.5, 2] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="steam-cloud"
    >☁️</motion.div>
  );
}

function SootSprite({ speed }) {
  // Logic: Mapping hardware frequency to CSS vibration intensity
  const jitter = speed / 10;
  const spriteColor = speed > 50 ? "#c0392b" : "#1a1a1a";

  return (
    <motion.div
      className="soot-sprite"
      animate={{ x: [0, jitter, -jitter, 0], y: [0, -jitter, jitter, 0] }}
      transition={{ repeat: Infinity, duration: 0.15 }}
    >
      <div className="soot-body" style={{ backgroundColor: spriteColor, boxShadow: `0 0 15px 8px ${spriteColor}` }}>
        <div className="eye left"></div>
        <div className="eye right"></div>
      </div>
    </motion.div>
  );
}

function NoFaceSpirit() {
  return (
    <motion.div
      className="no-face"
      animate={{ y: [0, -30, 0], x: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 8, repeat: Infinity }}
    >
      <div className="mask"><div className="eye-hole"></div><div className="eye-hole"></div></div>
    </motion.div>
  );
}

function RadishSpirit() {
  return (
    <motion.div
      className="ambient-spirit radish"
      animate={{ x: ["-20vw", "120vw"] }} 
      transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
    >
      <div className="radish-body"><div className="leaf-hat"></div></div>
    </motion.div>
  );
}

function DuckSpirit() {
  return (
    <motion.div
      className="ambient-spirit duck"
      animate={{ x: ["120vw", "-20vw"], y: [0, 50, 0] }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
    >🐥</motion.div>
  );
}

function Gauge({ label, value, unit, color }) {
  return (
    <div className="gauge-card">
      {label === "BOILER_HEAT" && <Steam temp={value} />}
      <h3>{label}</h3>
      <div className="gauge-outer">
        <motion.div 
          className="gauge-inner"
          animate={{ width: `${value}%` }}
          transition={{ type: "spring", stiffness: 50 }}
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="gauge-value">{value}{unit}</span>
    </div>
  );
}

// -----------------------------------------------------------------
// 2. MAIN APPLICATION LOGIC
// -----------------------------------------------------------------

const socket = io('http://localhost:5001');

function App() {
  const [telemetry, setTelemetry] = useState({ cpu: 0, ram: 0, temp: 0, timestamp: '--:--:--' });
  const [isFeeding, setIsFeeding] = useState(false); // Manages manual override state

  /**
   * INTERACTION LOGIC:
   * Simulates a 'Coal Toss' by manually spiking the local state.
   * Demonstrates handling UI-driven events alongside external data streams.
   */
  const handleCoalToss = () => {
    setIsFeeding(true);
    setTelemetry(prev => ({ ...prev, temp: (parseFloat(prev.temp) + 15).toFixed(1) }));
    
    // Reset to sensor data after 4 seconds
    setTimeout(() => setIsFeeding(false), 4000);
  };

  useEffect(() => {
    socket.on('telemetry_update', (data) => {
      // If user is currently 'stoking', we pause sensor updates for temp
      if (!isFeeding) {
        setTelemetry(data);
      }
    });
    return () => socket.off('telemetry_update');
  }, [isFeeding]);

  return (
    <div className="boiler-room">
      <div className="overlay-texture"></div>
      
      {/* Background Ambient Spirits */}
      <NoFaceSpirit />
      <RadishSpirit />
      <DuckSpirit />
      
      <header className="ghibli-header">
        <h1>BATHHOUSE_VITAL_MONITOR</h1>
        <div className="system-meta">
          <span>STATUS: {isFeeding ? "🔥 STOKING FIRE..." : "OPERATIONAL"}</span>
          <span>TIME: {telemetry.timestamp}</span>
        </div>
      </header>

      <main className="gauge-cluster">
        <Gauge label="BOILER_HEAT" value={telemetry.temp} unit="°C" color="#e67e22" />
        <Gauge label="SPIRIT_LOAD" value={telemetry.cpu} unit="%" color="#2ecc71" />
        <Gauge label="MEMORY_MIST" value={telemetry.ram} unit="%" color="#3498db" />
      </main>

      <div className="interaction-zone">
        <motion.button 
          whileHover={{ scale: 1.1, backgroundColor: "#a04000" }}
          whileTap={{ scale: 0.9 }}
          onClick={handleCoalToss}
          className="coal-button"
        >
          {isFeeding ? "🔥 FEEDING..." : "TOSS COAL 🦴"}
        </motion.button>
      </div>

      <section className="about-scroll">
        <div className="parchment-content">
          <h2>🏮 PROJECT CASE STUDY: SPIRIT-LINK IoT</h2>
          <p className="intro-text">
            I designed this system to demonstrate the intersection of <strong>Real-Time Systems</strong> 
            and <strong>Creative UI Development</strong>.
          </p>

          <div className="info-grid">
            <div className="info-box">
              <h3>📡 The Data Pipeline</h3>
              <p>Built using a <strong>Full-Stack WebSocket Architecture</strong>. Data is pushed from 
              a Python backend to the React interface every 2 seconds via Socket.io.</p>
            </div>
            <div className="info-box">
              <h3>🧠 Creative Engineering</h3>
              <p>Implemented <strong>Physics-Based Visuals</strong>. Mapping raw CPU stress to 
              character vibration provides an intuitive 'Emotional UI' experience.</p>
            </div>
            <div className="info-box">
              <h3>⚙️ Hardware Integration</h3>
              <p>Designed to be <strong>Hardware-Agnostic</strong>; the system switches between 
              Raspberry Pi sensors and simulated MacBook telemetry automatically.</p>
            </div>
            <div className="info-box">
              <h3>🎨 Visual Architecture</h3>
              <p>Utilizes <strong>Modular React Components</strong> and CSS texture overlays to 
              replicate the hand-painted aesthetic of Studio Ghibli.</p>
            </div>
          </div>

          <div className="tech-pills">
            <span>React.js</span> <span>Python</span> <span>WebSockets</span> 
            <span>Framer Motion</span> <span>IoT Architecture</span>
          </div>
          
          <p className="footer-note">Developed by Ekene Cynthia Nwume // Computer Programming Graduate</p>
        </div>
      </section>

      <SootSprite speed={telemetry.cpu} />
    </div>
  );
}

export default App;