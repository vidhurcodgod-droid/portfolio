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
          <span>Full-Stack Development</span><span>+</span>
          <span>Data Analytics</span><span>+</span>
          <span>React</span><span>+</span>
          <span>Python</span>

          <span>Machine Learning</span><span>+</span>
          <span>Full-Stack Development</span><span>+</span>
          <span>Data Analytics</span><span>+</span>
          <span>React</span><span>+</span>
          <span>Python</span>
        </div>
      </div>

      {/* PROJECTS */}
      <section id="projects" className="page-section">
        <h1 className="projects-title reveal">Projects</h1>

        <div className="project-box reveal delay-1">
          <div className="project-text">
            <h2>Real Estate Analytics Platform</h2>
            <p>
              Ongoing full-stack project combining housing market data analysis,
              ML-based price prediction, and an interactive React dashboard.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=900&q=80"
            alt="real estate analytics platform"
          />
        </div>

        <div className="project-box reveal delay-2">
          <div className="project-text">
            <h2>House Price Prediction</h2>
            <p>
              Machine learning model using regression techniques — data cleaning,
              feature engineering, and model evaluation in Python.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80"
            alt="house price prediction"
          />
        </div>

        <div className="project-box reveal delay-3">
          <div className="project-text">
            <h2>Run &amp; Rise — 2D Platformer</h2>
            <p>Unity-based game with custom mechanics, level design, and UI.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80"
            alt="2d platformer game"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="page-section about-section">
        <h1 className="about-title reveal">About</h1>

        <div className="about-container">
          <div className="about-left">
            <p className="reveal delay-1">
              I’m a Computer Science undergraduate at Mahindra University who works
              across three areas: data analytics, AI &amp; machine learning, and
              full-stack development. I like problems where all three meet — taking
              raw data, learning something from it, and shipping it as a product
              people can actually use.
            </p>

            <p className="reveal delay-2">
              On the data side, I work with Python, Pandas and SQL to clean,
              explore and visualize datasets. In AI/ML, I build and evaluate
              models — from regression and classification to end-to-end
              prediction pipelines. On the full-stack side, I build responsive
              web applications with React on the front end and API-driven
              back ends.
            </p>

            <p className="reveal delay-3">
              Right now I’m building a real estate project that brings all of
              this together — analyzing housing market data, predicting prices
              with machine learning, and presenting the results through a
              full-stack web application.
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
                <p>Data Analytics · AI/ML · Full-Stack</p>
              </div>
              <span>Core</span>
            </div>

            <div className="exp-item">
              <div>
                <h3>Stack</h3>
                <p>Python · SQL · React · Pandas · scikit-learn</p>
              </div>
              <span>Tools</span>
            </div>

            <div className="exp-item">
              <div>
                <h3>Projects</h3>
                <p>Real Estate Platform · ML Models · Game Dev</p>
              </div>
              <span>Built</span>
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