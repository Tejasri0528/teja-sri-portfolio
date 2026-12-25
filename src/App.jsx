
import React, { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    {
      category: "Programming Languages",
      items: ["Python", "JavaScript"],
    },
    {
      category: "Front-End Development",
      items: ["HTML", "CSS", "React.js", "Bootstrap"],
    },
    {
      category: "Back-End Development",
      items: ["Node.js", "Express.js", "Flask", "REST APIs"],
    },
    {
      category: "Databases",
      items: ["MySQL", "MongoDB"],
    },
    {
      category: "Developer Tools",
      items: ["VS Code", "Eclipse", "Git", "GitHub"],
    },
    {
      category: "Data Science / Machine Learning",
      items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
    },
  ];

  const experiences = [
    {
      number: "01",
      type: "INTERNSHIP",
      title: "Web Development Intern",
      company: "InternPe",
      duration: "15 July 2024 – 11 August 2024",
      description:
        "Completed a Web Development Internship at InternPe, gaining practical exposure to web development and working on assigned development tasks.",
      technologies: ["Web Development", "HTML", "CSS"],
    },
    {
      number: "02",
      type: "TRAINING",
      title: "Python Full Stack Development",
      company: "V Cube Software Solutions",
      duration: "2026",
      description:
        "Developing practical skills in Python programming, SQL, HTML, CSS, JavaScript, React and full-stack application development through structured training and hands-on practice.",
      technologies: ["Python", "SQL", "JavaScript", "React"],
    },
  ];

  const projects = [
    {
      number: "01",
      category: "MACHINE LEARNING",
      title: "Diabetic Retinopathy Severity Classification",
      duration: "Academic Project",
      technologies: ["Python", "Deep Learning", "VGG19", "ResNet50"],
      description:
        "Built a machine learning-based system to classify diabetic retinopathy severity using deep feature extraction and classification models.",
      github:
        "https://github.com/Tejasri0528/Detection_of_Diabetic_Retinopathy",
      icon: "👁️",
    },
    {
      number: "02",
      category: "BACKEND DEVELOPMENT",
      title: "Study Group Matcher",
      duration: "Web Development Project",
      technologies: ["Python", "Flask", "REST APIs"],
      description:
        "Developed a backend system to match students based on skills and preferences, exposing RESTful APIs for group formation.",
      github: "https://github.com/Tejasri0528/study_group_matcher",
      icon: "👥",
    },
    {
      number: "03",
      category: "WEB DEVELOPMENT",
      title: "Hostel Management System",
      duration: "Web Development Project",
      technologies: ["Node.js", "Express.js", "MongoDB"],
      description:
        "Developed an application to manage hostel operations including student registration, room allocation, and complaint management using Node.js, Express.js and MongoDB.",
      github: "https://github.com/Tejasri0528/Hostel-Management-System",
      icon: "🏢",
    },
  ];

  const certifications = [
    {
      title: "Cisco Networking Essentials",
      provider: "Cisco – CCNA",
    },
    {
      title: "Enterprise Networking, Security, and Automation",
      provider: "Cisco – CCNA",
    },
    {
      title: "Python Essentials 1 and 2",
      provider: "Cisco Networking Academy",
    },
    {
      title: "Public Speaking and Management Information System",
      provider: "NPTEL",
    },
  ];

  const education = [
    {
      number: "01",
      level: "BACHELOR'S DEGREE",
      institution:
        "Vignan's Foundation for Science, Technology and Research",
      course: "B.Tech in Computer Science and Engineering",
      location: "Guntur, Andhra Pradesh, India",
      duration: "2022 – 2026",
      score: "CGPA: 7.32 / 10",
    },
    {
      number: "02",
      level: "INTERMEDIATE",
      institution: "Sri Chaitanya Junior Kalashala",
      course: "Intermediate",
      location: "Khammam, India",
      duration: "2020 – 2022",
      score: "Marks: 659 / 1000",
    },
    {
      number: "03",
      level: "SECONDARY SCHOOL",
      institution: "Excellent Star High School",
      course: "Secondary School Certificate (SSC)",
      location: "Manuguru, Telangana, India",
      duration: "March 2020",
      score: "CGPA: 9.3 / 10",
    },
  ];

  const activities = [
    {
      number: "01",
      title: "Event Coordinator – NSS",
      description:
        "Coordinated Blood Donation Camp and Swachh Vignan activities.",
      icon: "♡",
    },
    {
      number: "02",
      title: "UEAC Section Coordinator",
      description:
        "Represented the department and coordinated academic activities.",
      icon: "✧",
    },
  ];

  return (
    <div className={`portfolio ${darkMode ? "dark" : "light"}`}>
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="ambient ambient-three"></div>

      {/* NAVBAR */}
      <header className="site-header">
        <div className="container navbar">
          <a href="#home" className="logo">
            <span className="logo-box">GT</span>
            <span className="logo-name">GADDAM TEJA SRI</span>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certifications</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <button
            className="theme-btn"
            onClick={() => setDarkMode((previous) => !previous)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? "☀" : "☾"}
          </button>
        </div>
      </header>

      <main>
        {/* HOME */}
        <section className="hero" id="home">
          <div className="container hero-content">
            <div className="hero-text">
              <div className="eyebrow">
                <span className="status-dot"></span>
                HELLO, I'M
              </div>

              <h1>
                GADDAM
                <br />
                <span className="gradient">TEJA SRI</span>
              </h1>

              <h2>Computer Science Engineer</h2>

              <p className="hero-description">
                Computer Science and Engineering graduate passionate about
                Python development, web technologies, machine learning and
                building practical software applications.
              </p>

              <div className="buttons">
                <a href="#projects" className="primary-btn">
                  Explore My Work <span>↗</span>
                </a>

                <a
                  href="/Gaddam%20Teja%20Sri(resume).pdf"
                  download="Gaddam Teja Sri(resume).pdf"
                  className="secondary-btn"
                >
                  Download Resume ↓
                </a>
              </div>

              <div className="socials">
                <a
                  href="https://www.linkedin.com/in/teja-sri-gaddam-20a03b273/"
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                >
                  in
                </a>

                <a
                  href="https://github.com/Tejasri0528"
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                >
                  GH
                </a>

                <a
                  href="mailto:tejasrichowdary0528@gmail.com"
                  title="Email"
                >
                  ✉
                </a>
              </div>
            </div>

            {/* ORBITAL DASHBOARD */}
            <div className="hero-visual">
              <div className="orbital-scene">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>
                <div className="orbit orbit-three"></div>
                <div className="orbit-glow"></div>

                <div className="dashboard-card">
                  <div className="dashboard-topbar">
                    <div className="window-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <span className="dashboard-label">PORTFOLIO / 2026</span>
                  </div>

                  <div className="dashboard-heading">
                    <div className="dashboard-code-icon">&lt;/&gt;</div>
                    <div>
                      <h3>BUILD · ANALYZE · CREATE</h3>
                      <p>Computer Science Engineer</p>
                    </div>
                  </div>

                  <div className="dashboard-divider"></div>

                  <div className="chart-area">
                    <div className="chart-grid-line"></div>
                    <div className="chart-grid-line"></div>
                    <div className="chart-grid-line"></div>

                    <div className="chart-bars">
                      <span style={{ "--bar-height": "38%" }}></span>
                      <span style={{ "--bar-height": "55%" }}></span>
                      <span style={{ "--bar-height": "46%" }}></span>
                      <span style={{ "--bar-height": "72%" }}></span>
                      <span style={{ "--bar-height": "60%" }}></span>
                      <span style={{ "--bar-height": "88%" }}></span>
                      <span style={{ "--bar-height": "68%" }}></span>
                    </div>
                  </div>

                  <div className="dashboard-bottom">
                    <span>
                      <i className="status-dot"></i> CREATIVE THINKING
                    </span>
                    <span>ALWAYS LEARNING ↗</span>
                  </div>
                </div>

                <div className="floating-tech floating-python">
                  <span className="floating-tech-icon">⌘</span>
                  <span>Python</span>
                </div>

                <div className="floating-tech floating-ml">
                  <span className="floating-tech-icon">✳</span>
                  <span>Machine Learning</span>
                </div>

                <div className="floating-tech floating-web">
                  <span className="floating-tech-icon">◎</span>
                  <span>Web Development</span>
                </div>

                <div className="orbit-node node-one"></div>
                <div className="orbit-node node-two"></div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">01 / ABOUT</span>
            </div>

            <div className="about-grid">
              <div className="glass-card about-main">
                <h3>
                  I am a Computer Science Engineering graduate with a
                  foundation in programming, machine learning, web development
                  and backend technologies.
                </h3>

                <p>
                  I completed my Bachelor of Technology in Computer Science
                  and Engineering at Vignan's Foundation for Science,
                  Technology and Research in 2026.
                </p>

                <p>
                  I have worked on projects involving machine learning,
                  Python development, backend systems and REST APIs.
                </p>

                <p>
                  I enjoy learning new technologies, solving problems and
                  building applications that address real-world challenges.
                </p>
              </div>

              <div className="about-info">
                <div className="glass-card info-card">
                  <span className="info-icon">⌘</span>
                  <div>
                    <span className="card-kicker">DEGREE</span>
                    <h3>B.Tech CSE</h3>
                    <p>
                      Vignan's Foundation for Science, Technology and Research
                    </p>
                    <span className="info-meta">2022 – 2026</span>
                  </div>
                </div>

                <div className="glass-card info-card">
                  <span className="info-icon">✦</span>
                  <div>
                    <span className="card-kicker">ACADEMIC SCORE</span>
                    <h3>7.32 / 10.0</h3>
                    <p>CGPA</p>
                  </div>
                </div>

                <div className="glass-card info-card">
                  <span className="info-icon">◎</span>
                  <div>
                    <span className="card-kicker">FIELD</span>
                    <h3>Computer Science and Engineering</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 SKILLS */}
        <section className="section" id="skills">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">02 / SKILLS</span>
              <h2>
                My technical <span className="gradient">toolkit.</span>
              </h2>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <article className="glass-card skill-card" key={skill.category}>
                  <div className="skill-card-top">
                    <span className="skill-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="skill-decoration">✧</span>
                  </div>

                  <h3>{skill.category}</h3>

                  <div className="skill-items">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 EXPERIENCE */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">03 / EXPERIENCE</span>
              <h2>
                Internships and <span className="gradient">training.</span>
              </h2>
            </div>

            <div className="experience-grid experience-list">
              {experiences.map((item) => (
                <article
                  className="glass-card experience-card"
                  key={item.number}
                >
                  <div className="experience-top">
                    <span className="project-number">{item.number}</span>
                    <span className="experience-date">{item.duration}</span>
                  </div>

                  <span className="card-kicker">{item.type}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>

                  <div className="project-tech-tags">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="experience-line"></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 PROJECTS */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">04 / PROJECTS</span>
              <h2>
                <span className="gradient">Projects</span>
              </h2>
              <p>A selection of my academic and development projects.</p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className="glass-card project-card"
                  key={project.number}
                >
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-icon">{project.icon}</span>
                  </div>

                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <span className="project-duration">{project.duration}</span>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech-tags">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View on GitHub <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 PUBLICATIONS */}
        <section className="section" id="publications">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">05 / PUBLICATIONS</span>
              <h2>
                Research <span className="gradient">publication.</span>
              </h2>
            </div>

            <article className="glass-card publication-card">
              <div className="publication-icon">✧</div>

              <div className="publication-content">
                <span className="card-kicker">RESEARCH PAPER</span>

                <h3>
                  Improved Multimodel Feature Integration for Diabetic
                  Retinopathy Severity Classification
                </h3>

                <p>
                  Research publication focused on integrating deep learning
                  features for diabetic retinopathy severity classification.
                </p>

                <a
                  href="https://link.springer.com/chapter/10.1007/978-981-96-7523-4_27"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  Read Publication <span>↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* 06 CERTIFICATIONS */}
        <section className="section" id="certifications">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">06 / CERTIFICATIONS</span>
              <h2>
                <span className="gradient">Certifications</span>
              </h2>
            </div>

            <div className="certification-grid">
              {certifications.map((cert, index) => (
                <article
                  className="glass-card certification-card"
                  key={cert.title}
                >
                  <span className="cert-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="cert-icon">✦</div>
                  <h3>{cert.title}</h3>
                  <p>{cert.provider}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 07 EDUCATION */}
        <section className="section" id="education">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">07 / EDUCATION</span>
              <h2>
                Academic <span className="gradient">background.</span>
              </h2>
            </div>

            <div className="education-timeline">
              {education.map((item) => (
                <article className="education-entry" key={item.number}>
                  <div className="education-marker">
                    <span></span>
                  </div>

                  <div className="education-content">
                    <span className="card-kicker">{item.level}</span>
                    <h3>{item.institution}</h3>
                    <p>{item.course}</p>
                    <p>{item.location}</p>
                  </div>

                  <div className="education-meta">
                    <span>{item.duration}</span>
                    <strong>{item.score}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 08 ACTIVITIES */}
        <section className="section" id="activities">
          <div className="container">
            <div className="section-heading">
              <span className="section-number">08 / ACTIVITIES</span>
              <h2>
                <span className="gradient">Activities.</span>
              </h2>
            </div>

            <div className="activity-grid">
              {activities.map((activity) => (
                <article
                  className="glass-card activity-card"
                  key={activity.number}
                >
                  <span className="activity-number">{activity.number}</span>
                  <span className="activity-icon">{activity.icon}</span>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 09 CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="glass-card contact-card">
              <div className="contact-content">
                <span className="section-number">09 / CONTACT</span>

                <h2>
                  Have an opportunity
                  <br />
                  <span className="gradient">worth discussing?</span>
                </h2>

                <p>Feel free to reach out through email or phone.</p>

                <a
                  href="mailto:tejasrichowdary0528@gmail.com"
                  className="primary-btn"
                >
                  Say Hello <span>↗</span>
                </a>
              </div>

              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">✉</span>
                  <div>
                    <span className="card-kicker">EMAIL</span>
                    <a href="mailto:tejasrichowdary0528@gmail.com">
                      tejasrichowdary0528@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">☎</span>
                  <div>
                    <span className="card-kicker">PHONE</span>
                    <a href="tel:+916303837719">+91 63038 37719</a>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">⌖</span>
                  <div>
                    <span className="card-kicker">LOCATION</span>
                    <p>Hyderabad, Telangana, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <a href="#home" className="footer-logo">
            GT.
          </a>
          <p>© 2026 Gaddam Teja Sri. All rights reserved.</p>
          <p>Designed with creativity · Built with React</p>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
