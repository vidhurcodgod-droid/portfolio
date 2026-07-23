import { useEffect } from "react";

const projects = [
  {
    number: "01",
    label: "IN PROGRESS",
    title: "Real Estate Analytics Platform",
    description: "Housing market analysis, ML-based price prediction, and an interactive React dashboard.",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=85",
    alt: "Modern home",
  },
  {
    number: "02",
    label: "MACHINE LEARNING",
    title: "House Price Prediction",
    description: "Regression techniques, data cleaning, feature engineering, and model evaluation in Python.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    alt: "House exterior",
  },
  {
    number: "03",
    label: "GAME DEVELOPMENT",
    title: "Run & Rise",
    description: "A Unity-based 2D platformer with custom mechanics, level design, and UI.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
    alt: "Retro game console",
  },
];

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("active")),
      { threshold: 0.12 },
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav aria-label="Main navigation">
        <a href="#home" className="brand">VM.</a>
        <div>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="wrapper">
        <section id="home" className="page-section home-section">
          <p className="eyebrow">COMPUTER SCIENCE ENGINEER</p>
          <h1 className="title"><span>Vidhur</span><br /><span>Miryala</span></h1>
          <p className="desc">Hyderabad based developer. Passionate about Machine Learning, Web Development and building impactful digital systems.</p>
          <div className="tags">
            <span className="tag green">● Available for Work</span>
            <span className="tag">Hyderabad, India</span>
            <span className="tag">AI &amp; Web Dev</span>
          </div>
        </section>

        <div className="skills-strip" aria-label="Technical skills">
          <div className="skills-track">Machine Learning <b>+</b> Full-Stack Development <b>+</b> Data Analytics <b>+</b> React <b>+</b> Python <b>+</b> Machine Learning <b>+</b> Full-Stack Development <b>+</b> Data Analytics <b>+</b> React <b>+</b> Python</div>
        </div>

        <section id="projects" className="page-section">
          <p className="eyebrow reveal">SELECTED WORK</p>
          <h2 className="section-title reveal">Projects</h2>
          {projects.map((project) => (
            <article className="project-card reveal" key={project.number}>
              <div>
                <span>{project.number} — {project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <img src={project.image} alt={project.alt} />
            </article>
          ))}
        </section>

        <section id="about" className="page-section about-section">
          <p className="eyebrow reveal">A LITTLE ABOUT ME</p>
          <h2 className="section-title reveal">About</h2>
          <div className="about-grid">
            <div className="about-copy reveal">
              <p>I’m a Computer Science undergraduate at Mahindra University working across data analytics, AI &amp; machine learning, and full-stack development.</p>
              <p>I like problems where all three meet — taking raw data, learning something from it, and shipping it as a product people can actually use.</p>
            </div>
            <div className="profile reveal">
              <p className="eyebrow">PROFILE</p>
              <div><b>Education</b><span>B.Tech CSE · Mahindra University</span></div>
              <div><b>Core</b><span>Data Analytics · AI/ML · Full-Stack</span></div>
              <div><b>Stack</b><span>Python · SQL · React · Pandas</span></div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow reveal">GET IN TOUCH</p>
          <h2 className="contact-title reveal">Say hi!<br /><a href="mailto:vidhurmiryala@gmail.com">Let’s talk ↗</a></h2>
          <div className="contact-bottom reveal">
            <div><p>vidhurmiryala@gmail.com</p><p>Hyderabad, India</p></div>
            <div className="socials">
              <a href="mailto:vidhurmiryala@gmail.com">EMAIL</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN</a>
              <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB</a>
            </div>
          </div>
          <footer>© 2026 Vidhur Miryala</footer>
        </section>
      </main>
    </>
  );
}

export default App;
