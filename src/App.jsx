import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <i>Nekesa.Ke</i>
          <span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          Let's connect
        </a>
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
                src="/images/agrostock.png"
                alt="AGROSTOCK application interface"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="project-content">
              <p className="project-type">Desktop or web application</p>
              <h3>AGROSTOCK</h3>

              <p className="project-description">
                An agriculture-focused inventory management project built
                to support the organization and tracking of stock.
              </p>

              <div className="tech-stack">
                <span className="tech-tag">C#</span>
                <span className="tech-tag">.NET</span>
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
            Technologies I'm working with, building on, and continuing to
            explore as I grow as a software developer.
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
            <h3>Programming languages</h3>
            <p className="skill-description">
              Developing programming and problem-solving skills.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-learning">Python</span>
              <span className="skill-tag skill-learning">Java</span>
              <span className="skill-tag skill-coursework">C#</span>
            </div>
          </article>

          <article className="skill-card">
            <h3>Databases</h3>
            <p className="skill-description">
              Working with relational databases and SQL queries.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-strong">SQL</span>
              <span className="skill-tag skill-strong">MySQL</span>
            </div>
          </article>

          <article className="skill-card">
            <h3>Frameworks &amp; platforms</h3>
            <p className="skill-description">
              Exploring tools for backend and application development.
            </p>
            <div className="skill-tags">
              <span className="skill-tag skill-learning">Flask</span>
              <span className="skill-tag skill-learning">Django</span>
              <span className="skill-tag skill-coursework">.NET</span>
            </div>
          </article>

          <article className="skill-card">
            <h3>Development tools</h3>
            <p className="skill-description">
              Tools I use to write, manage, and run code.
            </p>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">VS Code</span>
              <span className="skill-tag">NetBeans</span>
              <span className="skill-tag">Visual Studio</span>
              <span className="skill-tag">XAMPP</span>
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