import React from "react";
import "../App.css";

const projects = [
  {
    title: "Real Estate Analytics Platform",
    status: "In Progress",
    desc:
      "Full-stack project that analyzes housing market data, predicts property prices with machine learning, and presents insights through an interactive React dashboard.",
    tags: ["Data Analytics", "AI/ML", "Full-Stack", "React", "Python"],
    link: "#", // TODO: add GitHub repo link
  },
  {
    title: "House Price Prediction",
    status: "Completed",
    desc:
      "Machine learning model using regression techniques — data cleaning, feature engineering, and model evaluation on housing datasets in Python.",
    tags: ["AI/ML", "Python", "Pandas", "scikit-learn"],
    link: "#", // TODO: add GitHub repo link
  },
  {
    title: "Run & Rise (2D Platformer)",
    status: "Completed",
    desc:
      "Unity-based 2D platformer with custom movement mechanics, level design, and in-game UI.",
    tags: ["Unity", "C#", "Game Dev"],
    link: "#", // TODO: add GitHub repo link
  },
];

function Projects() {
  return (
    <div className="wrapper" style={{ padding: "120px 8% 80px", color: "white" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "40px" }}>Projects</h1>

      {projects.map((p) => (
        <div
          key={p.title}
          style={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            padding: "30px 0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <h2 style={{ margin: 0 }}>{p.title}</h2>
            <span style={{ color: "#00ff88", fontSize: "0.85rem" }}>
              {p.status}
            </span>
          </div>

          <p style={{ maxWidth: "700px", lineHeight: 1.6, opacity: 0.85 }}>
            {p.desc}
          </p>

          <p style={{ fontSize: "0.85rem", opacity: 0.6, margin: "8px 0" }}>
            {p.tags.join(" · ")}
          </p>

          <a href={p.link} style={{ color: "#00ff88" }}>
            GitHub ↗
          </a>
        </div>
      ))}
    </div>
  );
}

export default Projects;
