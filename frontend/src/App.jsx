
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls, Grid, Stars, Line, Html, Float
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import {
  Shield, Activity, BrainCircuit, Database, Server, Zap,
  Play, Pause, RefreshCw, SkipBack, SkipForward, Volume2,
  VolumeX, Music, Download, FileText, AlertTriangle,
  CheckCircle2, Radio, Target, Cpu, TrendingUp,
  Clock, BarChart3, Network, Eye, Crosshair, Terminal,
  Layers, ShieldCheck, Gauge, Fingerprint, Cloud,
  Lock, HardDrive, Building2
} from "lucide-react";
import "./index.css";

const API = "http://127.0.0.1:8000";

/* =========================================================
   VIRTUAL ENTERPRISE INFRASTRUCTURE
========================================================= */

const serverNodes = [
  { name: "HR SERVER", detail: "IDENTITY MANAGEMENT", pos: [-7, 0, 1.5], color: "#24dfff", zone: "CORPORATE" },
  { name: "NETWORK SERVER", detail: "TRAFFIC ROUTING", pos: [-4.7, 0, -2.7], color: "#24dfff", zone: "NETWORK" },
  { name: "DATABASE SERVER", detail: "DATA STORAGE", pos: [-1.8, 0, -4.1], color: "#a78bfa", zone: "DATA" },
  { name: "DECOY SERVER", detail: "DECEPTION RESOURCE", pos: [6.8, 0, 1.5], color: "#ff347b", zone: "DECEPTION" },
  { name: "CLOUD INFRA", detail: "VIRTUAL CLOUD SERVICES", pos: [1.8, 0, -4.1], color: "#42baff", zone: "CLOUD" },
  { name: "FINANCE SERVER", detail: "FINANCIAL SYSTEMS", pos: [-7, 0, -3.2], color: "#48e9a3", zone: "CORPORATE" },
  { name: "APPLICATION SERVER", detail: "BUSINESS APPLICATIONS", pos: [4.7, 0, -2.7], color: "#a78bfa", zone: "APPLICATION" },
  { name: "FILE STORAGE", detail: "DOCUMENT REPOSITORY", pos: [7, 0, -3.2], color: "#48e9a3", zone: "DATA" },
  { name: "AUTH SERVER", detail: "ACCESS CONTROL", pos: [-3.3, 0, 3.3], color: "#42baff", zone: "IDENTITY" },
  { name: "SECURITY OPS", detail: "MONITORING CENTRE", pos: [3.3, 0, 3.3], color: "#ffb454", zone: "SECURITY" }
];

const intentColors = {
  reconnaissance: "#24dfff",
  credential_discovery: "#ff347b",
  database_targeting: "#a78bfa",
  file_discovery: "#48e9a3"
};

const intentNames = {
  reconnaissance: "RECONNAISSANCE",
  credential_discovery: "CREDENTIAL DISCOVERY",
  database_targeting: "DATABASE TARGETING",
  file_discovery: "FILE DISCOVERY"
};

function normalizeConfidence(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(100, n > 1 ? n : n * 100));
}

function formatIntent(value) {
  return String(value || "unknown").replaceAll("_", " ").toUpperCase();
}

/* =========================================================
   3D NETWORK WORLD
========================================================= */

function Globe() {
  const globe = useRef();
  const rings = useRef();
  const core = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (globe.current) globe.current.rotation.y = t * 0.12;
    if (rings.current) rings.current.rotation.y = t * 0.08;
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.018);
  });

  return (
    <group position={[0, 1.6, 0]}>
      <mesh ref={core}>
        <sphereGeometry args={[1.1, 64, 48]} />
        <meshBasicMaterial color="#087cce" transparent opacity={0.1} />
      </mesh>
      <group ref={globe}>
        <mesh>
          <sphereGeometry args={[1.08, 64, 48]} />
          <meshBasicMaterial color="#12dfff" wireframe transparent opacity={0.58} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.02, 36, 28]} />
          <meshBasicMaterial color="#1265a5" wireframe transparent opacity={0.22} />
        </mesh>
      </group>
      <group ref={rings}>
        {[0, 1, 2, 3, 4].map(i => (
          <mesh key={i} rotation={[i * 0.32, 0, i * 0.16]}>
            <torusGeometry args={[0.94 + i * 0.035, 0.006, 6, 100]} />
            <meshBasicMaterial color={i % 2 ? "#168bff" : "#53f2ff"} transparent opacity={0.48} />
          </mesh>
        ))}
        <mesh rotation={[1.1, 0.4, 0.2]}>
          <torusGeometry args={[1.4, 0.012, 8, 120]} />
          <meshBasicMaterial color="#24eaff" />
        </mesh>
      </group>
      <mesh position={[0, -1.18, 0]}>
        <cylinderGeometry args={[1.45, 1.65, 0.12, 64]} />
        <meshStandardMaterial color="#09243b" metalness={0.95} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.11, 0]}>
        <ringGeometry args={[1.4, 1.55, 90]} />
        <meshBasicMaterial color="#28eaff" />
      </mesh>
      <pointLight color="#12cfff" intensity={2.8} distance={5} />
    </group>
  );
}

function ServerUnit({ node, active }) {
  const led = useRef();

  useFrame(({ clock }) => {
    if (led.current) {
      led.current.material.emissiveIntensity =
        active ? 2.7 + Math.sin(clock.elapsedTime * 8) * 0.9 : 0.65;
    }
  });

  return (
    <group position={node.pos}>
      <mesh position={[0, 0.83, 0]} castShadow>
        <boxGeometry args={[0.82, 1.65, 0.76]} />
        <meshStandardMaterial color={active ? "#32142a" : "#10283b"} metalness={0.94} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.83, 0.385]}>
        <boxGeometry args={[0.72, 1.53, 0.025]} />
        <meshStandardMaterial color="#06131f" metalness={0.8} roughness={0.3} />
      </mesh>
      {[0, 1, 2, 3].map(i => (
        <group key={i} position={[0, 0.27 + i * 0.35, 0.405]}>
          <mesh>
            <boxGeometry args={[0.59, 0.25, 0.025]} />
            <meshStandardMaterial color="#15354a" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.19, 0, 0.02]}>
            <boxGeometry args={[0.035, 0.10, 0.012]} />
            <meshBasicMaterial color="#254b60" />
          </mesh>
          <mesh position={[0.22, 0, 0.04]} ref={i === 3 ? led : null}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={active ? 2.8 : 0.65} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.68, 0]}>
        <boxGeometry args={[0.68, 0.045, 0.62]} />
        <meshBasicMaterial color={node.color} />
      </mesh>
      <mesh position={[0, -0.015, 0]}>
        <boxGeometry args={[0.94, 0.06, 0.9]} />
        <meshStandardMaterial color="#0a263b" metalness={0.9} />
      </mesh>
      <pointLight position={[0, 0.8, 0.5]} color={node.color} intensity={active ? 2.2 : 0.45} distance={3} />
      <Html position={[0, 2.03, 0]} center distanceFactor={11} style={{ pointerEvents: "none" }}>
        <div className={`world-label ${active ? "world-label-active" : ""}`}>
          <b>{node.name}</b>
          <small>{node.detail}</small>
          <small>{active ? "● FOCUS NODE" : `● ${node.zone}`}</small>
        </div>
      </Html>
    </group>
  );
}

function ReactLine({ points, color, opacity = 1, width = 1.5 }) {
  return <Line points={points} color={color} lineWidth={width} transparent opacity={opacity} />;
}

function NetworkTopology({ active, targetIndex }) {
  const packet = useRef();
  const packet2 = useRef();

  const positions = useMemo(
    () => serverNodes.map(n => [n.pos[0], 0.9, n.pos[2]]),
    []
  );

  useFrame(({ clock }) => {
    if (!packet.current || !packet2.current) return;
    const t = (clock.elapsedTime * 0.22) % 1;
    const target = positions[targetIndex] || positions[3];

    packet.current.position.set(
      -8 + t * (target[0] + 8),
      1.15 + Math.sin(t * Math.PI) * 1.5,
      1.5 + t * (target[2] - 1.5)
    );
    packet.current.visible = active;

    const t2 = (clock.elapsedTime * 0.15 + 0.5) % 1;
    packet2.current.position.set(
      positions[1][0] + t2 * (positions[6][0] - positions[1][0]),
      0.95 + Math.sin(t2 * Math.PI) * 0.8,
      positions[1][2] + t2 * (positions[6][2] - positions[1][2])
    );
  });

  const links = [
    [0, 1], [1, 2], [2, 4], [4, 6], [6, 3],
    [0, 8], [8, 9], [9, 3], [5, 1], [2, 7],
    [6, 7], [4, 9]
  ];

  return (
    <group>
      {positions.map((p, i) => (
        <ReactLine
          key={`core-${i}`}
          points={[[0, 1.55, 0], p]}
          color={i === targetIndex && active ? "#ff347b" : "#168ab4"}
          opacity={i === targetIndex && active ? 0.95 : 0.3}
          width={i === targetIndex && active ? 2.8 : 0.8}
        />
      ))}
      {links.map(([a, b], i) => (
        <ReactLine key={`link-${i}`} points={[positions[a], positions[b]]} color="#24dfff" opacity={0.32} width={0.9} />
      ))}
      <mesh ref={packet}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial color="#ff347b" />
      </mesh>
      <mesh ref={packet2}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshBasicMaterial color="#24dfff" />
      </mesh>
      {positions.map((p, i) => (
        <mesh key={`node-${i}`} position={p}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={i === targetIndex && active ? "#ff347b" : "#28eaff"} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingParticles() {
  const ref = useRef();
  const positions = useMemo(() => {
    const a = [];
    for (let i = 0; i < 450; i++) {
      a.push((Math.random() - 0.5) * 22, Math.random() * 7, (Math.random() - 0.5) * 17);
    }
    return new Float32Array(a);
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#38dfff" size={0.025} transparent opacity={0.65} />
    </points>
  );
}

function CyberWorld({ active, targetIndex }) {
  return (
    <Canvas camera={{ position: [0, 10, 19], fov: 43 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={["#020711"]} />
      <fog attach="fog" args={["#020711", 18, 38]} />
      <ambientLight intensity={0.48} />
      <pointLight position={[0, 7, 3]} intensity={3} color="#00cfff" />
      <pointLight position={[-8, 3, 0]} intensity={1.6} color="#183fff" />
      <pointLight position={[8, 3, 2]} intensity={1.5} color="#ff1768" />
      <Stars radius={70} depth={45} count={1500} factor={2.3} fade speed={0.3} />
      <Grid
        position={[0, -0.02, 0]}
        args={[30, 25]}
        cellSize={0.7}
        cellThickness={0.7}
        cellColor="#123d58"
        sectionSize={3.5}
        sectionThickness={1.2}
        sectionColor="#0785a8"
        fadeDistance={32}
        fadeStrength={1.5}
        infiniteGrid
      />
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[23, 19]} />
        <meshBasicMaterial color="#061323" transparent opacity={0.2} />
      </mesh>
      <Globe />
      <NetworkTopology active={active} targetIndex={targetIndex} />
      {serverNodes.map((node, i) => (
        <ServerUnit key={node.name} node={node} active={active && i === targetIndex} />
      ))}
      <FloatingParticles />
      <Html position={[0, 5.3, 0]} center distanceFactor={13} style={{ pointerEvents: "none" }}>
        <div className="world-title">
          <span>DECOY MIND // ENTERPRISE VIRTUAL INFRASTRUCTURE</span>
          <b>3D CYBER DEFENCE NETWORK</b>
        </div>
      </Html>
      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={13}
        maxDistance={25}
        maxPolarAngle={Math.PI / 2.03}
        minPolarAngle={0.45}
        autoRotate
        autoRotateSpeed={0.13}
        enableDamping
      />
      <EffectComposer>
        <Bloom intensity={1.15} luminanceThreshold={0.13} luminanceSmoothing={0.8} />
        <Vignette eskil={false} offset={0.12} darkness={0.8} />
      </EffectComposer>
    </Canvas>
  );
}

/* =========================================================
   DASHBOARD COMPONENTS
========================================================= */

function Stat({ icon, label, value, sub }) {
  return (
    <div className="stat-card">
      <span>{icon}</span>
      <small>{label}</small>
      <b>{value}</b>
      {sub && <em>{sub}</em>}
    </div>
  );
}

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div className="section-title">
      <div className="section-title-icon">{icon}</div>
      <div><h2>{title}</h2><p>{subtitle}</p></div>
    </div>
  );
}

function Info({ label, value }) {
  return <div className="info-card"><small>{label}</small><b>{value}</b></div>;
}

function TrendChart({ events }) {
  const data = useMemo(
    () => [...events].slice(0, 12).reverse().map(e => normalizeConfidence(e.confidence)).filter(v => v !== null),
    [events]
  );

  if (!data.length) return <div className="chart-empty">Run simulations to build the event trend.</div>;

  const points = data.map((v, i) => {
    const x = 12 + (i / Math.max(data.length - 1, 1)) * 276;
    const y = 104 - v * 0.82;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 300 120" role="img" aria-label="Recent event confidence trend" style={{ width: "100%", height: "auto" }}>
      <defs>
        <linearGradient id="confidenceFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#27ddff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#27ddff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 45, 70, 95].map(y => (
        <line key={y} x1="10" y1={y} x2="290" y2={y} stroke="#244054" strokeDasharray="3 5" />
      ))}
      <polygon points={`12,104 ${points} 288,104`} fill="url(#confidenceFill)" />
      <polyline points={points} fill="none" stroke="#27ddff" strokeWidth="2.7" />
      {data.map((v, i) => {
        const x = 12 + (i / Math.max(data.length - 1, 1)) * 276;
        const y = 104 - v * 0.82;
        return <circle key={i} cx={x} cy={y} r="3" fill="#e8fbff" stroke="#27ddff" strokeWidth="1.5" />;
      })}
    </svg>
  );
}

function IntentDonut({ events }) {
  const data = Object.keys(intentColors).map(key => ({
    key,
    label: intentNames[key],
    color: intentColors[key],
    count: events.filter(e => (e.predicted_intent || e.intent) === key).length
  }));

  const total = data.reduce((sum, item) => sum + item.count, 0);
  let offset = 0;
  const radius = 68;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="donut-layout">
      <div className="donut-visual">
        <svg viewBox="0 0 180 180" role="img" aria-label="Intent distribution donut chart">
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#142c40" strokeWidth="17" />
          {data.map(item => {
            const length = total ? item.count / total * circumference : 0;
            const currentOffset = offset;
            offset += length;
            return (
              <circle
                key={item.key}
                cx="90" cy="90" r={radius}
                fill="none" stroke={item.color} strokeWidth="17"
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-currentOffset}
                transform="rotate(-90 90 90)"
                style={{ filter: `drop-shadow(0 0 5px ${item.color}88)`, transition: "all .6s ease" }}
              />
            );
          })}
          <text x="90" y="85" textAnchor="middle" fill="#f0fbff" fontSize="27" fontWeight="800">{total}</text>
          <text x="90" y="104" textAnchor="middle" fill="#83a8bd" fontSize="8" letterSpacing="1.5">EVENTS</text>
        </svg>
      </div>
      <div className="donut-legend">
        {data.map(item => (
          <div className="donut-legend-item" key={item.key}>
            <i style={{ background: item.color, boxShadow: `0 0 9px ${item.color}` }} />
            <span>{item.label}</span><b>{item.count}</b>
          </div>
        ))}
        {!total && <small className="no-data-label">Awaiting event records</small>}
      </div>
    </div>
  );
}

function ActivityChart({ events }) {
  const samples = useMemo(() => {
    return [...events].slice(0, 10).reverse().map((event, index) => ({
      index: index + 1,
      confidence: normalizeConfidence(event.confidence) ?? 0,
      label: formatIntent(event.predicted_intent || event.intent || "UNKNOWN")
    }));
  }, [events]);

  if (!samples.length) return <div className="chart-empty">No activity to visualise yet.</div>;

  return (
    <div className="activity-chart">
      {samples.map((item, i) => (
        <div className="activity-column" key={i} title={`${item.label} · ${item.confidence.toFixed(1)}%`}>
          <div className="activity-column-value">{Math.round(item.confidence)}%</div>
          <div className="activity-column-track">
            <div className="activity-column-fill" style={{ height: `${Math.max(item.confidence, 2)}%` }} />
          </div>
          <small>{String(item.index).padStart(2, "0")}</small>
        </div>
      ))}
    </div>
  );
}

function IntentChart({ events }) {
  const intents = Object.keys(intentColors);
  const counts = intents.map(intent => ({
    intent,
    count: events.filter(e => (e.predicted_intent || e.intent) === intent).length,
    color: intentColors[intent]
  }));
  const total = counts.reduce((sum, x) => sum + x.count, 0);

  return (
    <div className="intent-chart">
      {counts.map(item => (
        <div className="intent-bar-row" key={item.intent}>
          <div className="intent-bar-label"><span>{formatIntent(item.intent)}</span><b>{item.count}</b></div>
          <div className="intent-bar-track">
            <div className="intent-bar-fill" style={{
              width: `${total ? item.count / total * 100 : 0}%`,
              background: item.color,
              boxShadow: `0 0 12px ${item.color}55`
            }} />
          </div>
        </div>
      ))}
      {!total && <p className="chart-empty">No intent records yet.</p>}
    </div>
  );
}

function ConfidenceGauge({ value }) {
  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const progress = value == null ? 0 : (value / 100) * circumference;

  return (
    <div className="confidence-gauge">
      <svg viewBox="0 0 110 110" width="110" height="110">
        <circle cx="55" cy="55" r={radius} stroke="#18354b" strokeWidth="9" fill="none" />
        <circle
          cx="55" cy="55" r={radius}
          stroke="#24dfff" strokeWidth="9" fill="none"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          transform="rotate(-90 55 55)"
          style={{ filter: "drop-shadow(0 0 6px #24dfff)", transition: "stroke-dasharray .5s ease" }}
        />
        <text x="55" y="52" textAnchor="middle" fill="#f1fbff" fontSize="19" fontWeight="700">
          {value == null ? "—" : `${Math.round(value)}%`}
        </text>
        <text x="55" y="68" textAnchor="middle" fill="#7b9eb4" fontSize="7">CONFIDENCE</text>
      </svg>
    </div>
  );
}

/* =========================================================
   3D ANALYTICS LAB
========================================================= */

function AnalysisColumn({ item, x, height, selected, onSelect }) {
  const markerRef = useRef();
  const barRef = useRef();

  useFrame(({ clock }) => {
    if (markerRef.current) markerRef.current.scale.setScalar(selected ? 1.25 + Math.sin(clock.elapsedTime * 4) * 0.12 : 1);
    if (barRef.current) barRef.current.material.emissiveIntensity = selected ? 1.6 : 0.55;
  });

  return (
    <group>
      <Line
        points={[[0, 2.5, -1.1], [x, height + 0.35, 0]]}
        color={item.color}
        transparent
        opacity={selected ? 0.95 : 0.35}
        lineWidth={selected ? 2.5 : 1}
      />
      <mesh position={[x, 0.09, 0]}>
        <cylinderGeometry args={[0.52, 0.62, 0.16, 32]} />
        <meshStandardMaterial color="#102c43" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh
        ref={barRef}
        position={[x, height / 2 + 0.17, 0]}
        onPointerOver={e => {
          e.stopPropagation();
          onSelect(item.intent);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onSelect(null);
          document.body.style.cursor = "auto";
        }}
        onClick={e => {
          e.stopPropagation();
          onSelect(item.intent);
        }}
      >
        <boxGeometry args={[selected ? 0.94 : 0.76, height, selected ? 0.94 : 0.76]} />
        <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={selected ? 1.6 : 0.55} metalness={0.6} roughness={0.24} transparent opacity={0.9} />
      </mesh>
      <mesh ref={markerRef} position={[x, height + 0.28, 0]}>
        <sphereGeometry args={[0.1, 18, 18]} />
        <meshBasicMaterial color={item.color} />
      </mesh>
      <Html position={[x, height + 0.68, 0]} center distanceFactor={11} style={{ pointerEvents: "none" }}>
        <div style={{ color: "#effcff", fontWeight: 800, fontSize: 15, textShadow: `0 0 12px ${item.color}`, whiteSpace: "nowrap" }}>
          {item.count}
        </div>
      </Html>
      <Html position={[x, -0.28, 0.35]} center distanceFactor={10} style={{ pointerEvents: "none" }}>
        <div style={{ width: 105, textAlign: "center", color: item.color, fontSize: 8, fontWeight: 800, letterSpacing: ".06em", lineHeight: 1.4 }}>
          {item.label}
        </div>
      </Html>
      {selected && (
        <Html position={[x, height + 1.15, 0]} center distanceFactor={9} style={{ pointerEvents: "none" }}>
          <div style={{
            minWidth: 145, padding: 11, background: "rgba(3,13,28,.97)",
            border: `1px solid ${item.color}`, borderRadius: 7,
            color: "#e8faff", boxShadow: `0 0 22px ${item.color}44`, fontSize: 10
          }}>
            <b style={{ color: item.color }}>{item.label}</b>
            <div style={{ marginTop: 8 }}>Recorded events: {item.count}</div>
            <div style={{ marginTop: 5 }}>Average confidence: {item.confidence == null ? "—" : `${item.confidence.toFixed(1)}%`}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function AnalysisLab({ events }) {
  const controlsRef = useRef();
  const [selected, setSelected] = useState(null);

  const analysisData = useMemo(() => {
    return Object.keys(intentColors).map(intent => {
      const matching = events.filter(e => (e.predicted_intent || e.intent) === intent);
      const values = matching.map(e => normalizeConfidence(e.confidence)).filter(v => v !== null);
      return {
        intent,
        label: intentNames[intent],
        count: matching.length,
        confidence: values.length ? values.reduce((a, b) => a + b, 0) / values.length : null,
        color: intentColors[intent]
      };
    });
  }, [events]);

  const maxCount = Math.max(1, ...analysisData.map(item => item.count));

  const averageConfidence = useMemo(() => {
    const values = events.map(e => normalizeConfidence(e.confidence)).filter(v => v !== null);
    return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
  }, [events]);

  const confidenceSamples = useMemo(
    () => events.slice(0, 8).map(e => normalizeConfidence(e.confidence)),
    [events]
  );

  const resetCamera = () => {
    controlsRef.current?.reset();
    setSelected(null);
  };

  return (
    <section className="section-card analysis-lab">
      <SectionTitle icon={<BrainCircuit />} title="3D BEHAVIOURAL INTELLIGENCE LAB" subtitle="Interactive three-dimensional analysis of recorded AI intent classifications and confidence." />
      <div className="analysis-toolbar">
        <div className="analysis-tags">
          <span>EVENTS ANALYSED: {events.length}</span>
          <span>INTENT CLASSES: 04</span>
          <span>AVG CONFIDENCE: {averageConfidence == null ? "—" : `${averageConfidence.toFixed(1)}%`}</span>
        </div>
        <button className="analysis-reset" onClick={resetCamera}><RefreshCw size={13} /> RESET 3D VIEW</button>
      </div>

      <div className="analysis-canvas">
        <Canvas camera={{ position: [0, 5.8, 10], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
          <color attach="background" args={["#04101e"]} />
          <fog attach="fog" args={["#04101e", 12, 24]} />
          <ambientLight intensity={0.65} />
          <pointLight position={[0, 7, 4]} intensity={2.5} color="#24dfff" />
          <pointLight position={[-5, 3, -2]} intensity={1.4} color="#416dff" />
          <pointLight position={[5, 3, 2]} intensity={1.2} color="#a78bfa" />
          <Stars radius={45} depth={25} count={650} factor={1.7} fade speed={0.2} />
          <Grid position={[0, -0.03, 0]} args={[16, 16]} cellSize={0.5} cellThickness={0.6} cellColor="#16415b" sectionSize={2} sectionThickness={1} sectionColor="#087eaa" fadeDistance={18} infiniteGrid />
          <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.2}>
            <group position={[0, 2.5, -1.1]}>
              <mesh>
                <icosahedronGeometry args={[0.58, 2]} />
                <meshStandardMaterial color="#087cce" emissive="#087cce" emissiveIntensity={1.4} metalness={0.75} roughness={0.2} wireframe />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.3, 24, 24]} />
                <meshBasicMaterial color="#24dfff" transparent opacity={0.45} />
              </mesh>
              <mesh rotation={[0.5, 0.2, 0]}>
                <torusGeometry args={[0.83, 0.012, 8, 80]} />
                <meshBasicMaterial color="#24dfff" />
              </mesh>
              <Html position={[0, 1.05, 0]} center distanceFactor={10}>
                <div className="analysis-core-label">AI INTELLIGENCE CORE</div>
              </Html>
            </group>
          </Float>
          {analysisData.map((item, i) => (
            <AnalysisColumn key={item.intent} item={item} x={(i - 1.5) * 2.15} height={0.12 + (item.count / maxCount) * 2.2} selected={selected === item.intent} onSelect={setSelected} />
          ))}
          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={false}
            enableZoom
            enableRotate
            enableDamping
            dampingFactor={0.06}
            minDistance={6}
            maxDistance={17}
            maxPolarAngle={Math.PI / 2.02}
            target={[0, 1.1, 0]}
          />
          <EffectComposer>
            <Bloom intensity={0.8} luminanceThreshold={0.18} luminanceSmoothing={0.8} />
            <Vignette eskil={false} offset={0.15} darkness={0.6} />
          </EffectComposer>
        </Canvas>
        <div className="analysis-overlay-top">3D INTENT DISTRIBUTION // INTERACTIVE VIEW</div>
        <div className="analysis-overlay-bottom">DRAG TO ROTATE · SCROLL TO ZOOM · HOVER TO INSPECT</div>
      </div>

      <div className="analysis-category-grid">
        {analysisData.map(item => (
          <button key={item.intent} className={`analysis-category ${selected === item.intent ? "selected" : ""}`} style={{ "--intent-color": item.color }} onClick={() => setSelected(selected === item.intent ? null : item.intent)}>
            <span>{item.label}</span>
            <b>{item.count}</b>
            <small>{item.confidence == null ? "No confidence data" : `Average confidence ${item.confidence.toFixed(1)}%`}</small>
          </button>
        ))}
      </div>

      <div className="confidence-lab">
        <div className="analytics-heading">
          <div><small>EVENT-LEVEL MODEL OUTPUT</small><b>Recorded confidence profile</b></div>
          <Gauge />
        </div>
        {confidenceSamples.some(v => v !== null) ? (
          <div className="confidence-bars">
            {confidenceSamples.map((value, i) => (
              <div className="confidence-bar-item" key={i}>
                <div className="confidence-bar-track"><div className="confidence-bar-fill" style={{ height: `${value ?? 0}%` }} /></div>
                <b>{value == null ? "—" : `${Math.round(value)}%`}</b>
                <small>EVENT {i + 1}</small>
              </div>
            ))}
          </div>
        ) : <div className="chart-empty">Awaiting recorded confidence values.</div>}
      </div>
      <p className="research-note">The 3D columns represent recorded predicted-intent event counts. Confidence bars use available event confidence values. This visualisation does not represent live network traffic.</p>
    </section>
  );
}

/* =========================================================
   MAIN APPLICATION
========================================================= */

function App() {
  const [status, setStatus] = useState(null);
  const [events, setEvents] = useState([]);
  const [comparison, setComparison] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [soundOn, setSoundOn] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const [replayIndex, setReplayIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [simulationActive, setSimulationActive] = useState(false);

  const audio = useRef(null);
  const music = useRef(null);

  /* BACKEND CONNECTION */
  const refresh = useCallback(async () => {
    try {
      const [s, e, c] = await Promise.all([
        fetch(`${API}/api/status`),
        fetch(`${API}/api/events`),
        fetch(`${API}/api/comparison`)
      ]);
      if (!s.ok || !e.ok || !c.ok) throw new Error("API request failed");

      const statusData = await s.json();
      const eventData = await e.json();
      const comparisonData = await c.json();

      setStatus(statusData);
      setEvents(Array.isArray(eventData) ? eventData : eventData.events || []);
      setComparison(comparisonData);
      setError("");
    } catch {
      setError("Backend connection unavailable. Start the FastAPI server.");
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 3000);
    return () => clearInterval(id);
  }, [refresh]);

  /* SOUND EFFECTS */
  const tone = useCallback((type = "click") => {
    if (!soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audio.current) audio.current = new Ctx();
      const ctx = audio.current;
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      const start = type === "alert" ? 380 : type === "success" ? 520 : 650;
      const end = type === "alert" ? 150 : type === "success" ? 900 : 780;

      osc.type = type === "alert" ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(start, now);
      osc.frequency.exponentialRampToValueAtTime(end, now + 0.3);
      gain.gain.setValueAtTime(type === "alert" ? 0.07 : 0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.33);
    } catch {}
  }, [soundOn]);

  /* =======================================================
     ORIGINAL CYBERPUNK + MELODIC AMBIENT SOUNDTRACK
     Browser-generated original music.
     Soft plucked melody, atmospheric pad, bass and pulse.
     It does not use or reproduce the original Neelothi track.
  ======================================================= */

  const stopMusic = useCallback(() => {
    const current = music.current;
    if (!current) {
      setMusicOn(false);
      return;
    }

    try {
      current.timers?.forEach(timer => clearInterval(timer));

      const ctx = current.ctx;
      const now = ctx.currentTime;

      current.master.gain.cancelScheduledValues(now);
      current.master.gain.setValueAtTime(current.master.gain.value, now);
      current.master.gain.linearRampToValueAtTime(0.0001, now + 1.1);

      current.oscillators.forEach(osc => {
        try { osc.stop(now + 1.15); } catch {}
      });

      setTimeout(() => {
        try {
          current.master.disconnect();
          current.filter.disconnect();
        } catch {}
      }, 1300);
    } catch {}

    music.current = null;
    setMusicOn(false);
  }, []);

  const toggleMusic = async () => {
    if (music.current) {
      stopMusic();
      return;
    }

    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) {
        setError("Your browser does not support Web Audio.");
        return;
      }

      const ctx = audio.current || new Ctx();
      audio.current = ctx;

      if (ctx.state === "suspended") await ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 3);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1250;
      filter.Q.value = 0.7;

      master.connect(filter);
      filter.connect(ctx.destination);

      const oscillators = [];
      const timers = [];

      // Deep cinematic bass and warm atmospheric pad.
      const padNotes = [
        { frequency: 55, volume: 0.24, type: "sine" },
        { frequency: 82.41, volume: 0.11, type: "triangle" },
        { frequency: 110, volume: 0.075, type: "sine" },
        { frequency: 164.81, volume: 0.045, type: "triangle" },
        { frequency: 220, volume: 0.018, type: "sine" }
      ];

      padNotes.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = note.type;
        osc.frequency.value = note.frequency;
        gain.gain.value = note.volume;
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        oscillators.push(osc);
      });

      // Slowly evolving filter movement.
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.055;
      lfoGain.gain.value = 390;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      oscillators.push(lfo);

      // Soft rhythmic cyber pulse.
      const pulseOsc = ctx.createOscillator();
      const pulseGain = ctx.createGain();
      const pulseLfo = ctx.createOscillator();
      const pulseLfoGain = ctx.createGain();

      pulseOsc.type = "sine";
      pulseOsc.frequency.value = 110;
      pulseGain.gain.value = 0.0001;
      pulseLfo.frequency.value = 0.18;
      pulseLfoGain.gain.value = 0.006;
      pulseLfo.connect(pulseLfoGain);
      pulseLfoGain.connect(pulseGain.gain);
      pulseOsc.connect(pulseGain);
      pulseGain.connect(master);
      pulseOsc.start();
      pulseLfo.start();
      oscillators.push(pulseOsc, pulseLfo);

      // Gentle high-frequency shimmer.
      const shimmer = ctx.createOscillator();
      const shimmerGain = ctx.createGain();
      shimmer.type = "sine";
      shimmer.frequency.value = 329.63;
      shimmerGain.gain.value = 0.006;
      shimmer.connect(shimmerGain);
      shimmerGain.connect(master);
      shimmer.start();
      oscillators.push(shimmer);

      // Original melodic phrase: gentle minor/pentatonic-inspired notes.
      // These are newly arranged notes, not a copied song melody.
      const melody = [
        392.00, 440.00, 523.25, 587.33,
        523.25, 440.00, 392.00, 329.63,
        392.00, 440.00, 493.88, 587.33,
        659.25, 587.33, 523.25, 440.00,
        392.00, 329.63, 293.66, 329.63,
        392.00, 440.00, 523.25, 440.00
      ];

      let noteIndex = 0;

      const playMelodyNote = () => {
        if (!music.current) return;

        const frequency = melody[noteIndex % melody.length];
        noteIndex++;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const noteFilter = ctx.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, now);
        noteFilter.type = "lowpass";
        noteFilter.frequency.value = 1800;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.07);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);

        osc.connect(noteFilter);
        noteFilter.connect(gain);
        gain.connect(master);

        osc.start(now);
        osc.stop(now + 1.8);
      };

      music.current = { ctx, master, filter, oscillators, timers };

      // Melody repeats slowly to create a cinematic ambient atmosphere.
      playMelodyNote();
      timers.push(setInterval(playMelodyNote, 650));

      // Subtle second melodic layer, offset from the main phrase.
      const harmony = [261.63, 293.66, 329.63, 392.00, 329.63, 293.66];
      let harmonyIndex = 0;

      const playHarmonyNote = () => {
        if (!music.current) return;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.value = harmony[harmonyIndex % harmony.length];
        harmonyIndex++;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.012, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

        osc.connect(gain);
        gain.connect(master);
        osc.start(now);
        osc.stop(now + 2.3);
      };

      timers.push(setInterval(playHarmonyNote, 1950));

      setMusicOn(true);
      setError("");
    } catch (err) {
      console.error("Music error:", err);
      setError("Background music could not start. Click the music button again.");
    }
  };

  /* AUDIO CLEANUP */
  useEffect(() => {
    return () => {
      if (music.current) {
        music.current.timers?.forEach(timer => clearInterval(timer));
        music.current.oscillators.forEach(osc => {
          try { osc.stop(); } catch {}
        });
      }
      audio.current?.close?.();
    };
  }, []);

  /* EVENT DATA */
  const orderedEvents = useMemo(() => [...events].reverse(), [events]);
  const current = orderedEvents[replayIndex] || null;
  const intent = current?.predicted_intent || current?.intent || "reconnaissance";

  const targetIndex =
    String(intent).includes("credential") ? 0 :
    String(intent).includes("database") ? 2 :
    String(intent).includes("file") ? 7 :
    String(intent).includes("recon") ? 1 : 3;

  const currentConfidence = normalizeConfidence(current?.confidence);

  const confidenceValues = events.map(e => normalizeConfidence(e.confidence)).filter(v => v !== null);
  const averageConfidence = confidenceValues.length
    ? confidenceValues.reduce((sum, v) => sum + v, 0) / confidenceValues.length
    : null;

  const averageLatency = comparison?.adaptive_strategy?.average_decision_latency_ms;

  const uniqueIntents = new Set(
    events.map(e => e.predicted_intent || e.intent).filter(Boolean)
  ).size;

  /* FORENSIC REPLAY */
  useEffect(() => {
    if (!playing || !orderedEvents.length) return;

    const id = setInterval(() => {
      setReplayIndex(i => {
        if (i >= orderedEvents.length - 1) {
          setPlaying(false);
          return i;
        }
        tone("click");
        return i + 1;
      });
    }, 2200);

    return () => clearInterval(id);
  }, [playing, orderedEvents.length, tone]);

  /* SIMULATION */
  const simulate = async () => {
    setLoading(true);
    setSimulationActive(true);
    setPlaying(false);
    tone("alert");

    try {
      const response = await fetch(`${API}/api/simulate`, { method: "POST" });
      if (!response.ok) throw new Error("Simulation request failed");
      await refresh();
      setReplayIndex(0);
      tone("success");
    } catch {
      setError("Simulation failed. Check that the backend is running.");
      tone("alert");
    } finally {
      setLoading(false);
    }
  };

  const resetReplay = () => {
    setPlaying(false);
    setReplayIndex(0);
    setSimulationActive(false);
    tone();
  };

  const previous = () => {
    setPlaying(false);
    setReplayIndex(i => Math.max(0, i - 1));
    tone();
  };

  const next = () => {
    setPlaying(false);
    setReplayIndex(i => Math.min(orderedEvents.length - 1, i + 1));
    tone();
  };

  /* REPORT GENERATION */
  const generateReport = async () => {
    try {
      const response = await fetch(`${API}/api/report`);
      if (!response.ok) throw new Error();
      setReport(await response.json());
      tone("success");
    } catch {
      setError("Could not generate report. Check the backend.");
    }
  };

  const downloadReport = () => {
    if (!report) return;

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.report_id || "decoy-mind-report"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <style>{`
        .app-shell {
          background:radial-gradient(ellipse at 50% -15%,rgba(18,94,145,.18),transparent 50%),#030914;
        }
        .content {max-width:1500px}
        .topbar {backdrop-filter:blur(18px);background:rgba(3,10,22,.92);border-bottom:1px solid rgba(50,180,220,.18)}
        .brand-icon {box-shadow:0 0 22px rgba(36,223,255,.18)}
        .hero {padding-top:38px;padding-bottom:34px}
        .hero h1 {letter-spacing:.035em;text-shadow:0 0 35px rgba(36,223,255,.12)}
        .world-section {
          border:1px solid rgba(36,223,255,.2);border-radius:16px;overflow:hidden;
          background:linear-gradient(145deg,rgba(10,28,48,.96),rgba(3,11,23,.98));
          box-shadow:0 18px 65px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.035);
        }
        .world-canvas {
          position:relative;height:clamp(470px,48vw,620px);
          background:radial-gradient(ellipse at center,#08223a 0%,#020711 72%);
        }
        .world-canvas canvas {display:block}
        .world-corner {
          position:absolute;z-index:3;color:#6f9eb8;font-size:9px;
          letter-spacing:.15em;font-weight:700;padding:8px 10px;
          background:rgba(3,13,26,.68);border:1px solid rgba(36,223,255,.15);
          border-radius:5px;pointer-events:none;
        }
        .world-tl {top:14px;left:14px}
        .world-tr {top:14px;right:14px}
        .world-bl {bottom:14px;left:14px}
        .world-br {bottom:14px;right:14px}
        .world-label {
          min-width:125px;text-align:center;padding:7px 8px;
          color:#dffaff;background:rgba(3,13,26,.91);
          border:1px solid rgba(36,223,255,.42);border-radius:5px;
          box-shadow:0 0 18px rgba(36,223,255,.12);
          white-space:nowrap;font-family:Arial,sans-serif;
        }
        .world-label b {display:block;font-size:9px;letter-spacing:.08em}
        .world-label small {display:block;font-size:7px;color:#76a7bd;margin-top:4px;letter-spacing:.06em}
        .world-label-active {border-color:#ff347b;box-shadow:0 0 20px rgba(255,52,123,.35)}
        .world-title {
          min-width:270px;text-align:center;color:#8bc8df;
          font-family:Arial,sans-serif;letter-spacing:.17em;text-shadow:0 0 14px #24dfff;
        }
        .world-title span {display:block;font-size:9px}
        .world-title b {display:block;color:#e5faff;font-size:14px;margin-top:7px}
        .server-legend {
          display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;
          padding:12px 16px;background:rgba(2,11,23,.88);
          border-top:1px solid rgba(36,223,255,.13);
        }
        .server-legend-item {
          display:flex;align-items:center;gap:7px;min-width:0;padding:9px;
          border:1px solid rgba(36,223,255,.12);border-radius:6px;
          background:rgba(12,33,52,.58);font-size:8px;color:#a8c7d8;
        }
        .server-legend-item i {width:7px;height:7px;border-radius:50%;flex:none;box-shadow:0 0 9px currentColor}
        .server-legend-item span {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}
        .server-legend-item b {font-size:7px;color:#53e6bd;letter-spacing:.04em}
        .analytics-grid {display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:14px;align-items:stretch}
        .analytics-card {
          min-width:0;padding:19px;border:1px solid rgba(65,170,205,.18);
          border-radius:12px;background:linear-gradient(145deg,rgba(12,32,52,.86),rgba(5,16,30,.95));
        }
        .analytics-heading {display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:15px}
        .analytics-heading small {display:block;font-size:9px;letter-spacing:.14em;color:#6e9db6;margin-bottom:6px}
        .analytics-heading b {font-size:14px;color:#e4f6ff}
        .analytics-heading svg {color:#24dfff;width:19px;height:19px;flex:none}
        .chart-big-value {color:#e9fbff;font-size:29px;font-weight:750;letter-spacing:-.04em;margin:0 0 4px}
        .chart-footnote {font-size:9px;color:#668ba3;margin-top:12px;line-height:1.5}
        .chart-empty {
          min-height:100px;display:flex;align-items:center;justify-content:center;
          text-align:center;color:#6e8da2;font-size:11px;padding:12px;
          border:1px dashed rgba(80,150,180,.2);border-radius:8px;
        }
        .intent-chart {display:flex;flex-direction:column;gap:15px;padding-top:6px}
        .intent-bar-label {display:flex;justify-content:space-between;gap:8px;color:#9bb9ca;font-size:9px;margin-bottom:7px}
        .intent-bar-label b {color:#e7faff;font-size:10px}
        .intent-bar-track {height:6px;background:#142b3e;border-radius:20px;overflow:hidden}
        .intent-bar-fill {height:100%;border-radius:20px;transition:width .5s ease}
        .metric-card {display:flex;flex-direction:column}
        .metric-line {
          display:flex;justify-content:space-between;align-items:center;gap:10px;
          padding:12px 0;border-bottom:1px solid rgba(100,160,190,.12);
          font-size:10px;color:#8eafc2;
        }
        .metric-line b {color:#e5faff;font-size:12px;text-align:right}
        .confidence-gauge {display:flex;justify-content:center;padding:4px 0 8px}
        .section-card {
          border:1px solid rgba(65,170,205,.17);border-radius:13px;
          background:linear-gradient(145deg,rgba(10,28,47,.88),rgba(4,14,27,.95));
          box-shadow:inset 0 1px rgba(255,255,255,.025);
        }
        .stat-card {border:1px solid rgba(65,170,205,.16);background:linear-gradient(145deg,rgba(12,32,52,.85),rgba(5,16,30,.95))}
        .event-current {border:1px solid rgba(36,223,255,.17);border-radius:9px;background:rgba(4,17,31,.72);padding:16px}
        .event-details {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .event-details>div {min-width:0}
        .event-details b {overflow-wrap:anywhere}
        .replay-controls {display:flex;flex-wrap:wrap;gap:9px}
        .replay-controls button,.report-actions button {transition:all .2s ease}
        .replay-controls button:hover,.report-actions button:hover {transform:translateY(-1px);filter:brightness(1.15)}
        .table-wrap {overflow-x:auto;border-radius:8px}
        table {min-width:780px}
        thead th {white-space:nowrap}
        tbody td {vertical-align:middle}
        .report-card {border-color:rgba(36,223,255,.23)}
        .report-ready {
          display:flex;align-items:center;gap:9px;margin-top:15px;padding:12px;
          border:1px solid rgba(72,233,163,.25);border-radius:7px;
          color:#75eabb;background:rgba(72,233,163,.06);font-size:11px;
        }
        .report-ready svg {width:17px;height:17px;flex:none}
        .research-note {
          border-left:2px solid #24dfff;padding:9px 12px;
          background:rgba(36,223,255,.035);color:#83a9bf;line-height:1.6;font-size:10px;
        }
        .strategy-grid {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
        .strategy-box {border:1px solid rgba(65,170,205,.18);border-radius:9px;background:rgba(8,25,42,.72);padding:17px}
        .strategy-box b {text-shadow:0 0 16px rgba(36,223,255,.14)}
        .strategy-box.adaptive {border-color:rgba(72,233,163,.35)}
        .analysis-lab {margin-top:24px;padding:19px;overflow:hidden}
        .analysis-toolbar {display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin:16px 0}
        .analysis-tags {display:flex;gap:8px;flex-wrap:wrap}
        .analysis-tags span {
          padding:8px 11px;border-radius:5px;background:rgba(36,223,255,.07);
          border:1px solid rgba(36,223,255,.18);color:#9beaff;font-size:9px;font-weight:700;
        }
        .analysis-reset {
          display:flex;align-items:center;gap:7px;padding:9px 13px;border-radius:5px;
          border:1px solid rgba(36,223,255,.3);background:rgba(36,223,255,.07);
          color:#a9edff;cursor:pointer;font-size:9px;font-weight:800;
        }
        .analysis-reset:hover {background:rgba(36,223,255,.15)}
        .analysis-canvas {
          height:370px;max-height:390px;position:relative;overflow:hidden;
          border-radius:9px;border:1px solid rgba(36,223,255,.17);
          background:radial-gradient(ellipse at center,#102b47 0%,#061324 55%,#020711 100%);
        }
        .analysis-canvas canvas {display:block}
        .analysis-overlay-top,.analysis-overlay-bottom {
          position:absolute;z-index:2;pointer-events:none;color:#7daec5;
          font-size:8px;letter-spacing:.12em;background:rgba(3,13,26,.65);
          padding:7px 9px;border-radius:4px;
        }
        .analysis-overlay-top {top:10px;left:10px}
        .analysis-overlay-bottom {bottom:10px;right:10px;text-align:right}
        .analysis-core-label {color:#b8f5ff;font-size:9px;font-weight:800;letter-spacing:.13em;white-space:nowrap;text-shadow:0 0 12px #24dfff}
        .analysis-category-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-top:13px}
        .analysis-category {
          text-align:left;min-width:0;padding:12px;border-radius:7px;cursor:pointer;
          background:rgba(12,32,52,.65);border:1px solid rgba(65,170,205,.17);
          color:#dceefa;transition:background .2s,border-color .2s;
        }
        .analysis-category:hover,.analysis-category.selected {
          background:rgba(36,223,255,.08);border-color:var(--intent-color);
        }
        .analysis-category span {
          display:block;color:var(--intent-color);font-size:8px;font-weight:800;
          letter-spacing:.05em;line-height:1.4;min-height:23px;
        }
        .analysis-category b {display:block;font-size:22px;margin-top:5px;color:#f0fbff}
        .analysis-category small {display:block;font-size:8px;color:#7e9eb2;margin-top:4px}
        .confidence-lab {
          margin-top:15px;padding:16px;border:1px solid rgba(65,170,205,.16);
          border-radius:9px;background:rgba(5,18,32,.6);
        }
        .confidence-bars {display:flex;align-items:flex-end;gap:12px;height:135px;padding:8px 4px 0}
        .confidence-bar-item {
          flex:1;min-width:0;height:100%;display:flex;flex-direction:column;
          justify-content:flex-end;align-items:center;gap:5px;
        }
        .confidence-bar-track {
          height:95px;width:min(100%,45px);display:flex;align-items:flex-end;
          border-radius:5px 5px 0 0;background:#102a40;overflow:hidden;
          border:1px solid rgba(36,223,255,.12);
        }
        .confidence-bar-fill {
          width:100%;min-height:0;background:linear-gradient(0deg,#087cce,#24dfff,#a78bfa);
          box-shadow:0 0 16px rgba(36,223,255,.3);border-radius:4px 4px 0 0;
          transition:height .45s ease;
        }
        .confidence-bar-item b {font-size:9px;color:#dffaff}
        .confidence-bar-item small {font-size:7px;color:#7197ad;white-space:nowrap}
        .advanced-analytics {display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
        .visual-panel {
          min-width:0;padding:19px;border:1px solid rgba(65,170,205,.18);
          border-radius:12px;background:linear-gradient(145deg,rgba(12,32,52,.86),rgba(5,16,30,.95));
          overflow:hidden;
        }
        .donut-layout {display:flex;align-items:center;gap:15px;min-height:190px}
        .donut-visual {width:48%;max-width:210px;flex:none;filter:drop-shadow(0 0 13px rgba(36,223,255,.08))}
        .donut-visual svg {width:100%;display:block;overflow:visible}
        .donut-legend {flex:1;min-width:0;display:flex;flex-direction:column;gap:13px}
        .donut-legend-item {display:flex;align-items:center;gap:8px;min-width:0}
        .donut-legend-item i {width:8px;height:8px;border-radius:50%;flex:none}
        .donut-legend-item span {font-size:8px;color:#9bb9ca;flex:1;line-height:1.4}
        .donut-legend-item b {font-size:11px;color:#effaff}
        .no-data-label {font-size:9px;color:#718da2}
        .activity-chart {height:190px;display:flex;align-items:flex-end;gap:9px;padding:12px 4px 0}
        .activity-column {height:100%;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px}
        .activity-column-value {font-size:8px;color:#bcefff;white-space:nowrap}
        .activity-column-track {height:125px;width:100%;max-width:31px;background:#102a40;border:1px solid rgba(36,223,255,.12);border-radius:5px 5px 2px 2px;display:flex;align-items:flex-end;overflow:hidden}
        .activity-column-fill {
          width:100%;min-height:2px;border-radius:4px 4px 0 0;
          background:linear-gradient(0deg,#087cce,#24dfff,#a78bfa);
          box-shadow:0 0 13px rgba(36,223,255,.35);
          animation:columnRise .8s ease both;
        }
        @keyframes columnRise {from{height:0;opacity:.2}to{opacity:1}}
        .activity-column small {font-size:8px;color:#7599ae}
        .music-active {color:#24dfff!important;filter:drop-shadow(0 0 7px #24dfff)}
        .analytics-divider {height:1px;background:linear-gradient(90deg,transparent,rgba(36,223,255,.25),transparent);margin:15px 0}
        @media(max-width:1000px) {
          .server-legend {grid-template-columns:repeat(3,minmax(0,1fr))}
          .analytics-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
          .analytics-card:last-child {grid-column:1/-1}
          .analysis-category-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
        }
        @media(max-width:700px) {
          .advanced-analytics {grid-template-columns:1fr}
          .donut-layout {min-height:160px}
        }
        @media(max-width:650px) {
          .server-legend {grid-template-columns:repeat(2,minmax(0,1fr))}
          .analytics-grid {grid-template-columns:1fr}
          .analytics-card:last-child {grid-column:auto}
          .event-details {grid-template-columns:repeat(2,minmax(0,1fr))}
          .strategy-grid {grid-template-columns:1fr}
          .world-canvas {height:420px}
          .world-corner {font-size:7px;padding:6px}
          .analysis-lab {padding:13px}
          .analysis-canvas {height:330px}
          .analysis-overlay-top,.analysis-overlay-bottom {font-size:7px}
          .donut-layout {gap:7px}
          .donut-legend {gap:9px}
          .donut-legend-item span {font-size:7px}
        }
      `}</style>

      {/* TOP NAVIGATION */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><Shield size={23} /></div>
          <div>
            <strong>DECOY<span>MIND</span></strong>
            <small>AI CYBER DECEPTION INTELLIGENCE</small>
          </div>
        </div>
        <div className="top-actions">
          <div className={`connection ${status?.status === "OPERATIONAL" ? "connected" : ""}`}>
            <i /> {status?.status || "CONNECTING"}
          </div>
          <button className={soundOn ? "audio-button active" : "audio-button"} onClick={() => setSoundOn(v => !v)} title="Sound effects">
            {soundOn ? <Volume2 /> : <VolumeX />}
          </button>
          <button className={musicOn ? "audio-button active music-active" : "audio-button"} onClick={toggleMusic} title={musicOn ? "Turn background music off" : "Turn background music on"}>
            <Music />
          </button>
        </div>
      </header>

      <main className="content">
        {/* HERO */}
        <section className="hero">
          <div className="hero-kicker">AUTONOMOUS CYBER DECEPTION PLATFORM</div>
          <h1>DETECT. DECEIVE. <span>INVESTIGATE.</span></h1>
          <p>AI-powered behavioural intelligence inside a controlled virtual enterprise cyber environment.</p>
          <div className="hero-tag"><i /> CONTROLLED INTRUSION SIMULATION</div>
        </section>

        {error && <div className="error-box"><AlertTriangle size={16} /> {error}</div>}

        {/* 3D NETWORK */}
        <section className="world-section">
          <div className="world-topline">
            <div><span className="live-dot" /> CYBER FORENSIC LABORATORY <b>// ZONE 01</b></div>
            <span>10 VIRTUAL INFRASTRUCTURE ASSETS / 3D NETWORK</span>
          </div>
          <div className="world-canvas">
            <CyberWorld active={simulationActive || playing} targetIndex={targetIndex} />
            <div className="world-corner world-tl">DECOY MIND // ENTERPRISE VIRTUAL GRID</div>
            <div className="world-corner world-tr">10 VIRTUAL ASSETS</div>
            <div className="world-corner world-bl">◎ INTERACTIVE NETWORK TOPOLOGY</div>
            <div className="world-corner world-br">INTENT / {formatIntent(intent)}</div>
          </div>
          <div className="server-legend">
            {serverNodes.map((node, i) => (
              <div className="server-legend-item" key={node.name}>
                <i style={{ background: node.color }} />
                <span>{node.name}</span>
                <b>{simulationActive && i === targetIndex ? "FOCUS" : "VIRTUAL"}</b>
              </div>
            ))}
          </div>
          <div className="simulation-bar">
            <div>
              <small>CONTROL CENTRE / 01</small>
              <h3>Intrusion Simulation</h3>
              <p>Launch a controlled simulated intrusion and observe the AI deception engine.</p>
            </div>
            <button className="simulate-button" onClick={simulate} disabled={loading}>
              <Play size={16} /> {loading ? "SIMULATION RUNNING..." : "SIMULATE INTRUSION"}
            </button>
          </div>
        </section>

        {/* THREAT MONITOR */}
        <section className="alert-strip">
          <AlertTriangle size={20} />
          <div>
            <small>SECURITY OPERATIONS / THREAT MONITOR</small>
            <b>{current ? "SIMULATED THREAT DETECTED" : "MONITORING VIRTUAL ENVIRONMENT"}</b>
            <span>Intent: {formatIntent(intent)} | Response: {current?.decoy || "Awaiting simulation"}</span>
          </div>
          <strong>{current ? "ALERT ACTIVE" : "STANDBY"}</strong>
        </section>

        {/* SYSTEM OVERVIEW */}
        <section className="stats-row">
          <Stat icon={<Shield />} label="NETWORK STATUS" value={status?.status || "—"} sub="Backend API" />
          <Stat icon={<Server />} label="VIRTUAL ASSETS" value="10" sub="Visual infrastructure nodes" />
          <Stat icon={<Zap />} label="UNIQUE DECOYS" value={status?.active_decoys ?? "0"} sub="Recorded decoy types" />
          <Stat icon={<Activity />} label="RECORDED EVENTS" value={status?.events ?? events.length} sub="Simulation history" />
        </section>

        {/* LIVE ANALYTICS */}
        <section className="analytics-section">
          <SectionTitle icon={<BarChart3 />} title="LIVE SECURITY ANALYTICS" subtitle="Metrics calculated from recorded backend simulation events." />
          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="analytics-heading">
                <div><small>BEHAVIOURAL ANALYSIS</small><b>Prediction confidence</b></div>
                <TrendingUp />
              </div>
              <div className="chart-big-value">{averageConfidence == null ? "—" : `${averageConfidence.toFixed(1)}%`}</div>
              <TrendChart events={events} />
              <div className="chart-footnote">Recent event confidence · recorded samples</div>
            </div>
            <div className="analytics-card">
              <div className="analytics-heading">
                <div><small>AI CLASSIFICATION</small><b>Intent distribution</b></div>
                <BrainCircuit />
              </div>
              <IntentChart events={events} />
              <div className="chart-footnote">Counts based on predicted intent records</div>
            </div>
            <div className="analytics-card metric-card">
              <div className="analytics-heading">
                <div><small>AI DECISION ENGINE</small><b>Decision performance</b></div>
                <Cpu />
              </div>
              <ConfidenceGauge value={averageConfidence} />
              <div className="metric-line"><span>Average decision latency</span><b>{averageLatency == null ? "—" : `${Number(averageLatency).toFixed(2)} ms`}</b></div>
              <div className="metric-line"><span>Recorded simulations</span><b>{comparison?.total_simulations ?? events.length}</b></div>
              <div className="metric-line"><span>Intent categories observed</span><b>{uniqueIntents}</b></div>
              <div className="chart-footnote">Calculated from available backend records</div>
            </div>
          </div>

          <div className="advanced-analytics">
            <div className="visual-panel">
              <div className="analytics-heading">
                <div><small>THREAT INTELLIGENCE / DISTRIBUTION</small><b>Intent composition</b></div>
                <Target />
              </div>
              <IntentDonut events={events} />
              <div className="chart-footnote">Proportions of recorded events grouped by predicted intent.</div>
            </div>
            <div className="visual-panel">
              <div className="analytics-heading">
                <div><small>BEHAVIOURAL SIGNALS / EVENT SERIES</small><b>Confidence activity profile</b></div>
                <Activity />
              </div>
              <ActivityChart events={events} />
              <div className="chart-footnote">Each column represents one recent recorded event's confidence value.</div>
            </div>
          </div>
        </section>

        {/* 3D ANALYSIS LAB */}
        <AnalysisLab events={events} />

        {/* FORENSIC REPLAY */}
        <section className="section-card">
          <SectionTitle icon={<Radio />} title="INTERACTIVE 3D FORENSIC REPLAY" subtitle="Reconstruct recorded simulated intrusion events through the 3D network environment." />
          <div className="event-current">
            <div className="event-current-top">
              <span>CURRENT INVESTIGATION EVENT</span>
              <b>{orderedEvents.length ? `${replayIndex + 1} / ${orderedEvents.length}` : "0 / 0"}</b>
            </div>
            <div className="event-progress">
              <div style={{ width: orderedEvents.length ? `${((replayIndex + 1) / orderedEvents.length) * 100}%` : "0%" }} />
            </div>
            <div className="event-details">
              <div><small>EVENT ID</small><b>{current?.id ?? "—"}</b></div>
              <div><small>SIMULATED ACTIVITY</small><b>{current?.activity || "Awaiting event"}</b></div>
              <div><small>DETECTED INTENT</small><b className="pink">{formatIntent(intent)}</b></div>
              <div><small>ACTIVATED DECOY</small><b className="green">{current?.decoy || "—"}</b></div>
              <div><small>CONFIDENCE</small><b>{currentConfidence == null ? "—" : `${Math.round(currentConfidence)}%`}</b></div>
              <div><small>EVENT STATUS</small><b>{current?.status || "STANDBY"}</b></div>
            </div>
          </div>
          <div className="replay-controls">
            <button onClick={previous} disabled={!orderedEvents.length || replayIndex === 0}><SkipBack /> PREVIOUS</button>
            {playing ? (
              <button className="control-main" onClick={() => { setPlaying(false); tone(); }}><Pause /> PAUSE REPLAY</button>
            ) : (
              <button className="control-main" onClick={() => {
                if (orderedEvents.length) {
                  if (replayIndex >= orderedEvents.length - 1) setReplayIndex(0);
                  setPlaying(true);
                  setSimulationActive(true);
                  tone("success");
                }
              }} disabled={!orderedEvents.length}><Play /> PLAY REPLAY</button>
            )}
            <button onClick={next} disabled={!orderedEvents.length || replayIndex >= orderedEvents.length - 1}><SkipForward /> NEXT</button>
            <button onClick={resetReplay}><RefreshCw /> RESET</button>
          </div>
          <p className="replay-hint">Replay interval: 2.2 seconds per event · Events are arranged by recorded timestamps.</p>
        </section>

        {/* MACHINE LEARNING */}
        <section className="section-card">
          <SectionTitle icon={<BrainCircuit />} title="MACHINE LEARNING INTELLIGENCE CENTRE" subtitle="Random Forest classifier and behavioural intent analysis." />
          <div className="intelligence-grid">
            <Info label="MODEL" value={status?.model || "Random Forest Classifier"} />
            <Info label="MODEL STATUS" value={status?.model_status || "—"} />
            <Info label="TRAINING SAMPLES" value={status?.training_samples ?? "—"} />
            <Info label="SYNTHETIC TEST ACCURACY" value={status?.synthetic_test_accuracy != null ? `${status.synthetic_test_accuracy}%` : "—"} />
          </div>
          <p className="research-note">The classifier uses synthetic simulation data. Synthetic test accuracy is not a real-world cyberattack detection benchmark.</p>
        </section>

        {/* STRATEGY EVALUATION */}
        <section className="section-card">
          <SectionTitle icon={<Target />} title="STRATEGY EVALUATION" subtitle="Fixed decoy baseline compared with adaptive decoy selection." />
          <div className="strategy-grid">
            <div className="strategy-box">
              <small>STATIC STRATEGY</small>
              <b>{comparison?.static_strategy?.relevance_percentage ?? "—"}{comparison ? "%" : ""}</b>
              <span>Fixed decoy relevance</span>
            </div>
            <div className="strategy-box adaptive">
              <small>ADAPTIVE AI STRATEGY</small>
              <b>{comparison?.adaptive_strategy?.relevance_percentage ?? "—"}{comparison ? "%" : ""}</b>
              <span>Intent-relevant decoy selection</span>
            </div>
            <div className="strategy-box">
              <small>DECISION LATENCY</small>
              <b>{averageLatency != null ? `${Number(averageLatency).toFixed(1)} ms` : "—"}</b>
              <span>Adaptive strategy</span>
            </div>
          </div>
          <p className="research-note">{comparison?.evaluation_note || "Comparison values are controlled simulation metrics, not real-world security performance."}</p>
        </section>

        {/* EVENT LOG */}
        <section className="section-card">
          <SectionTitle icon={<Database />} title="SECURITY EVENT LOG" subtitle="Recorded simulated activity and deception responses." />
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>TIME</th><th>ACTIVITY</th><th>INTENT</th><th>CONFIDENCE</th><th>DECOY</th><th>STATUS</th></tr>
              </thead>
              <tbody>
                {events.length ? events.slice(0, 10).map((e, i) => {
                  const c = normalizeConfidence(e.confidence);
                  return (
                    <tr key={e.id || i}>
                      <td>{e.timestamp ? new Date(e.timestamp).toLocaleTimeString() : "—"}</td>
                      <td>{e.activity || "—"}</td>
                      <td>{formatIntent(e.predicted_intent || e.intent || "—")}</td>
                      <td>{c == null ? "—" : `${Math.round(c)}%`}</td>
                      <td>{e.decoy || "—"}</td>
                      <td><span className="event-status">{e.status || "RECORDED"}</span></td>
                    </tr>
                  );
                }) : (
                  <tr><td colSpan="6" className="empty">No events recorded. Run a simulation to begin.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* FORENSIC REPORT */}
        <section className="section-card report-card">
          <SectionTitle icon={<FileText />} title="DIGITAL FORENSIC INVESTIGATION REPORT" subtitle="Generate a report from recorded backend events." />
          <div className="report-actions">
            <button className="simulate-button" onClick={generateReport}><FileText /> GENERATE REPORT</button>
            <button className="report-download" disabled={!report} onClick={downloadReport}><Download /> DOWNLOAD JSON</button>
          </div>
          {report && (
            <div className="report-ready">
              <CheckCircle2 />
              Report generated: {report.report_id || "Investigation report"}
              · Events: {report.total_events ?? "—"}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <b>DECOY<span>MIND</span></b>
          <p>AI CYBER DECEPTION INTELLIGENCE PLATFORM</p>
          <small>ACADEMIC RESEARCH · CONTROLLED SIMULATION ENVIRONMENT</small>
        </footer>
      </main>
    </div>
  );
}

export default App;

  