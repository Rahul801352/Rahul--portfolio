import React from "react";
import profile from "../../src/assests/rahull.jpeg"; // add your photo here

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        
        {/* LEFT SIDE – TEXT */}
        <div className="hero-text">
          <h1>
            Hi, I'm <span>Kondepati Bala Naga Rahul</span>
          </h1>

          <h2 className="hero-title">
            AI & Machine Learning Engineer | Data Science & Deep Learning Enthusiast
          </h2>

          <p className="hero-description">
            Aspiring <strong>AI & Machine Learning Engineer</strong> with a strong
            foundation in <strong>Python, Data Science, Deep Learning, and GenAI</strong>.
            Passionate about building intelligent, real-world solutions using
            modern AI technologies and scalable systems.
          </p>

          <div className="hero-buttons">
            <a href="/resume.pdf" download className="btn primary-btn">
              Download Resume
            </a>

            <a href="#projects" className="btn secondary-btn">
              View Projects
            </a>
          </div>
        </div>

        {/* RIGHT SIDE – PHOTO */}
        <div className="hero-image">
          <img src={profile} alt="Kondepati Bala Naga Rahul" />
        </div>

      </div>
    </section>
  );
}

export default Hero;
