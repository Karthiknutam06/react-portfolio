function Portfolio() {
  return (
    <div className="portfolio fade-in">
      {/* HERO */}
      <header className="hero hero-row">
        <div className="hero-text">
          <h1>Nutam Karthik</h1>
          <p>B.Tech CSE (AI & DS) | Aspiring Software Engineer</p>
        </div>

        <div className="hero-profile">
          <img
            src="/profile.jpg"
            alt="Nutam Karthik"
            className="profile-pic-small"
          />

          <a
            href="/NutamKarthik_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn-small"
          >
            ⬇ Resume
          </a>
        </div>
      </header>
      <section className="section">
        <h3>About Me</h3>
        <p>
          I am a Computer Science student specializing in Artificial Intelligence
          and Data Science at Vel Tech University. I enjoy building web
          applications and applying machine learning to solve real-world
          problems. I am actively seeking internship opportunities to enhance my
          technical skills and industry exposure.
        </p>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h3>Education</h3>

        <div className="project-card">
          <h4>B.Tech – Computer Science & Engineering (AI & DS)</h4>
          <p>
            Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and
            Technology, Chennai
          </p>
          <p><strong>CGPA:</strong> 8.24 (2023 – Present)</p>
        </div>

        <div className="project-card">
          <h4>Diploma – Mechanical Engineering</h4>
          <p>Sri Durgadevi Polytechnic College, Chennai</p>
          <p><strong>Percentage:</strong> 91% (2020 – 2023)</p>
        </div>

        <div className="project-card">
          <h4>Secondary School (SSC)</h4>
          <p>Board of Secondary Education, Andhra Pradesh</p>
          <p><strong>Percentage:</strong> 80% (2019 – 2020)</p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h3>Skills</h3>
        <div className="card-grid">
          <div className="card">C, Python</div>
          <div className="card">HTML, CSS, JavaScript</div>
          <div className="card">React.js</div>
          <div className="card">Flask</div>
          <div className="card">SQL</div>
          <div className="card">Machine Learning</div>
          <div className="card">GitHub, VS Code</div>
          <div className="card">Google Colab, Kaggle</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section">
        <h3>Projects</h3>
        <div className="project-grid">
          <div className="project-card">
            <h4>Credit Card Fraud Detection</h4>
            <p>
              Built a Flask-based machine learning web application to detect
              fraudulent credit card transactions using Logistic Regression.
            </p>
          </div>

          <div className="project-card">
            <h4>Plant Disease Detection</h4>
            <p>
              Image classification system using SVM and OpenCV to detect plant
              diseases.
            </p>
          </div>

          <div className="project-card">
            <h4>Multiplayer Snake & Ladders Game</h4>
            <p>
              Browser-based 2-player game developed using JavaScript.
            </p>
          </div>

          <div className="project-card">
            <h4>Intelligent Pneumatic Bumper System</h4>
            <p>
              IR sensor-based automatic bumper system to reduce collision impact.
            </p>
          </div>
        </div>
      </section>

      {/* INTERNSHIP */}
      <section className="section">
        <h3>Internship Experience</h3>
        <div className="project-card">
          <h4>Intern – AGL 2A Polymers Pvt. Ltd.</h4>
          <p>
            Hands-on experience in mechanical component inspection, maintenance,
            and quality control operations.
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <h3>Certifications & Achievements</h3>
        <div className="project-card">
          <p>• Participated in <strong>Makeathon 2024</strong> at VIT</p>
          <p>• Attended workshop on AI, Cloud & IT trends</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Email: <a href="mailto:karthiknutam06@gmail.com">karthiknutam06@gmail.com</a>
        </p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/Karthiknutam06" target="_blank" rel="noreferrer">
            github.com/Karthiknutam06
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/in/nutam-karthik" target="_blank" rel="noreferrer">
            linkedin.com/in/nutam-karthik
          </a>
        </p>
      </footer>
    </div>
  );
}

export default Portfolio;
