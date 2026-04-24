import React from "react";
import "./Navbar.css";

function Navbar() {

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="navbar">

      {/* LOGO ICON */}
      <div className="logo">
        <div className="logo-icon">VDMY</div>
      </div>

      {/* NAV LINKS */}
      <div className="nav-links">
        <span onClick={() => scrollTo("home")}>Home</span>
        <span onClick={() => scrollTo("projects")}>Projects</span>
        <span onClick={() => scrollTo("about")}>About</span>
        <span onClick={() => scrollTo("contact")}>Contact</span>
      </div>

    </div>
  );
}

export default Navbar;