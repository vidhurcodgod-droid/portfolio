import React, { useEffect } from "react";
import "../App.css";

function Home() {

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="wrapper">

      {/* HOME */}
      <section id="home" className="page-section home-section">
        <p className="small-text">COMPUTER SCIENCE ENGINEER</p>

        <h1 className="title">
          Vidhur <br />
          Miryala
        </h1>

        <p className="desc">
          Hyderabad based developer. Passionate about Machine Learning,
          Web Development and building impactful digital systems.
        </p>

        <div className="tags home-tags">
          <span className="tag green">● Available for Work</span>
          <span className="tag">Hyderabad, India</span>
          <span className="tag">AI & Web Dev</span>
        </div>
      </section>

      {/* SKILLS STRIP */}
      <div className="skills-strip-fixed">
        <div className="skills-track">
          <span>Machine Learning</span><span>+</span>
          <span>Web Development</span><span>+</span>
          <span>Data Analysis</span><span>+</span>
          <span>React</span><span>+</span>
          <span>Python</span>

          <span>Machine Learning</span><span>+</span>
          <span>Web Development</span><span>+</span>
          <span>Data Analysis</span><span>+</span>
          <span>React</span><span>+</span>
          <span>Python</span>
        </div>
      </div>

      {/* PROJECTS */}
      <section id="projects" className="page-section">
        <h1 className="projects-title reveal">Projects</h1>

        <div className="project-box reveal delay-1">
          <div className="project-text">
            <h2>House Price Prediction</h2>
            <p>Machine Learning model using regression techniques.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
            alt="project"
          />
        </div>

        <div className="project-box reveal delay-2">
          <div className="project-text">
            <h2>2D Platformer Game</h2>
            <p>Unity-based game with custom mechanics and UI.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80"
            alt="game"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="page-section about-section">
        <h1 className="about-title reveal">About</h1>

        <div className="about-container">
          <div className="about-left">
            <p className="reveal delay-1">
              I’m a Computer Science undergraduate at Mahindra University, focused on building intelligent systems and modern web applications.
            </p>

            <p className="reveal delay-2">
              I have worked on machine learning systems, web apps, and Unity projects.
            </p>

            <p className="reveal delay-3">
              My goal is to grow as a developer and build impactful systems.
            </p>
          </div>

          <div className="about-right reveal delay-2">
            <p className="exp-label">PROFILE</p>

            <div className="exp-item">
              <div>
                <h3>Education</h3>
                <p>B.Tech CSE · Mahindra University</p>
              </div>
              <span>2019 - Present</span>
            </div>

            <div className="exp-item">
              <div>
                <h3>Skills</h3>
                <p>Python · React · SQL · ML</p>
              </div>
              <span>Core</span>
            </div>

            <div className="exp-item">
              <div>
                <h3>Projects</h3>
                <p>ML Models · Game Dev · Web Apps</p>
              </div>
              <span>Built</span>
            </div>

            <div className="exp-item">
              <div>
                <h3>Interests</h3>
                <p>AI · Systems · Problem Solving</p>
              </div>
              <span>Focus</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <p className="contact-label reveal">GET IN TOUCH</p>

        <h1 className="contact-title reveal delay-1">
          Say hi! <br />
          <span className="contact-hover">
            Let’s talk <span className="arrow">↗</span>
          </span>
        </h1>

        <div className="contact-bottom reveal delay-2">
          <div className="contact-left">
            <p>vidhurmiryala@gmail.com</p>
            <p>Hyderabad, India</p>
          </div>

          <div className="contact-right">
            <a href="mailto:vidhurmiryala@gmail.com">EMAIL</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LINKEDIN</a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB</a>
            <a href="#">PORTFOLIO</a>
          </div>
        </div>

        <div className="footer reveal delay-3">
          © 2026 Vidhur Miryala
        </div>
      </section>

    </div>
  );
}

export default Home;