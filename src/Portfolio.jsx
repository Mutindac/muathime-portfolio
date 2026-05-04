import { useState, useEffect } from "react";

const NAV_LINKS = ["About", "Experience", "Skills", "Projects", "Contact"];

const SKILLS = [
  { name: "React", level: 85 },
  { name: "Django", level: 80 },
  { name: "Python", level: 82 },
  { name: "Networking", level: 75 },
  { name: "JavaScript", level: 80 },
  { name: "REST APIs", level: 78 },
  { name: "PostgreSQL", level: 72 },
  { name: "Git", level: 85 },
];

const PROJECTS = [
  {
    name: "Tazam",
    desc: "A YouTube-like video streaming platform with Cloudinary storage, HLS playback, and Clerk authentication.",
    tech: ["React", "Django", "Cloudinary", "PostgreSQL"],
    link: "https://tazam.vercel.app",
  },
  {
    name: "SmartFarm",
    desc: "An agricultural management system for tracking farm fields, agents, and field updates in real time.",
    tech: ["React", "Django REST", "JWT", "PostgreSQL"],
    link: "https://github.com/Mutindac",
  },
  {
    name: "Gate Register",
    desc: "A gate entry and exit registration system for managing visitor and vehicle records securely.",
    tech: ["Python", "Django", "Database"],
    link: "https://github.com/Mutindac",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#0a0a0f", color: "#e8e6e0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Source+Sans+3:wght@300;400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        .nav-link { cursor: pointer; font-family: 'Source Sans 3', sans-serif; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: #8a8780; transition: color 0.2s; padding: 4px 0; border-bottom: 1px solid transparent; }
        .nav-link:hover, .nav-link.active { color: #c9a84c; border-bottom-color: #c9a84c; }
        .section { padding: 100px 0; max-width: 900px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
        .section-label { font-family: 'Source Sans 3', sans-serif; font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: #c9a84c; margin-bottom: 16px; }
        .section-title { font-family: 'Playfair Display', serif; font-size: 42px; font-weight: 700; color: #f0ede6; margin-bottom: 48px; line-height: 1.2; }
        .skill-bar-bg { height: 3px; background: #1e1e2a; border-radius: 2px; margin-top: 8px; }
        .skill-bar-fill { height: 3px; background: linear-gradient(90deg, #c9a84c, #e8c87a); border-radius: 2px; transition: width 1s ease; }
        .project-card { border: 0.5px solid #2a2a3a; border-radius: 8px; padding: 32px; background: #0f0f18; transition: border-color 0.2s, transform 0.2s; cursor: pointer; }
        .project-card:hover { border-color: #c9a84c; transform: translateY(-4px); }
        .tech-tag { font-family: 'Source Sans 3', sans-serif; font-size: 11px; letter-spacing: 1px; padding: 4px 10px; border: 0.5px solid #2a2a3a; border-radius: 4px; color: #8a8780; }
        .contact-link { display: flex; align-items: center; gap: 12px; padding: 20px 24px; border: 0.5px solid #2a2a3a; border-radius: 8px; color: #e8e6e0; text-decoration: none; font-family: 'Source Sans 3', sans-serif; transition: border-color 0.2s, background 0.2s; }
        .contact-link:hover { border-color: #c9a84c; background: #0f0f18; color: #c9a84c; }
        .divider { width: 60px; height: 2px; background: #c9a84c; margin-bottom: 48px; }
        .exp-item { padding: 32px; border-left: 2px solid #2a2a3a; margin-left: 16px; position: relative; margin-bottom: 32px; }
        .exp-dot { width: 12px; height: 12px; background: #c9a84c; border-radius: 50%; position: absolute; left: -7px; top: 36px; }
        @media (max-width: 600px) { .section-title { font-size: 28px; } .section { padding: 60px 20px; } }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(10,10,15,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "0.5px solid #1e1e2a" : "none",
        transition: "all 0.3s", padding: "20px 40px",
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#c9a84c", fontWeight: 700 }}>M.</span>
        <div style={{ display: "flex", gap: "32px" }}>
          {NAV_LINKS.map(link => (
            <span key={link} className={`nav-link ${active === link ? "active" : ""}`} onClick={() => scrollTo(link)}>{link}</span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "0 40px", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: "48px" }}>

          {/* Left - Text */}
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "13px", letterSpacing: "4px", textTransform: "uppercase", color: "#c9a84c", marginBottom: "24px" }}>
              Full Stack Developer
            </p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 8vw, 88px)", fontWeight: 700, color: "#f0ede6", lineHeight: 1.05, marginBottom: "24px" }}>
              Mutinda<br />
              <span style={{ color: "#c9a84c" }}>C.</span>
            </h1>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "18px", color: "#8a8780", maxWidth: "520px", lineHeight: 1.7, marginBottom: "48px", fontWeight: 300 }}>
              Building elegant digital solutions with React, Django, and Python. Passionate about clean architecture and impactful software.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("Projects")} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", padding: "14px 32px", background: "#c9a84c", color: "#0a0a0f", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: 600 }}>
                View Work
              </button>
              <button onClick={() => scrollTo("Contact")} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "13px", letterSpacing: "2px", textTransform: "uppercase", padding: "14px 32px", background: "transparent", color: "#c9a84c", border: "1px solid #c9a84c", borderRadius: "4px", cursor: "pointer" }}>
                Contact Me
              </button>
            </div>
          </div>

          {/* Right - Image: REPLACE PASTE_YOUR_IMAGE_URL_HERE with your actual image URL */}
          <div style={{ flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Mutinda"
              style={{ width: "280px", height: "360px", objectFit: "cover", borderRadius: "4px", border: "1px solid #2a2a3a" }}
            />
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="section-label">01 — About</p>
        <h2 className="section-title">Who I Am</h2>
        <div className="divider" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
          <div>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "16px", color: "#8a8780", lineHeight: 1.9, fontWeight: 300 }}>
              I'm Mutinda, a Full Stack Developer with hands-on experience building web applications from the ground up. I specialize in creating robust backend APIs with Django and crafting responsive frontends with React.
            </p>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "16px", color: "#8a8780", lineHeight: 1.9, fontWeight: 300, marginTop: "16px" }}>
              I have a strong foundation in networking and systems, complementing my software development skills with a deep understanding of how technology infrastructure works.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", alignContent: "start" }}>
            {[["Focus", "Full Stack Dev"], ["Backend", "Django / Python"], ["Frontend", "React / Vite"], ["Database", "PostgreSQL"]].map(([label, value]) => (
              <div key={label} style={{ padding: "20px", border: "0.5px solid #2a2a3a", borderRadius: "8px" }}>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#c9a84c", marginBottom: "8px" }}>{label}</p>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "14px", color: "#e8e6e0" }}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section" style={{ borderTop: "0.5px solid #1e1e2a" }}>
        <p className="section-label">02 — Experience</p>
        <h2 className="section-title">My Journey</h2>
        <div className="divider" />
        <div>
          <div className="exp-item">
            <div className="exp-dot" />
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#c9a84c", marginBottom: "8px" }}>2022 — Present</p>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#f0ede6", marginBottom: "8px" }}>Computer Science Student</h3>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "14px", color: "#8a8780", marginBottom: "16px" }}>University</p>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "15px", color: "#8a8780", lineHeight: 1.8, fontWeight: 300 }}>
              Studying Computer Science with focus on software engineering, networking, and database systems. Built multiple full-stack projects applying classroom knowledge to real-world problems.
            </p>
          </div>
          <div className="exp-item">
            <div className="exp-dot" />
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#c9a84c", marginBottom: "8px" }}>2023 — Present</p>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#f0ede6", marginBottom: "8px" }}>Freelance Developer</h3>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "14px", color: "#8a8780", marginBottom: "16px" }}>Self Employed</p>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "15px", color: "#8a8780", lineHeight: 1.8, fontWeight: 300 }}>
              Developing and deploying full-stack web applications for clients. Specializing in Django REST APIs, React frontends, and cloud deployment on Render and Vercel.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section" style={{ borderTop: "0.5px solid #1e1e2a" }}>
        <p className="section-label">03 — Skills</p>
        <h2 className="section-title">What I Do</h2>
        <div className="divider" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
          {SKILLS.map(skill => (
            <div key={skill.name}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "14px", color: "#e8e6e0" }}>{skill.name}</span>
                <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "12px", color: "#c9a84c" }}>{skill.level}%</span>
              </div>
              <div className="skill-bar-bg">
                <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section" style={{ borderTop: "0.5px solid #1e1e2a" }}>
        <p className="section-label">04 — Projects</p>
        <h2 className="section-title">Selected Work</h2>
        <div className="divider" />
        <div style={{ display: "grid", gap: "24px" }}>
          {PROJECTS.map(project => (
            <a key={project.name} href={project.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <div className="project-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", color: "#f0ede6" }}>{project.name}</h3>
                  <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "20px", color: "#c9a84c" }}>↗</span>
                </div>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "15px", color: "#8a8780", lineHeight: 1.8, marginBottom: "20px", fontWeight: 300 }}>{project.desc}</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section" style={{ borderTop: "0.5px solid #1e1e2a" }}>
        <p className="section-label">05 — Contact</p>
        <h2 className="section-title">Get In Touch</h2>
        <div className="divider" />
        <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "16px", color: "#8a8780", lineHeight: 1.8, marginBottom: "40px", fontWeight: 300, maxWidth: "520px" }}>
          Available for freelance projects and full-time opportunities. Let's build something great together.
        </p>
        <div style={{ display: "grid", gap: "16px", maxWidth: "520px" }}>
          <a href="mailto:mutindac996@gmail.com" className="contact-link">
            <span style={{ fontSize: "16px" }}>✉</span>
            <span>mutindac996@gmail.com</span>
          </a>
          <a href="tel:+254793303741" className="contact-link">
            <span style={{ fontSize: "16px" }}>✆</span>
            <span>+254 793 303 741</span>
          </a>
          <a href="https://github.com/Mutindac" target="_blank" rel="noopener noreferrer" className="contact-link">
            <span style={{ fontSize: "16px" }}>⌥</span>
            <span>github.com/Mutindac</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "0.5px solid #1e1e2a", padding: "32px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#c9a84c" }}>M.</span>
        <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: "12px", color: "#4a4a5a", letterSpacing: "1px" }}>© 2026 Mutinda</span>
      </footer>
    </div>
  );
}
