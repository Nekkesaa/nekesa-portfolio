import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      {/* Navigation (floating) */}
      <nav className={`navbar${menuOpen ? " is-open" : ""}`}>
        <a href="#home" className="logo" onClick={closeMenu}>
          <i>Nekesa.Ke</i>
          <span>.</span>
        </a>

        <div className="nav-links" id="nav-links">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          Let's connect
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Hero section */}
      <main id="home" className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            Computer Science student and software developer in training
          </p>

          <h1>
            Hello, I'm
            <br />
            Brailler Nekesa.
          </h1>

          <h2>
            Building ideas into
            <br />
            something meaningful.
          </h2>

          <p className="hero-description">
            I'm a Computer Science student learning to turn complex
            problems into practical software solutions. I enjoy exploring
            how technology works, building things that solve real
            problems, and growing with every project I take on.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              See my projects
            </a>

            <a href="#about" className="button button-secondary">
              About me
            </a>
          </div>

          <div className="hero-status">
            <span className="status-dot"></span>
            <span>Learning. Building. Growing.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <div className="photo-placeholder">
              <img
                src="/images/Brailler.jpeg"
                alt="Portrait of Brailler Nekesa"
                className="profile-photo"
              />
            </div>
          </div>
        </div>
      </main>

      {/* About section */}
      <section id="about" className="about-section">
        <h2>
          Curious by nature.
          <br />
          Developer in progress.
        </h2>

        <p className="section-description">
          My journey in Computer Science is about more than writing code.
          It's about understanding problems, learning how systems work,
          and creating solutions that are useful in the real world. I'm
          continuously developing my skills through coursework, personal
          projects, and hands-on experimentation.
        </p>
      </section>

      {/* Projects section */}
      <section id="projects" className="projects-section">
        <div className="section-heading">
          <h2>Featured projects</h2>
          <p>
            A selection of projects where I turn ideas into practical
            software solutions.
          </p>
        </div>

        <div className="projects-grid">
          {/* Featured project */}
          <article className="project-card featured-project">
            <div className="project-screenshot">
              <img
                src="/images/event-browse.png"
                alt="Event Reservation System showing available events"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span className="project-image-label">Featured</span>
            </div>

            <div className="project-content">
              <p className="project-type">Web application, ticketing</p>
              <h3>Event Reservation &amp; Ticketing System</h3>

              <p className="project-description">
                A web-based ticketing system that lets users discover
                events, create accounts, reserve available tickets, make
                payments through M-Pesa, and download their tickets. An
                administrative interface supports event and reservation
                management.
              </p>

              <div className="tech-stack">
                <span className="tech-tag">Python</span>
                <span className="tech-tag">MySQL</span>
                <span className="tech-tag">M-Pesa</span>
              </div>

              <p className="project-security">
                Built with attention to web application security,
                including work on OWASP Top 10 risks.
              </p>

              <div className="project-links">
                <span className="project-link-placeholder">
                  Completed project
                </span>
              </div>
            </div>
          </article>

          {/* Project two */}
          <article className="project-card">
            <div className="project-screenshot">
              <img
                src="/images/grci.png"
                alt="GRCI church project interface"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="project-content">
              <p className="project-type">Web application, church</p>
              <h3>GRCI</h3>

              <p className="project-description">
                A team-built web application for a church, developed with
                Django and managed through a shared Git workflow with
                branches, code review and automated checks on every
                change.
              </p>

              <div className="tech-stack">
                <span className="tech-tag">Python</span>
                <span className="tech-tag">Django</span>
                <span className="tech-tag">Git</span>
                <span className="tech-tag">GitHub Actions</span>
              </div>

              <div className="project-links">
                <span className="project-link-placeholder">
                  Team project
                </span>
              </div>
            </div>
          </article>

          {/* Project three */}
          <article className="project-card">
            <div className="project-screenshot">
              <img
                src="/images/edga-security.png"
                alt="Edga Security Systems website homepage"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="project-content">
              <p className="project-type">Website, security company</p>
              <h3>Edga Security Systems</h3>

              <p className="project-description">
                A website for a security company that presents its
                services and lets visitors request a quote through a form
                that sends the enquiry by email.
              </p>

              <div className="tech-stack">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">Vite</span>
              </div>

              <div className="project-links">
                <span className="project-link-placeholder">In progress</span>
              </div>
            </div>
          </article>
        </div>

        <p className="projects-note">Always learning, always building.</p>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-heading">
          <h2>Technical skills</h2>
          <p>
            The few technologies I'm focusing on right now, and how far
            along I am with each.
          </p>
        </div>

        <div className="skills-grid">
          <article className="skill-card">
            <h3>Web development</h3>
            <p className="skill-description">
              Building and styling responsive web pages.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-strong">HTML</span>
              <span className="skill-tag skill-strong">CSS</span>
              <span className="skill-tag skill-learning">JavaScript</span>
              <span className="skill-tag skill-learning">React</span>
            </div>
          </article>

          <article className="skill-card">
            <h3>Backend</h3>
            <p className="skill-description">
              The logic and data handling behind applications.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-learning">Python</span>
              <span className="skill-tag skill-learning">Flask</span>
              <span className="skill-tag skill-coursework">C#</span>
              <span className="skill-tag skill-coursework">.NET</span>
            </div>
          </article>

          <article className="skill-card">
            <h3>Databases and tools</h3>
            <p className="skill-description">
              Relational databases and version control.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-strong">SQL</span>
              <span className="skill-tag skill-strong">MySQL</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
            </div>
          </article>
        </div>

        <div className="skills-legend">
          <span>
            <i className="legend-dot dot-strong"></i> Comfortable
          </span>
          <span>
            <i className="legend-dot dot-learning"></i> Learning
          </span>
          <span>
            <i className="legend-dot dot-coursework"></i> Coursework
          </span>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education-section">
        <div className="section-heading">
          <h2>Education</h2>
          <p>
            Building my foundation in information technology and growing
            my knowledge of computer science.
          </p>
        </div>

        <div className="education-list">
          <article className="education-card">
            <div className="education-meta">
              <p className="education-status is-current">In progress</p>
              <p className="education-date">2024 – 2027</p>
            </div>

            <div className="education-content">
              <h3>Bachelor's Degree in Computer Science</h3>
              <p className="education-institution">
                The Catholic University of Eastern Africa (CUEA)
              </p>
              <p className="education-description">
                Developing my knowledge of software development, computing
                principles, and problem-solving.
              </p>
            </div>
          </article>

          <article className="education-card">
            <div className="education-meta">
              <p className="education-status">Completed</p>
              <p className="education-date">2020 – 2022</p>
            </div>

            <div className="education-content">
              <h3>Diploma in Information Technology</h3>
              <p className="education-institution">
                Co-operative University of Kenya
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* CV Download Section */}
      <section className="cv-section">
        <div className="cv-content">
          <h2>Want to know more?</h2>
          <p>
            Interested in my background and experience? My CV is
            available to download here.
          </p>

          <a
            href="/Nekesa.pdf"
            download="Nekesa-CV.pdf"
            className="button button-primary"
          >
            Download CV
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-heading contact-heading">
          <h2>Get in touch</h2>
          <p>
            Have an opportunity, a project idea, or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-card">
          <h3>Let's start a conversation</h3>
          <p>
            I'm open to learning opportunities, collaborations, and
            opportunities to grow as a software developer.
          </p>

          <a
            href="mailto:braillernekesa29@gmail.com"
            className="contact-email"
          >
            Email me
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/Nekkesaa"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/braillerwanjala"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <a href="#home" className="footer-brand">
          Nekesa<span>.</span>
        </a>

        <p>Learning, building, and growing one project at a time.</p>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Nekesa. Built with care.</p>
          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;