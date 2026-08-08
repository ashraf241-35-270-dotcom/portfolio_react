import React, { useState, useEffect } from "react";
import { Mail, Phone, Facebook, Gamepad2, Code2, Terminal, ArrowUpRight, Menu, X } from "lucide-react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');`;

const tokens = {
  bg: "#10141B",
  surface: "#171D26",
  surfaceHi: "#1D2530",
  border: "#2A3140",
  text: "#EAEDF2",
  muted: "#8A93A3",
  accent: "#E3A857",
  accent2: "#4FD1C5",
};

const nav = [
  { id: "home", label: "~/home" },
  { id: "about", label: "~/about" },
  { id: "work", label: "~/projects" },
  { id: "skills", label: "~/skills" },
  { id: "contact", label: "~/contact" },
];

const projects = [
  {
    tag: "PROJECT",
    title: "Student Management System",
    desc: "A software application to manage student records, track attendance, and handle grades efficiently — built to simplify academic administration.",
  },
  {
    tag: "PROJECT",
    title: "RoadGuard Traffic Violation System",
    desc: "A traffic management system designed to monitor and record traffic violations, improving road safety and law enforcement efficiency.",
  },
];

const games = [
  {
    tag: "GAME",
    title: "Flight-911",
    desc: "An action-packed flight simulation game where players navigate challenging missions and avoid obstacles.",
  },
  {
    tag: "GAME",
    title: "Archery",
    desc: "A precision-based archery game that challenges players to hit targets with accuracy and timing.",
  },
];

const skills = {
  "Programming Languages": ["C", "Java", "C#"],
  "Software Tools": ["MS Word", "PowerPoint"],
  "Other": ["Software Design", "Project Development", "Game Development"],
};

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} style={{ padding: "88px 24px", borderBottom: `1px solid ${tokens.border}` }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: tokens.accent2 }}>
            {eyebrow}
          </span>
          <span style={{ flex: 1, height: 1, background: tokens.border }} />
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "clamp(26px, 4vw, 36px)",
            color: tokens.text,
            marginBottom: 28,
          }}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Card({ tag, title, desc, icon: Icon }) {
  return (
    <div
      style={{
        background: tokens.surface,
        border: `1px solid ${tokens.border}`,
        borderRadius: 10,
        padding: "22px 24px",
        transition: "border-color .2s ease, transform .2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = tokens.accent;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = tokens.border;
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <Icon size={16} color={tokens.accent} />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: "0.08em",
            color: tokens.muted,
          }}
        >
          {tag}
        </span>
      </div>
      <h3
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: 18,
          fontWeight: 600,
          color: tokens.text,
          marginBottom: 8,
        }}
      >
        {title}
      </h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, lineHeight: 1.6, color: tokens.muted }}>
        {desc}
      </p>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setBlink((b) => !b), 650);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: tokens.bg, minHeight: "100vh", color: tokens.text }}>
      <style>{FONT_IMPORT}</style>

      {/* Nav */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(16,20,27,0.9)",
          backdropFilter: "blur(8px)",
          borderBottom: `1px solid ${tokens.border}`,
        }}
      >
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              color: tokens.accent,
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            adib.dev <span style={{ opacity: blink ? 1 : 0 }}>▍</span>
          </div>
          <nav style={{ display: "flex", gap: 22 }} className="hidden md:flex">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  color: tokens.muted,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = tokens.text)}
                onMouseLeave={(e) => (e.currentTarget.style.color = tokens.muted)}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: tokens.text }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <div
            className="md:hidden"
            style={{ padding: "0 24px 16px", display: "flex", flexDirection: "column", gap: 12 }}
          >
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  color: tokens.muted,
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero / ID card */}
      <section id="home" style={{ padding: "72px 24px 88px", borderBottom: `1px solid ${tokens.border}` }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              color: tokens.accent2,
              marginBottom: 18,
            }}
          >
            {"// welcome to my portfolio"}
          </p>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(34px, 6vw, 56px)",
              lineHeight: 1.08,
              marginBottom: 14,
            }}
          >
            Walid Ibne Ashraf Adib
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: tokens.muted, marginBottom: 36, maxWidth: 560 }}>
            Aspiring Software Engineer, building software and games while studying at Daffodil International
            University.
          </p>

          {/* ID badge */}
          <div
            style={{
              background: tokens.surface,
              border: `1px solid ${tokens.border}`,
              borderRadius: 12,
              padding: "22px 26px",
              maxWidth: 520,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 3,
                background: `linear-gradient(90deg, ${tokens.accent}, ${tokens.accent2})`,
              }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: tokens.muted, letterSpacing: "0.1em" }}>
                STUDENT ID CARD
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: tokens.accent2 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: tokens.accent2, display: "inline-block" }} />
                OPEN TO OPPORTUNITIES
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 12, columnGap: 16 }}>
              {[
                ["ID", "241-35-270"],
                ["BATCH", "42"],
                ["DEPARTMENT", "Software Engineering"],
                ["UNIVERSITY", "DIU"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5, color: tokens.muted, marginBottom: 2 }}>
                    {k}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: tokens.text }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="01" title="About Me">
        <div style={{ display: "flex", flexDirection: "column", gap: 16, fontFamily: "'Inter', sans-serif", fontSize: 15.5, lineHeight: 1.75, color: tokens.muted, maxWidth: 680 }}>
          <p>
            I'm from Dhaka and I have a strong interest in software design, programming, and creating user-friendly
            software solutions. My goal is to become a skilled software designer and contribute to innovative
            projects that make a real-world impact.
          </p>
          <p>
            I'm continuously learning and developing my skills in programming, software development, and
            problem-solving, preparing myself for a successful career in the tech industry.
          </p>
          <p>
            In my free time, I enjoy playing games, watching movies, and exploring new series — things that help me
            relax and inspire creativity.
          </p>
        </div>
      </Section>

      {/* Projects */}
      <Section id="work" eyebrow="02" title="Projects & Games">
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: tokens.muted }}>
            <Code2 size={14} /> SOFTWARE PROJECTS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {projects.map((p) => (
              <Card key={p.title} {...p} icon={Code2} />
            ))}
          </div>
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: tokens.muted }}>
            <Gamepad2 size={14} /> GAMES
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {games.map((g) => (
              <Card key={g.title} {...g} icon={Gamepad2} />
            ))}
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" eyebrow="03" title="Skills">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: tokens.accent2, marginBottom: 12 }}>
                {group}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((it) => (
                  <span
                    key={it}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13.5,
                      color: tokens.text,
                      background: tokens.surfaceHi,
                      border: `1px solid ${tokens.border}`,
                      borderRadius: 999,
                      padding: "6px 14px",
                    }}
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <section id="contact" style={{ padding: "88px 24px 110px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: tokens.accent2 }}>04</span>
            <span style={{ flex: 1, height: 1, background: tokens.border }} />
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "clamp(26px, 4vw, 36px)",
              marginBottom: 14,
            }}
          >
            Let's Connect
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15.5, color: tokens.muted, marginBottom: 32, maxWidth: 560 }}>
            I'm always open to connect, collaborate, and discuss opportunities. Reach out through any channel below.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 480 }}>
            {[
              { icon: Mail, label: "ashraf241-35-270@diu.edu.bd", href: "mailto:ashraf241-35-270@diu.edu.bd" },
              { icon: Phone, label: "+880 1759 020017", href: "tel:+8801759020017" },
              { icon: Facebook, label: "Facebook Profile", href: "https://www.facebook.com/share/18rCaEvASk/?mibextid=wwXIfr" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: tokens.surface,
                  border: `1px solid ${tokens.border}`,
                  borderRadius: 10,
                  padding: "14px 18px",
                  textDecoration: "none",
                  color: tokens.text,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14.5,
                  transition: "border-color .2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = tokens.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = tokens.border)}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <c.icon size={17} color={tokens.accent} />
                  {c.label}
                </span>
                <ArrowUpRight size={16} color={tokens.muted} />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${tokens.border}`, padding: "22px 24px", textAlign: "center" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: tokens.muted }}>
          <Terminal size={12} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px" }} />
          Walid Ibne Ashraf Adib — Software Engineering, DIU
        </span>
      </footer>
    </div>
  );
}
