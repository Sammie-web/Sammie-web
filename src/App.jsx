import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// ── DESIGN TOKENS ─────────────────────────────────────────────
const DARK = {
  bg: "#0A0A0F",
  card: "#13131F",
  card2: "#0D0D18",
  border: "#222233",
  border2: "#1A1A2E",
  text: "#F0F0F8",
  muted: "#888899",
  blue: "#3D7EFF",
  orange: "#FF6B2B",
  pink: "#FF2D78",
  lime: "#B8FF2E",
  purple: "#A855F7",
};
const LIGHT = {
  bg: "#F8FAFF",
  card: "#FFFFFF",
  card2: "#F4F7FF",
  border: "#D1D9E6",
  border2: "#B9C3DA",
  text: "#111827",
  muted: "#4B5563",
  orange: "#F97316",
  pink: "#DB2777",
  lime: "#4D7C0F",
  purple: "#7C3AED",
};

// ── PROJECTS DATA ──────────────────────────────────────────────
const PROJECTS = [
  { name: "Amour", desc: "AI-powered couples platform with partner linking, push notifications, and a lock-gate system. Built with HTML/CSS/JS and PHP, powered by OpenAI GPT-4o.", tags: ["OpenAI", "PHP", "Full-Stack"], colorKey: "pink", emoji: "💞", shape: "heart" },
  { name: "FocusLearn", desc: "E-learning platform optimized for retention via minimalist UI and reduced cognitive load. MERN stack thesis project.", tags: ["MERN", "UX Research", "MongoDB"], colorKey: "blue", emoji: "🎓", shape: "torus" },
  { name: "Staffroom", desc: "Nigerian teaching job platform connecting teachers with schools. Features full teacher dashboards with Framer Motion animations.", tags: ["React", "Framer Motion", "Node.js"], colorKey: "lime", emoji: "🏫", shape: "box" },
  { name: "AcademIQ", desc: "AI academic performance companion helping students track progress and get personalized study recommendations.", tags: ["AI", "React", "Express"], colorKey: "orange", emoji: "🧠", shape: "octa" },
  { name: "Fraud Detection Dashboard", desc: "Real-time fraud detection system with visual analytics, alert management, and AI-driven risk scoring.", tags: ["AI", "Data Viz", "MERN"], colorKey: "purple", emoji: "🛡️", shape: "sphere" },
];

const SKILLS = [
  { name: "React.js", colorKey: "blue" }, { name: "Node.js", colorKey: "lime" },
  { name: "MongoDB", colorKey: "orange" }, { name: "Express.js", colorKey: "pink" },
  { name: "Three.js", colorKey: "blue" }, { name: "Figma", colorKey: "pink" },
  { name: "Laravel", colorKey: "orange" }, { name: "Tailwind", colorKey: "lime" },
  { name: "OpenAI API", colorKey: "purple" }, { name: "Framer Motion", colorKey: "pink" },
  { name: "Adobe Suite", colorKey: "orange" }, { name: "TypeScript", colorKey: "blue" },
];

// ── MINI 3D SCENE PER PROJECT CARD ────────────────────────────
function MiniShape({ shape, color }) {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.6;
    mesh.current.rotation.y += delta * 0.9;
  });
  const mat = <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.1} metalness={0.8} />;
  return (
    <Float speed={2} floatIntensity={1}>
      <mesh ref={mesh}>
        {shape === "sphere"  && <sphereGeometry args={[0.7, 32, 32]} />}
        {shape === "torus"   && <torusGeometry args={[0.55, 0.22, 16, 48]} />}
        {shape === "octa"    && <octahedronGeometry args={[0.75]} />}
        {shape === "box"     && <boxGeometry args={[1, 1, 1]} />}
        {shape === "heart"   && <torusKnotGeometry args={[0.45, 0.18, 80, 16, 2, 3]} />}
        {mat}
      </mesh>
    </Float>
  );
}

function MiniCanvas({ shape, color }) {
  return (
    <div style={{ width: "100%", height: 110, borderRadius: "10px 10px 0 0", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }} gl={{ alpha: true }} style={{ background: "transparent" }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} color={color} intensity={4} />
        <pointLight position={[-3, -3, 3]} color="#ffffff" intensity={1} />
        <Suspense fallback={null}>
          <MiniShape shape={shape} color={color} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// ── HERO 3D SCENE ─────────────────────────────────────────────
function FloatingShape({ position, color, shape = "sphere", speed = 1, scale = 1 }) {
  const mesh = useRef();
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.3 * speed;
    mesh.current.rotation.y += delta * 0.5 * speed;
  });
  const mat = <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} roughness={0.1} metalness={0.8} />;
  return (
    <Float speed={speed * 1.5} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={mesh} position={position} scale={scale}>
        {shape === "sphere" && <sphereGeometry args={[1, 32, 32]} />}
        {shape === "torus"  && <torusGeometry args={[1, 0.35, 16, 64]} />}
        {shape === "octa"   && <octahedronGeometry args={[1]} />}
        {shape === "box"    && <boxGeometry args={[1.4, 1.4, 1.4]} />}
        {mat}
      </mesh>
    </Float>
  );
}

function ParticleField({ C }) {
  const points = useRef();
  const count = 800;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new THREE.Color(C.blue), new THREE.Color(C.orange), new THREE.Color(C.pink), new THREE.Color(C.lime)];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.03;
      points.current.rotation.x += delta * 0.01;
    }
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.7} />
    </points>
  );
}

function HeroScene({ C }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} color={C.blue} intensity={3} />
      <pointLight position={[-5, -3, -5]} color={C.pink} intensity={2} />
      <pointLight position={[0, 5, -5]} color={C.orange} intensity={2} />
      <ParticleField C={C} />
      <FloatingShape position={[-4.5, 1.5, -3]} color={C.blue} shape="sphere" speed={0.8} scale={0.9} />
      <FloatingShape position={[4.5, -1, -4]} color={C.orange} shape="torus" speed={1.1} scale={0.8} />
      <FloatingShape position={[-3, -2, -5]} color={C.pink} shape="octa" speed={0.7} scale={1.1} />
      <FloatingShape position={[3.5, 2.5, -6]} color={C.lime} shape="box" speed={0.9} scale={0.7} />
      <FloatingShape position={[0, -3, -7]} color={C.purple} shape="sphere" speed={1.3} scale={0.6} />
    </>
  );
}

// ── TYPEWRITER ─────────────────────────────────────────────────
function Typewriter({ texts, speed = 80, accentColor }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting && displayed.length < current.length) timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed);
    else if (!deleting && displayed.length === current.length) timeout = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && displayed.length > 0) timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed / 2);
    else if (deleting && displayed.length === 0) { setDeleting(false); setIdx((i) => (i + 1) % texts.length); }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, texts, speed]);
  return <span>{displayed}<span style={{ color: accentColor, animation: "blink 1s step-end infinite" }}>|</span></span>;
}

// ── PROJECT CARD ───────────────────────────────────────────────
function ProjectCard({ project, C }) {
  const [hovered, setHovered] = useState(false);
  const color = C[project.colorKey];
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `linear-gradient(180deg, ${color}10 0%, ${C.card} 100%)` : C.card,
        border: `1.5px solid ${hovered ? color : C.border}`,
        borderRadius: 16,
        overflow: "hidden",
        cursor: "default",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-6px) scale(1.02)" : "none",
        boxShadow: hovered ? `0 12px 40px ${color}30` : "none",
      }}
    >
      <MiniCanvas shape={project.shape} color={color} />
      <div style={{ padding: "20px 22px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 22 }}>{project.emoji}</span>
          <h3 style={{ color, fontSize: 18, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif" }}>{project.name}</h3>
        </div>
        <p style={{ color: C.muted, fontSize: 13.5, lineHeight: 1.65, marginBottom: 14 }}>{project.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.tags.map((t) => (
            <span key={t} style={{ background: `${color}20`, color, border: `1px solid ${color}40`, borderRadius: 20, padding: "3px 11px", fontSize: 12, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SKILL PILL ─────────────────────────────────────────────────
function SkillPill({ name, colorKey, C }) {
  const [hov, setHov] = useState(false);
  const color = C[colorKey];
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ padding: "10px 20px", borderRadius: 999, border: `1.5px solid ${hov ? color : C.border}`, background: hov ? `${color}18` : "transparent", color: hov ? color : C.muted, fontSize: 14, fontWeight: 600, cursor: "default", transition: "all 0.25s ease", boxShadow: hov ? `0 0 16px ${color}40` : "none", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {name}
    </div>
  );
}

// ── CONTACT LINK ───────────────────────────────────────────────
function ContactLink({ icon, label, href, color, C }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 24px", borderRadius: 14, border: `1.5px solid ${hov ? color : C.border}`, background: hov ? `${color}12` : C.card, color: hov ? color : C.text, textDecoration: "none", transition: "all 0.25s ease", transform: hov ? "translateX(6px)" : "none", boxShadow: hov ? `0 4px 20px ${color}25` : "none", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15 }}
    >
      <span style={{ fontSize: 22 }}>{icon}</span>
      {label}
      <span style={{ marginLeft: "auto", opacity: hov ? 1 : 0.3 }}>→</span>
    </a>
  );
}

// ── NAV ────────────────────────────────────────────────────────
function Nav({ active, C, darkMode, isMobile, toggleDark }) {
  const links = ["Home", "About", "Projects", "Skills", "Contact"];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const handleToggle = () => {
    toggleDark();
    setOpen(false);
  };
  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", flexWrap: isMobile ? "wrap" : "nowrap", justifyContent: "space-between", alignItems: "center", gap: isMobile ? 8 : 0, padding: isMobile ? "12px 16px" : "14px 40px", background: scrolled ? (darkMode ? "rgba(10,10,15,0.92)" : "rgba(244,244,251,0.92)") : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? `1px solid ${C.border2}` : "none", transition: "all 0.3s ease", position: "relative" }}>
      <div onClick={() => scroll("home")} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 20, background: `linear-gradient(90deg, ${C.blue}, ${C.pink})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", cursor: "pointer" }}>SW</div>
      {isMobile ? (
        <>
          <button
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            style={{ width: 40, height: 40, borderRadius: 12, border: `1px solid ${C.border}`, background: C.card, color: C.text, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 20, fontWeight: 700 }}
          >
            {open ? "✕" : "☰"}
          </button>
          {open && (
            <div style={{ position: "absolute", top: "100%", right: 0, left: 0, background: darkMode ? "rgba(10,10,15,0.96)" : "rgba(255,255,255,0.96)", backdropFilter: "blur(14px)", borderBottom: `1px solid ${C.border2}`, padding: "16px", display: "flex", flexDirection: "column", gap: 10, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", zIndex: 200, pointerEvents: "auto" }}>
              {links.map((l) => (
                <button
                  key={l}
                  onClick={() => scroll(l === "Home" ? "home" : l.toLowerCase())}
                  style={{ width: "100%", textAlign: "left", background: "none", border: "none", color: active === (l === "Home" ? "home" : l.toLowerCase()) ? C.orange : C.text, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, padding: "12px 14px", borderRadius: 12, cursor: "pointer" }}
                >
                  {l}
                </button>
              ))}
              <button
                onClick={handleToggle}
                style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: C.card, border: `1px solid ${C.border}`, color: C.text, borderRadius: 12, padding: "12px 14px", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, cursor: "pointer" }}
              >
                {darkMode ? "Switch to Light" : "Switch to Dark"}
                <span style={{ width: 28, height: 16, borderRadius: 999, background: C.border, position: "relative" }}>
                  <span style={{ position: "absolute", top: 2, left: darkMode ? 12 : 2, width: 12, height: 12, borderRadius: "50%", background: "#fff", transition: "left 0.2s ease" }} />
                </span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "nowrap", justifyContent: "flex-end" }}>
          {links.map((l) => (
            <button key={l} onClick={() => scroll(l === "Home" ? "home" : l.toLowerCase())} style={{ background: "none", border: "none", color: active === (l === "Home" ? "home" : l.toLowerCase()) ? C.orange : C.muted, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, cursor: "pointer", padding: "6px 12px", borderRadius: 8, transition: "color 0.2s" }}>{l}</button>
          ))}
          <button
            onClick={toggleDark}
            title={darkMode ? "Switch to Light" : "Switch to Dark"}
            style={{ marginLeft: 8, width: 42, height: 24, borderRadius: 999, border: `1.5px solid ${C.border}`, background: darkMode ? C.blue : C.border, cursor: "pointer", position: "relative", transition: "all 0.3s ease", flexShrink: 0 }}
          >
            <div style={{ position: "absolute", top: 2, left: darkMode ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left 0.3s ease", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9 }}>
              {darkMode ? "🌙" : "☀️"}
            </div>
          </button>
        </div>
      )}
    </nav>
  );
}

// ── SECTION HEADER ─────────────────────────────────────────────
function SectionHeader({ label, title, accent, C }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <div style={{ display: "inline-block", background: `${accent}18`, border: `1px solid ${accent}40`, color: accent, borderRadius: 999, padding: "5px 18px", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16, fontFamily: "'Space Grotesk', sans-serif" }}>{label}</div>
      <h2 style={{ color: C.text, fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", margin: 0 }}>{title}</h2>
    </div>
  );
}

// ── MAIN APP ───────────────────────────────────────────────────
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [darkMode, setDarkMode] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const C = darkMode ? DARK : LIGHT;

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `
      @keyframes blink { 50% { opacity: 0; } }
      @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      button.hero-button { transition: transform 0.25s ease, filter 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease, border-color 0.25s ease; }
      button.hero-button:hover { transform: translateY(-3px); filter: brightness(1.08); }
      button.hero-button:active { transform: translateY(-1px); }
      button.download-button:hover { background: rgba(255, 107, 43, 0.18); border-color: rgba(255, 107, 43, 0.55); }
      button.contact-button:hover { background: rgba(255, 255, 255, 0.12); border-color: rgba(255, 255, 255, 0.35); }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-thumb { background: #3D7EFF; border-radius: 4px; }
    `;
    document.head.appendChild(style);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.4 });
    ["home", "about", "projects", "skills", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.background = C.bg;
    document.documentElement.style.color = C.text;
    document.body.style.background = C.bg;
    document.body.style.color = C.text;
  }, [C.bg, C.text]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handleResize = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handleResize);
    return () => mq.removeEventListener("change", handleResize);
  }, []);

  const sectionStyle = { minHeight: "100vh", padding: isMobile ? "60px 16px 48px" : "80px 20px 60px", width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center" };
  const heroWrapperStyle = { position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: isMobile ? "0 14px" : "0 18px", maxWidth: isMobile ? "100%" : 980, margin: "0 auto", pointerEvents: "auto" };
  const heroCanvasStyle = { position: "absolute", inset: 0, width: "100%", height: "100%", background: C.bg, transition: "background 0.4s", zIndex: 0, pointerEvents: "none" };

  const escapePdfText = (value) => value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const createPdfBlob = (lines) => {
    const encoder = new TextEncoder();
    const lineHeight = 18;
    const commands = ["BT", "/F1 12 Tf", "50 760 Td"];

    lines.forEach((line, index) => {
      commands.push(`(${escapePdfText(line)}) Tj`);
      if (index < lines.length - 1) {
        commands.push(`0 -${lineHeight} Td`);
      }
    });

    commands.push("ET");
    const stream = commands.join("\n");
    const streamBytes = encoder.encode(stream);

    const objects = [
      "%PDF-1.1\n",
      "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
      "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
      `4 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
      "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    ];

    const offsets = [];
    let position = 0;
    for (const part of objects) {
      offsets.push(position);
      position += encoder.encode(part).length;
    }

    const xrefStart = position;
    const xrefLines = [
      "xref",
      "0 6",
      "0000000000 65535 f",
      ...offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n`),
      "trailer",
      "<< /Size 6 /Root 1 0 R >>",
      "startxref",
      String(xrefStart),
      "%%EOF",
    ].join("\n") + "\n";

    const pdfString = objects.join("") + xrefLines;
    return new Blob([pdfString], { type: "application/pdf" });
  };

  const downloadCV = () => {
    const lines = [
      "SAMUEL AMAYANEVBO (SAMMIE WEB)",
      "Full-Stack Web Developer & Graphic Designer",
      "Benin City, Nigeria",
      "",
      "CONTACT",
      "Email: amayanevbosamuel@gmail.com",
      "Phone: 08139927583",
      "Upwork: https://www.upwork.com/freelancers/~01175224c0f5ad2f40",
      "GitHub: https://github.com/Sammie-web/Sammie-web",
      "LinkedIn: https://ng.linkedin.com/in/samuel-amayanevbo-3b235837a",
      "X/Twitter: https://x.com/sammie_web127",
      "",
      "SUMMARY",
      "Final-year Computer Science student at the University of Benin and a full-stack web developer with 2+ years of experience building AI-powered web applications, MERN stack platforms, and brand identities. Available for freelance engagements.",
      "",
      "SKILLS",
      "- Frontend: React.js, TypeScript, Tailwind CSS, Framer Motion, Three.js",
      "- Backend: Node.js, Express.js, Laravel/PHP",
      "- Database: MongoDB, MySQL",
      "- Design: Figma, Adobe Suite (Illustrator, Photoshop)",
      "- AI Tools: OpenAI API, Cursor, Bolt, v0, Lovable",
      "",
      "PROJECTS",
      "1. Amour — AI couples platform (OpenAI GPT-4o, PHP, HTML/CSS/JS)",
      "2. FocusLearn — E-learning platform, MERN stack (Thesis Project)",
      "3. Staffroom — Nigerian teacher job platform (React, Node.js, Framer Motion)",
      "4. AcademIQ — AI academic companion (React, Express, OpenAI)",
      "5. Fraud Detection Dashboard — Real-time AI fraud analytics (MERN)",
      "",
      "EDUCATION",
      "B.Sc. Computer Science",
      "University of Benin, Nigeria — Expected August 2026",
      "Thesis: \"Optimizing E-Learning Retention via Minimalist UI and Reduced Cognitive Load\"",
      "",
      "FREELANCE",
      "Available on Upwork | MERN Stack | AI Web Apps | React/UI | Graphic Design",
    ];

    const blob = createPdfBlob(lines);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Samuel_Amayanevbo_CV.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Space Grotesk', sans-serif", transition: "background 0.4s, color 0.4s" }}>
      <Nav active={activeSection} C={C} darkMode={darkMode} isMobile={isMobile} toggleDark={() => setDarkMode((d) => !d)} />

      {/* ── HERO ── */}
      <section id="home" style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        <div style={heroCanvasStyle}>
          <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} style={{ background: "transparent", pointerEvents: "none" }}>
            <Suspense fallback={null}><HeroScene C={C} /></Suspense>
          </Canvas>
        </div>
        <div style={heroWrapperStyle}>
          <div style={{ display: "inline-block", background: `${C.lime}18`, border: `1px solid ${C.lime}50`, color: C.lime, borderRadius: 999, padding: "6px 20px", fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 28, animation: "fadeUp 0.8s ease both" }}>✦ Available for projects</div>
          <h1 style={{ fontSize: "clamp(42px, 8vw, 80px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 12, animation: "fadeUp 0.9s ease 0.1s both" }}>
            <span style={{ backgroundImage: `linear-gradient(90deg, ${C.blue}, ${C.pink}, ${C.orange})`, backgroundRepeat: "no-repeat", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradientShift 4s ease infinite" }}>Sammie Web</span>
          </h1>
          <h2 style={{ fontSize: "clamp(18px, 3vw, 28px)", fontWeight: 500, color: C.muted, marginBottom: 32, animation: "fadeUp 1s ease 0.2s both", minHeight: "1.4em" }}>
            <Typewriter texts={["Full-Stack Web Developer", "Graphic Designer", "MERN Stack Engineer", "AI-Powered App Builder", "UI/UX Enthusiast"]} accentColor={C.orange} />
          </h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 1s ease 0.35s both" }}>
            <button className="hero-button" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} style={{ background: `linear-gradient(90deg, ${C.blue}, ${C.pink})`, color: "#fff", border: "none", borderRadius: 999, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif", boxShadow: `0 4px 24px ${C.blue}50` }}>View My Work</button>
            <button className="hero-button download-button" onClick={downloadCV} style={{ background: `${C.orange}18`, color: C.orange, border: `1.5px solid ${C.orange}60`, borderRadius: 999, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif", transition: "all 0.2s" }}>⬇ Download CV</button>
            <button className="hero-button contact-button" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "transparent", color: C.text, border: `1.5px solid ${C.border}`, borderRadius: 999, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif" }}>Get In Touch</button>
          </div>
          <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.4 }}>
            <span style={{ fontSize: 12, letterSpacing: "0.12em" }}>SCROLL</span>
            <div style={{ width: 1, height: 40, background: `linear-gradient(${C.blue}, transparent)` }} />
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about">
        <div style={sectionStyle}>
          <SectionHeader label="Who I Am" title="About Me" accent={C.pink} C={C} />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 48, alignItems: "center" }}>
            <div>
              <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>I'm <strong style={{ color: C.text }}>Samuel Amayanevbo</strong>, a final-year Computer Science student at the University of Benin, Nigeria — and a full-stack web developer with a sharp eye for design.</p>
              <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>I build digital products that are not just functional but visually striking — from AI-powered web apps to complex MERN platforms. I also do graphic design, crafting brand identities and UI systems that feel intentional.</p>
              <p style={{ color: C.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>Currently completing my thesis on e-learning retention and building <strong style={{ color: C.lime }}>FocusLearn</strong>, a minimalist learning platform backed by UX research.</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[{ label: "5+", sub: "Projects Shipped" }, { label: "2+", sub: "Years Experience" }, { label: "∞", sub: "Coffee Consumed" }].map((s) => (
                  <div key={s.label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "16px 24px", textAlign: "center", flex: 1, minWidth: 100 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, background: `linear-gradient(90deg, ${C.blue}, ${C.pink})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.label}</div>
                    <div style={{ color: C.muted, fontSize: 12, marginTop: 4 }}>{s.sub}</div>
                  </div>
                ))}
              </div>
              {/* CV Download in about section */}
              <button onClick={downloadCV} style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 10, background: `linear-gradient(90deg, ${C.blue}, ${C.purple})`, color: "#fff", border: "none", borderRadius: 999, padding: "13px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif", boxShadow: `0 4px 20px ${C.blue}40` }}>⬇ Download My CV</button>
            </div>
            <div style={{ background: C.card, borderRadius: 20, border: `1px solid ${C.border}`, padding: 32, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -30, right: -30, width: 150, height: 150, borderRadius: "50%", background: `radial-gradient(circle, ${C.pink}30, transparent)` }} />
              <div style={{ position: "relative" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>👨‍💻</div>
                <h3 style={{ color: C.text, fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Samuel Amayanevbo</h3>
                <p style={{ color: C.pink, fontSize: 14, fontWeight: 600, marginBottom: 20 }}>Full-Stack Developer & Graphic Designer</p>
                {[{ icon: "📍", text: "Benin City, Nigeria" }, { icon: "🎓", text: "Computer Science — UNIBEN" }, { icon: "💼", text: "Available for Freelance" }, { icon: "🚀", text: "MERN Stack Specialist" }].map((i) => (
                  <div key={i.text} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.border2}`, color: C.muted, fontSize: 14 }}>
                    <span>{i.icon}</span>{i.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ background: C.card2 }}>
        <div style={sectionStyle}>
          <SectionHeader label="What I've Built" title="Featured Projects" accent={C.orange} C={C} />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {PROJECTS.map((p) => <ProjectCard key={p.name} project={p} C={C} />)}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills">
        <div style={sectionStyle}>
          <SectionHeader label="My Toolkit" title="Skills & Technologies" accent={C.lime} C={C} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", maxWidth: 800, margin: "0 auto" }}>
            {SKILLS.map((s) => <SkillPill key={s.name} {...s} C={C} />)}
          </div>
          <div style={{ marginTop: 64, background: C.card, border: `1px solid ${C.border}`, borderRadius: 20, padding: "40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at center, ${C.blue}10 0%, transparent 70%)` }} />
            <div style={{ position: "relative" }}>
              <p style={{ color: C.muted, fontSize: 16, maxWidth: 560, margin: "0 auto 24px", lineHeight: 1.7 }}>I also work with <strong style={{ color: C.text }}>AI coding tools</strong> like Cursor, Bolt, v0, and Lovable — accelerating delivery without sacrificing quality.</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
                {["Cursor", "Bolt", "v0", "Lovable"].map((t) => (
                  <span key={t} style={{ background: `${C.blue}15`, color: C.blue, border: `1px solid ${C.blue}30`, borderRadius: 999, padding: "6px 18px", fontSize: 13, fontWeight: 600 }}>✦ {t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: C.card2 }}>
        <div style={{ ...sectionStyle, alignItems: "center", textAlign: "center" }}>
          <SectionHeader label="Let's Talk" title="Get In Touch" accent={C.pink} C={C} />
          <p style={{ color: C.muted, fontSize: 16, maxWidth: 500, lineHeight: 1.75, marginBottom: 48 }}>Got a project in mind? Need a website, web app, or a fresh brand identity? I'm open to freelance work and collaborations — let's build something great together.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, width: "100%", maxWidth: 700, textAlign: "left" }}>
            <ContactLink icon="📧" label="amayanevbosamuel@gmail.com" href="mailto:amayanevbosamuel@gmail.com" color={C.blue} C={C} />
            <ContactLink icon="📱" label="08139927583" href="tel:+2348139927583" color={C.lime} C={C} />
            <ContactLink icon="💼" label="Upwork" href="https://www.upwork.com/freelancers/~01175224c0f5ad2f40" color={C.orange} C={C} />
            <ContactLink icon="🐦" label="Twitter / X" href="https://x.com/sammie_web127" color={C.pink} C={C} />
            <ContactLink icon="💻" label="GitHub" href="https://github.com/Sammie-web/Sammie-web" color={C.blue} C={C} />
            <ContactLink icon="🔗" label="LinkedIn" href="https://ng.linkedin.com/in/samuel-amayanevbo-3b235837a" color={C.purple} C={C} />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ textAlign: "center", padding: "32px 24px", borderTop: `1px solid ${C.border2}`, color: C.muted, fontSize: 13 }}>
        <span style={{ background: `linear-gradient(90deg, ${C.blue}, ${C.pink})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 700 }}>Sammie Web</span> · Built with React & Three.js · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
