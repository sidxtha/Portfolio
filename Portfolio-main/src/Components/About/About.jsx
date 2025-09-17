import React from "react";
import "./About.css";




const About = () => {
  return (
    <div id="about" className="about">
      {/* ==== Title ==== */}
      <div className="about-title">
        <h1>About Me</h1>
        
      </div>

      {/* ==== About Section ==== */}
      <div className="about-section">
        {/* Left Side - Profile Image */}
        

        {/* Right Side - Paragraphs + Skills */}
        <div className="about-right">
          {/* About Paragraph */}
          <div className="about-para">
            <p>
              Hi, I’m Sid — a passionate Frontend Developer and a student with a strong interest in building clean, responsive, and user-friendly web applications. I enjoy turning ideas into reality through code and design, focusing on creating experiences that are both visually appealing and efficient.
            </p>
            <p>
            I work mainly with HTML, CSS, JavaScript, and React, and I’m always exploring new technologies to sharpen my skills. My goal is to craft websites that don’t just look good but also deliver seamless functionality across all devices.
            </p>
          </div>

          {/* About Skills */}
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML </p>
              <hr style={{ width: "70%" }} />
            </div>
            <div className="about-skill">
              <p>CSS
              </p>
              <hr style={{ width: "40%" }} />
            </div>
            <div className="about-skill">
              <p>PYTHON</p>
              <hr style={{ width: "20%" }} />
            </div>
            <div className="about-skill">
              <p>JAVASCRIPT</p>
              <hr style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* ==== Achievements ==== */}
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>3+</h1>
          <p>Experience</p>
        </div>

        <hr />

        <div className="about-achievement">
          <h1>30</h1>
          <p>PROJECTS</p>
        </div>

        <hr />

        <div className="about-achievement">
          <h1>10+</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
