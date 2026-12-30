import { useEffect, useState } from "react";
import photo from "../public/DSC01971.JPG";
import "./index.css";

const profile = {
  name: "Aarthi",
  intro:
    "B.Tech IT graduate from Melur, Madurai. I build web apps with React and Node.js, and I work on AI/ML projects with Python.",
  about:
    "I am from Melur and I completed my B.Tech in Information Technology at Ultra College of Engineering and Technology, Madurai. I enjoy learning new things, building projects and explaining what I learn. I have good communication skills, and I also learned Bharatanatyam during my school days.",
};

const skills = {
  Frontend: ["JavaScript (ES6+)", "React", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js"],
  Data: ["MySQL", "Python"],
  Languages: ["Python", "C", "C++", "Java"],
  Tooling: ["VS Code"],
  Soft: ["Communication skills"],
};

const projects = [
  { name: "Campus Connect", type: "MERN", desc: "A full-stack campus app with secure login using JWT.", tags: ["React", "Node/Express", "MongoDB", "JWT"] },
  { name: "Face Recognition", type: "AIML", desc: "An AI/ML project that recognises faces.", tags: ["AIML", "Python"] },
  { name: "Expense Tracker", type: "Full-Stack", desc: "Track and manage daily expenses.", tags: ["Python"] },
  { name: "Student Management System", type: "Python", desc: "Add, update, delete and search student records.", tags: ["Python"] },
  { name: "Online Quiz Application", type: "Python", desc: "Multiple choice quiz with automatic scoring.", tags: ["Python"] },
  { name: "Weather App", type: "API", desc: "Shows the current weather using a weather API.", tags: ["Weather API"] },
];

const experience = [
  {
    when: "July 2026 – Present",
    title: "Internship, Shrika Institute, Madurai",
    desc: "Learned AI/ML and taught Python to students. Prepared a project during the internship.",
  },
];

const education = [
  {
    when: "B.Tech IT (Completed)",
    title: "Ultra College of Engineering and Technology, Madurai",
    desc: "Well-equipped classrooms, labs and library. Took part in seminars, workshops and the college expo.",
  },
  {
    when: "10th Grade: 80.5% (2024)",
    title: "Subramania Bharathi Matric Hr Sec School",
    desc: "Caring teachers, friends, library and playground. Learned Bharatanatyam.",
  },
];

function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function InfoCard({ when, title, desc, className = "", mark }) {
  return (
    <div className={`card info-card ${className}`}>
      {mark && <span className="info-mark" aria-hidden="true">{mark}</span>}
      <span className="when">{when}</span>
      <h3>{title}</h3>
      <p className="flat">{desc}</p>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "experience", "education"];
    const updateActiveSection = () => {
      let currentSection = "home";
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) {
          currentSection = id;
        }
      });
      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  return (
    <>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="nav-brand" href="#home" aria-label={`${profile.name} - home`}>
          <span className="brand-mark">A</span>
          <span>{profile.name}<small>PORTFOLIO</small></span>
        </a>
        <div className="nav-links">
          {[
            ["home", "Home"],
            ["about", "About"],
            ["skills", "Skills"],
            ["projects", "Projects"],
            ["experience", "Experience"],
            ["education", "Education"],
          ].map(([id, label]) => (
            <a
              key={id}
              className={activeSection === id ? "active" : undefined}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setActiveSection(id)}
            >
              {label}
            </a>
          ))}
          <button className="t" onClick={toggleTheme} aria-label="Toggle color theme">◐</button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <div className="hero-kicker"><span></span> Available for opportunities</div>
            <h1>Hi, I'm <span>{profile.name}</span></h1>
            <p>{profile.intro}</p>
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn o" href="#experience">Experience</a>
          </div>
          <img className="avatar" src={photo} alt={profile.name} />
        </section>

        <Section id="about" title="About Me">
          <div className="card"><p className="flat">{profile.about}</p></div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid">
            {Object.entries(skills).map(([group, items], index) => (
              <div className="card skill-card" key={group}>
                <div className="skill-card-heading">
                  <span className="skill-count">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{group}</h3>
                </div>
                <div className="skill-items">
                  {items.map((s) => <span className="tag" key={s}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map((p, index) => (
              <div className="card project-card" key={p.name}>
                <div className="project-topline">
                  <span className="when">{p.type}</span>
                  <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="experience-list">
            {experience.map((e) => <InfoCard key={e.title} {...e} className="experience-card" />)}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="grid">
            {education.map((e, index) => (
              <InfoCard
                key={e.title}
                {...e}
                className="education-card"
                mark={String(index + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-heading">
            <span>ONE LAST THING</span>
            <span className="footer-spark" aria-hidden="true">✳</span>
          </div>
          <div className="footer-cta">
            <div className="footer-cta-copy">
              <span>CURIOUS ABOUT MY WORK?</span>
              <h2>Take a closer look.</h2>
              <p>Explore the projects I have been building.</p>
            </div>
            <a className="footer-cta-link" href="#projects">
              Explore projects <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="footer-main">
            <div className="footer-intro">
              <a className="footer-brand" href="#home">{profile.name}<span>.</span></a>
              <p>Building thoughtful digital experiences with code and creativity.</p>
            </div>
            <div className="footer-explore">
              <span className="footer-label">EXPLORE</span>
              <div className="footer-links">
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#experience">Experience</a>
                <a href="#education">Education</a>
              </div>
            </div>
            <a className="back-to-top" href="#home">
              <span>Back to top</span><span className="back-arrow" aria-hidden="true">↑</span>
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 {profile.name}</span>
            <span>Designed with care <i aria-hidden="true">♥</i> · Built with React</span>
          </div>
        </div>
      </footer>
    </>
  );
}