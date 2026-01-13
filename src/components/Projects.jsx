import React from "react";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      {/* Project 1 */}
      <div className="project-card">
        <h3>Smart Attendance System</h3>
        <p>
          Designed and implemented a smart attendance system for
          government-aided schools to automate student attendance using
          <strong> Biometric</strong> and <strong>RFID</strong> technology.
        </p>
        <ul>
          <li>Automated attendance tracking with biometric & RFID inputs</li>
          <li>Improved accuracy and reduced manual errors</li>
          <li>Enabled real-time attendance monitoring & reporting</li>
          <li>Designed for school administrators and institutions</li>
        </ul>
      </div>

      {/* Project 2 */}
      <div className="project-card">
        <h3>AI Medical Symptom Checker & Health Report Generator</h3>
        <p>
          Developed a <strong>GenAI-powered medical system</strong> that
          interprets user-reported symptoms and generates structured health
          reports using advanced AI techniques.
        </p>
        <ul>
          <li>Used Large Language Models (LLMs) for symptom analysis</li>
          <li>Integrated medical knowledge bases for accuracy</li>
          <li>Implemented <strong>Retrieval-Augmented Generation (RAG)</strong></li>
          <li>Generated severity assessments & precautionary guidance</li>
          <li>Followed ethical AI and medical safety standards</li>
        </ul>
      </div>
    </section>
  );
}

export default Projects;
