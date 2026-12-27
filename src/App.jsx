const skillGroups = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'SQL', 'Java', 'JavaScript (Learning)']
  },
  {
    category: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'Microsoft Excel', 'Jupyter Notebook']
  },
  {
    category: 'Machine Learning & Visualization',
    skills: ['Scikit-learn', 'Matplotlib']
  },
  {
    category: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'JavaFX']
  }
]

const projects = [
  {
    category: 'Data Analytics · My First Project',
    title: 'Budget & Expense Analytics Dashboard',
    description:
      'My first data analytics project: an interactive dashboard for exploring income, expenses, cash flow, savings, and spending patterns. Includes colorful charts, CSV import, interactive filters, and Excel reporting using synthetic sample data.',
    technologies: [
      'Python',
      'Pandas',
      'Excel',
      'JavaScript',
      'Data Visualization'
    ],
    demo: 'https://kingbruce20.github.io/budget-expense-analytics/',
    source: 'https://github.com/Kingbruce20/budget-expense-analytics'
  },
   {
    category: 'Machine Learning',
    title: 'CineMatch — Movie Recommendation System',
    description:
      'My first machine learning project: an interactive movie recommendation system using TF-IDF, cosine similarity, and TMDB API integration. Tested with 3,000 movies, with personalized recommendations, movie posters, and audience ratings. The public demo includes 48 curated movies.',
    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Machine Learning',
      'TMDB API'
    ],
    demo: 'https://kingbruce20.github.io/movie-recommendation-system/',
    source: 'https://github.com/Kingbruce20/movie-recommendation-system'
  },
  {
  category: 'Software Development',
  title: 'Bosea App — Peer-to-Peer Loan Management',
  description:
    'An educational loan management application featuring loan creation, repayment tracking, interactive charts, status filtering, and persistent SQLite storage. Includes a JavaFX desktop application and an interactive browser demo using fictional data.',
  technologies: [
    'Java',
    'JavaFX',
    'SQLite',
    'Maven',
    'JavaScript',
    'GUI Development'
  ],
  demo: 'https://kingbruce20.github.io/bosea-app/',
  source: 'https://github.com/Kingbruce20/bosea-app'
}
]

const experience = [
  {
    role: 'Student Technology Assistant',
    company: 'Harry S Truman College',
    location: 'Chicago, Illinois',
    period: 'September 2025 – Present',
    responsibilities: [
      'Provide technical support to students, faculty, and staff across campus technology facilities.',
      'Troubleshoot hardware, software, and network connectivity issues.',
      'Assist with maintaining laboratory computers, gaming systems, and digital resources.',
      'Collaborate with IT management on daily operations and special projects.'
    ],
    skills: [
      'IT Support',
      'Troubleshooting',
      'Technical Operations'
    ]
  },
  {
    role: 'Operations & Sales Analytics Assistant',
    company: 'Royal Gardens',
    location: 'Ghana',
    period: '2020 – 2024',
    responsibilities: [
      'Analyzed daily sales data in Excel to identify customer demand and purchasing patterns.',
      'Used historical sales trends and sporting event schedules to inform demand forecasts.',
      'Maintained sales, cash, and inventory records to support business decisions.',
      'Assisted with inventory planning and operational efficiency.'
    ],
    skills: [
      'Excel',
      'Business Analytics',
      'Demand Forecasting'
    ]
  }
]

const certifications = [
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    year: '2026',
    description:
      'Data cleaning, data analysis, visualization, spreadsheets and SQL.'
  },
  {
    name: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn',
    year: '2026',
    description:
      'Generative AI fundamentals, responsible AI and practical applications.'
  }
]

function App() {
  const github = 'https://github.com/Kingbruce20'
  const linkedin = 'https://www.linkedin.com/in/1michaelansah'

  const resume = `${import.meta.env.BASE_URL}Michael_Ansah_Resume.pdf`

  return (
    <>
      {/* NAVIGATION */}

      <header className="navbar">
        <a
          href="#home"
          className="logo"
          aria-label="Michael Ansah Home"
        >
          MA<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>

        {/* HOME */}

        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              Hello, I'm Michael Ansah
            </p>

            <h1>
              Turning data into <br />
              <span>meaningful solutions.</span>
            </h1>

            <p className="description">
              Aspiring Data Scientist with interests in
              artificial intelligence, machine learning,
              software development, and solving real-world
              problems through data.
            </p>

            <p className="location">
              Based in Chicago, Illinois
            </p>

            <div className="actions">
              <a
                href="#projects"
                className="btn primary"
              >
                View My Projects
              </a>

              <a
                href={resume}
                download
                className="btn secondary"
              >
                Download Résumé
              </a>
            </div>

            <div className="social-links">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-frame">
              <img
                src={`${import.meta.env.BASE_URL}icard_photo.jpeg`}
                alt="Professional portrait of Michael Ansah"
                className="profile-image"
                width="1000"
                height="1000"
                fetchPriority="high"
              />
            </div>

            <div className="profile-caption">
              <h3>Michael Ansah</h3>
              <p>Data Science | Computer Science</p>
            </div>
          </div>
        </section>

        {/* ABOUT ME */}

        <section id="about" className="section">
          <h2>About Me</h2>

          <div className="about-grid">
            <div>
              <p>
                I'm Michael Ansah, an incoming Data Science
                student at the University of Illinois Chicago,
                pursuing a minor in Computer Science.
              </p>

              <p>
                My background combines business analytics,
                technical support, and software development.
                I enjoy using data to uncover insights,
                solve complex problems, and support
                informed decision-making.
              </p>

              <p>
                I'm particularly interested in artificial
                intelligence, machine learning, predictive
                analytics, and developing practical
                technology solutions.
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>3×</h3>
                <span>Presidential Scholar</span>
              </div>

              <div className="stat-card">
                <h3>2</h3>
                <span>Professional Certifications</span>
              </div>

              <div className="stat-card">
                <h3>2029</h3>
                <span>Expected Graduation</span>
              </div>

              <div className="stat-card">
                <h3>IT</h3>
                <span>Technical Support Experience</span>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}

        <section id="education" className="section">
          <h2>Education</h2>

          <div className="education-grid">
            <article className="education-card">
              <span className="period">
                January 2027 – Expected 2029
              </span>

              <h3>University of Illinois Chicago</h3>

              <p>Bachelor of Science in Data Science</p>

              <p>Minor in Computer Science</p>

              <span className="tag">
                Incoming Transfer Student
              </span>
            </article>

            <article className="education-card">
              <span className="period">
                2024 – 2026
              </span>

              <h3>Harry S Truman College</h3>

              <p>Data Science Coursework</p>

              <div className="tags">
                <span className="tag">
                  3× Presidential Scholar
                </span>

                <span className="tag">
                  Dean's List
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}

        <section id="skills" className="section">
          <h2>Technical Skills</h2>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article
                className="skill-card"
                key={group.category}
              >
                <h3>{group.category}</h3>

                <div className="tags">
                  {group.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FEATURED PROJECTS */}

        <section id="projects" className="section">
          <h2>Featured Projects</h2>

          <p className="section-description">
            A selection of my work in data analytics,
            machine learning, and software development.
          </p>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.title}
              >
                <div className="project-category">
                  {project.category}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tags">
                  {project.technologies.map((technology) => (
                    <span
                      className="skill-tag"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {(project.demo || project.source) && (
                  <div className="actions">

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn primary"
                        aria-label={`Live demo of ${project.title} (opens in a new tab)`}
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {project.source && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn secondary"
                        aria-label={`Source code for ${project.title} (opens in a new tab)`}
                      >
                        View Code ↗
                      </a>
                    )}

                  </div>
                )}

              </article>
            ))}
          </div>

          <div className="projects-action">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              Visit My GitHub ↗
            </a>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}

        <section id="experience" className="section">
          <h2>Professional Experience</h2>

          <div className="experience-list">
            {experience.map((job) => (
              <article
                className="experience-card"
                key={job.role}
              >
                <span className="timeline-dot"></span>

                <div className="job-header">
                  <div>
                    <h3>{job.role}</h3>

                    <p className="company">
                      {job.company}
                    </p>

                    <p className="job-location">
                      {job.location}
                    </p>
                  </div>

                  <span className="period">
                    {job.period}
                  </span>
                </div>

                <ul className="responsibilities">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="tags">
                  {job.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}

        <section id="certifications" className="section">
          <h2>Certifications & Achievements</h2>

          <div className="certifications-grid">
            {certifications.map((certificate) => (
              <article
                className="certification-card"
                key={certificate.name}
              >
                <span className="period">
                  {certificate.issuer} · {certificate.year}
                </span>

                <h3>{certificate.name}</h3>

                <p>{certificate.description}</p>
              </article>
            ))}
          </div>

          <div className="academic-honors">
            <h3>Academic Honors</h3>

            <div className="tags">
              <span className="tag">
                Presidential Scholar — May 2025
              </span>

              <span className="tag">
                Presidential Scholar — December 2025
              </span>

              <span className="tag">
                Presidential Scholar — May 2026
              </span>

              <span className="tag">
                Dean's List
              </span>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section
          id="contact"
          className="section contact-section"
        >
          <h2>Let's Connect</h2>

          <p>
            I'm interested in internship opportunities,
            research, collaborative projects, and professional
            connections in data science, analytics,
            artificial intelligence, and technology.
          </p>

          <div className="contact-actions">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
            >
              Connect on LinkedIn ↗
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              Explore My GitHub ↗
            </a>

            <a
              href={resume}
              download
              className="btn secondary"
            >
              Download Résumé
            </a>
          </div>

          <p className="contact-location">
            Chicago, Illinois, United States
          </p>
        </section>

      </main>

      {/* FOOTER */}

      <footer>
        <p>
          © {new Date().getFullYear()} Michael Ansah
        </p>

        <div className="footer-links">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="#home">
            Back to Top ↑
          </a>
        </div>
      </footer>
    </>
  )
}

export default App