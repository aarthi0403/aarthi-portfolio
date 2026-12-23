import { useState } from "react";
import photo from "../public/DSC01971.JPG";
import "./index.css";

const profile = {
  name: "Mouni",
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

function InfoCard({ when, title, desc }) {
  return (
    <div className="card">
      <span className="when">{when}</span>
      <h3>{title}</h3>
      <p className="flat">{desc}</p>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  return (
    <>
      <nav>
        <b>{profile.name}</b>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <button className="t" onClick={toggleTheme}>◐</button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-text">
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
            {Object.entries(skills).map(([group, items]) => (
              <div className="card" key={group}>
                <h3>{group}</h3>
                {items.map((s) => <span className="tag" key={s}>{s}</span>)}
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map((p) => (
              <div className="card" key={p.name}>
                <span className="when">{p.type}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          {experience.map((e) => <InfoCard key={e.title} {...e} />)}
        </Section>

        <Section id="education" title="Education">
          <div className="grid">
            {education.map((e) => <InfoCard key={e.title} {...e} />)}
          </div>
        </Section>
      </main>

      <footer>© 2026 {profile.name} · Built with React</footer>
    </>
  );
}