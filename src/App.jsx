import React, { useEffect, useState } from "react";
import {
  siGithub,
  siLeetcode,
  siCodechef,
  siGeeksforgeeks,
} from "simple-icons";
import portraitImage from "../shekhar-photo.png";
import resumeUrl from "../shekhar-resume.pdf?url";

const projects = [
  {
    number: "01",
    category: "COMPUTER VISION · BROWSER-BASED",
    name: "Drowsiness Alert",
    description: "Spots signs of drowsiness in real time and sounds an alert—all in the browser.",
    tags: ["JavaScript", "Facial landmarks"],
    metric: "30+ FPS",
    theme: "vision",
    symbol: "◉",
    caption: "SIGNAL DETECTED",
    links: [
      { label: "GitHub", href: "https://github.com/rishabh-dubey-8769/sleep-alert" },
      { label: "Live demo", href: "https://sleep-alert.onrender.com/" },
    ],
  },
  {
    number: "02",
    category: "EDTECH · COMMUNITY",
    name: "Resource Hub",
    description: "Academic resources in one place, so NIT Patna students can find and share what they need.",
    tags: ["Node.js", "PostgreSQL"],
    metric: "10+ departments",
    theme: "resource",
    caption: "KNOWLEDGE CONNECTED",
    links: [
      { label: "GitHub", href: "https://github.com/rishabh-dubey-8769/nitp-free-content-com" },
      { label: "Live demo", href: "https://nitp-free-resources-com-8t1w.onrender.com" },
    ],
  },
  {
    number: "03",
    category: "SALON DISCOVERY · QUEUE BOOKING",
    name: "SalonFlow",
    description: "Find nearby salons, book services, and track live queue estimates with standard FIFO or express priority.",
    tags: ["React", "Express", "MongoDB"],
    metric: "FIFO + EXPRESS",
    theme: "salon",
    symbol: "✂",
    caption: "BOOK YOUR NEXT VISIT",
    links: [
      { label: "GitHub", href: "https://github.com/rishabh-dubey-8769/salon" },
      { label: "Live demo", href: "https://booksalon.onrender.com/#home" },
    ],
  },
];

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sudhanshu-shekhar-32798328a/", color: "#0A66C2" },
  { label: "GitHub", href: "https://github.com/rishabh-dubey-8769", icon: siGithub, color: "#F0F6FC" },
  { label: "LeetCode", href: "https://leetcode.com/u/sudhanshushekhar_2005/", icon: siLeetcode, color: "#FFA116" },
  { label: "CodeChef", href: "https://www.codechef.com/users/sudhanshu_2005", icon: siCodechef, color: "#B98B63" },
  { label: "Codeforces", href: "https://codeforces.com/profile/sudhanshus.ug23.ee", logo: "codeforces", color: "#1F8ACB" },
  { label: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/sudhanshushekhar2005", icon: siGeeksforgeeks, color: "#2F8D46" },
];

function ProfileIcon({ profile }) {
  if (profile.logo === "codeforces") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <rect x="0" y="7.5" width="6" height="13.5" rx="1.5" fill="#F6C445" />
        <rect x="9" y="3" width="6" height="18" rx="1.5" fill="#2486C8" />
        <rect x="18" y="10.5" width="6" height="10.5" rx="1.5" fill="#D93445" />
      </svg>
    );
  }

  if (profile.icon) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d={profile.icon.path} />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3 3.6A.6.6 0 0 1 3.6 3h16.8a.6.6 0 0 1 .6.6v16.8a.6.6 0 0 1-.6.6H3.6a.6.6 0 0 1-.6-.6V3.6Z" fill="currentColor" />
      <path d="M7.4 10h2.3v7.4H7.4V10Zm1.15-1.02a1.34 1.34 0 1 1 0-2.68 1.34 1.34 0 0 1 0 2.68ZM11 10h2.2v1.01h.03c.31-.59 1.06-1.21 2.18-1.21 2.33 0 2.76 1.53 2.76 3.52v4.08h-2.3v-3.62c0-.86-.02-1.97-1.2-1.97s-1.38.93-1.38 1.9v3.69H11V10Z" fill="#fff" />
    </svg>
  );
}

const skillGroups = [
  {
    title: "Programming",
    category: "LANGUAGES",
    description: "From first principles to production code.",
    glyph: "</>",
    theme: "language",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Web & APIs",
    category: "PRODUCT ENGINEERING",
    description: "Interfaces, services, and everything between.",
    glyph: "⌘",
    theme: "web",
    skills: ["React", "Next.js", "Node.js", "Express", "REST APIs", "Tailwind"],
  },
  {
    title: "Data & Cloud",
    category: "SYSTEMS",
    description: "Reliable data, thoughtfully deployed.",
    glyph: "◈",
    theme: "data",
    skills: ["MongoDB", "MySQL", "AWS", "Azure", "Render", "Vercel"],
  },
  {
    title: "Computer Science",
    category: "CORE FOUNDATIONS",
    description: "The fundamentals behind good software.",
    glyph: "∞",
    theme: "core",
    skills: ["DSA", "OOP", "DBMS", "Operating systems", "Networks"],
  },
];

const education = [
  {
    period: "APR 2021 · COMPLETED",
    level: "Class 10",
    program: "High School · CBSE",
    institution: "Vivekanand Mission School",
    location: "Daudnagar, India",
    result: "90%",
    status: "COMPLETED",
    marker: "01",
  },
  {
    period: "APR 2023 · COMPLETED",
    level: "Class 12",
    program: "Senior Secondary · CBSE",
    institution: "Sun Shine Res Pub School",
    location: "Patna, India",
    result: "80.6%",
    status: "COMPLETED",
    marker: "02",
  },
  {
    period: "AUG 2023 — MAY 2027",
    level: "B.Tech",
    program: "Electrical Engineering",
    institution: "National Institute of Technology Patna",
    location: "Patna, India",
    result: "7.7 / 10.0",
    status: "IN PROGRESS",
    marker: "03",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const cardTiltTimers = new WeakMap();

function beginCardTilt(event) {
  if (event.pointerType !== "mouse") return;

  const card = event.currentTarget;
  clearTimeout(cardTiltTimers.get(card));
  card.classList.remove("is-tilting");
  card.style.setProperty("--tilt-x", "0deg");
  card.style.setProperty("--tilt-y", "0deg");
  cardTiltTimers.set(card, setTimeout(() => {
    if (card.isConnected) card.classList.add("is-tilting");
    cardTiltTimers.delete(card);
  }, 220));
}

function updateCardTilt(event) {
  if (event.pointerType !== "mouse") return;

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;

  card.style.setProperty("--tilt-x", `${((0.5 - y) * 10).toFixed(2)}deg`);
  card.style.setProperty("--tilt-y", `${((x - 0.5) * 10).toFixed(2)}deg`);
  card.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
  card.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
}

function resetCardTilt(event) {
  const card = event.currentTarget;
  clearTimeout(cardTiltTimers.get(card));
  cardTiltTimers.delete(card);
  card.classList.remove("is-tilting");
  ["--tilt-x", "--tilt-y", "--glare-x", "--glare-y"].forEach((property) => {
    card.style.removeProperty(property);
  });
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const favicon = document.querySelector('link[rel="icon"]') || document.createElement("link");
    const image = new Image();

    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.sizes = "64x64";
    image.onload = () => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext("2d");

      if (!context) {
        console.error("Could not create the profile favicon: canvas is unavailable.");
        return;
      }

      const scale = Math.max(size / image.naturalWidth, size / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;

      context.save();
      context.beginPath();
      context.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
      context.clip();
      context.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
      context.restore();
      context.beginPath();
      context.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
      context.strokeStyle = "#dec17b";
      context.lineWidth = 2;
      context.stroke();

      favicon.href = canvas.toDataURL("image/png");
      if (!favicon.isConnected) document.head.appendChild(favicon);
    };
    image.onerror = () => {
      console.error("Could not load the profile photo for the site icon.", portraitImage);
    };
    image.src = portraitImage;

    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sudhanshu Shekhar, home">
          <img className="brand-photo" src={portraitImage} alt="" />
          <span>Sudhanshu<span className="brand-light"> Shekhar</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s connect <ArrowIcon /></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero page-shell">
          <div className="hero-copy reveal">
            <div className="status-pill"><span /> OPEN TO WHAT’S NEXT</div>
            <p className="hero-kicker">DEVELOPER <i>✳</i> NIT PATNA, INDIA</p>
            <h1>Ideas worth<br /><span>building.</span></h1>
            <p className="hero-intro">I’m Sudhanshu, an Electrical Engineering student at NIT Patna. I turn curious ideas into software people love to use.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button--ghost" href={resumeUrl} target="_blank" rel="noreferrer">View resume <ArrowIcon /></a>
            </div>
            <div className="hero-stats">
              <div><strong>03</strong><span>PRODUCTS SHIPPED</span></div>
              <div><strong>950<span>+</span></strong><span>PROBLEMS SOLVED</span></div>
              <div><strong>254</strong><span>CONTEST RANK</span></div>
            </div>
            <div className="profile-links" aria-label="Social and coding profiles">
              {profiles.map((profile, index) => (
                <a href={profile.href} key={profile.label} target="_blank" rel="noreferrer" style={{ "--link-index": index, "--brand-color": profile.color }}>
                  <span className="profile-icon"><ProfileIcon profile={profile} /></span>
                  <span className="profile-label">{profile.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-portrait reveal">
            <div className="portrait-glow" />
            <div className="portrait-ring portrait-ring--one" />
            <div className="portrait-ring portrait-ring--two" />
            <div className="portrait-image">
              <img src={portraitImage} alt="Sudhanshu Shekhar" />
            </div>
            <div className="portrait-nameplate">
              <span>ELECTRICAL ENGINEERING · NIT PATNA</span>
              <strong>Sudhanshu Shekhar</strong>
            </div>
            <div className="floating-chip floating-chip--tag"><span className="tag-spark">✦</span> BUILT WITH PURPOSE</div>
            <div className="orbit-dot orbit-dot--one" />
            <div className="orbit-dot orbit-dot--two" />
          </div>
          <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="section-label reveal"><span>01</span> THE PERSON BEHIND THE PROJECTS</div>
          <div className="about-content reveal">
            <div>
              <p className="eyebrow">CURIOUS BY NATURE. BUILDER BY CHOICE.</p>
              <h2>Curiosity first.<br /><span>Impact always.</span></h2>
            </div>
            <div className="about-copy">
              <p>I study Electrical Engineering at NIT Patna and build software that solves real problems. From campus tools to real-time vision, I love making complex ideas feel simple.</p>
              <div className="about-tags"><span>📍 Patna, India</span><span>🎓 Class of 2027</span><span>⚡ Always building</span></div>
            </div>
          </div>
          <div className="education-archive" id="education">
            <div className="education-heading reveal">
              <div>
                <p className="eyebrow">A RECORD OF GROWTH</p>
                <h3>My academic <span>achievements.</span></h3>
              </div>
              <span className="education-heading__seal">ACADEMIC<br />ARCHIVE · 2021—27</span>
            </div>
            <div className="education-path" aria-label="Education history, from Class 10 through B.Tech">
              {education.map((item, index) => (
                <article
                  className={`education-step education-step--${index % 2 === 0 ? "left" : "right"} reveal`}
                  key={item.marker}
                  style={{ "--education-index": index }}
                >
                  <div className="education-card">
                    <div className="education-card__top">
                      <span>RECORD {item.marker}</span>
                      <span>{item.period}</span>
                    </div>
                    <div className="education-card__main">
                      <div>
                        <h4>{item.level}</h4>
                        <p className="education-card__program">{item.program}</p>
                        <p className="education-card__school">{item.institution}<span>{item.location}</span></p>
                      </div>
                      <div className="education-card__result">
                        <strong>{item.result}</strong>
                        <span>{item.status === "IN PROGRESS" ? "CURRENT CGPA" : "FINAL SCORE"}</span>
                      </div>
                    </div>
                  </div>
                  <span className="education-node" aria-hidden="true"><span>{item.marker}</span></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-top reveal">
            <div><div className="section-label"><span>02</span> SELECTED PROJECTS</div><h2>Ideas into <span>impact.</span></h2></div>
            <p>Thoughtful builds, made for real people.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card project-card--${project.theme} reveal`}
                key={project.number}
                style={{ "--card-index": index }}
                onPointerEnter={beginCardTilt}
                onPointerMove={updateCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <div className="project-card-top">
                  <span>PROJECT {project.number}</span>
                  <a
                    className="project-arrow"
                    href={project.links.find((link) => link.label === "Live demo").href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name} live demo`}
                  >
                    <ArrowIcon />
                  </a>
                </div>
                <div className="project-art" aria-hidden="true">
                  <div className="art-glow" />
                  <div className="art-orbit art-orbit--one" />
                  <div className="art-orbit art-orbit--two" />
                  <span className="art-symbol">
                    {project.theme === "resource" ? (
                      <svg className="art-symbol-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M32 20.5c-5.3-5.5-13-7.5-22-6.8v35c8.8-.6 16.4 1.3 22 6.3 5.6-5 13.2-6.9 22-6.3v-35c-9-.7-16.7 1.3-22 6.8Z" />
                        <path d="M32 20.5V55m-14-26h7m-7 7h7m14-7h7m-7 7h7" />
                      </svg>
                    ) : project.symbol}
                  </span>
                  <span className="art-spark art-spark--one">✦</span>
                  <span className="art-spark art-spark--two">✳</span>
                  <span className="art-caption">{project.caption}</span>
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-actions">
                      <strong>{project.metric}</strong>
                      {project.links.map((link) => (
                        <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                          <span className="project-link-icon">
                            {link.label === "GitHub" ? (
                              <svg aria-hidden="true" viewBox="0 0 24 24"><path d={siGithub.path} /></svg>
                            ) : <ArrowIcon />}
                          </span>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <div className="section-label reveal"><span>03</span> MY TOOLKIT</div>
          <div className="skills-intro reveal">
            <div><p className="eyebrow">A TOOL FOR EVERY KIND OF PROBLEM</p><h2>Built on range.<br /><span>Grounded in craft.</span></h2></div>
            <p>Languages, products, systems, and the fundamentals that bring them together.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article
                className={`skill-card skill-card--${group.theme} reveal`}
                key={group.title}
                style={{ "--card-index": index }}
                onPointerEnter={beginCardTilt}
                onPointerMove={updateCardTilt}
                onPointerLeave={resetCardTilt}
              >
                <div className="skill-card__top">
                  <span className="skill-card__glyph">{group.glyph}</span>
                  <span className="skill-card__index">0{index + 1} / 04</span>
                </div>
                <span className="skill-card__category">{group.category}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-card__tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="wins-section section-shell">
          <div className="section-top reveal">
            <div><div className="section-label"><span>04</span> MILESTONES SO FAR</div><h2>Built on <span>curiosity.</span></h2></div>
          </div>
          <div className="wins-grid reveal">
            <article className="win-card win-card--violet" onPointerEnter={beginCardTilt} onPointerMove={updateCardTilt} onPointerLeave={resetCardTilt}><span>01 / COMPETITIVE PROGRAMMING</span><strong>Knight <i>1880</i></strong><p>LeetCode peak rating</p><div className="win-decoration">♞</div></article>
            <article className="win-card win-card--cyan" onPointerEnter={beginCardTilt} onPointerMove={updateCardTilt} onPointerLeave={resetCardTilt}><span>02 / CAMPUS LEADERSHIP</span><strong>Club <i>Captain</i></strong><p>HackSlash + Incubation Centre</p><div className="win-decoration">✳</div></article>
            <article className="win-card win-card--orange" onPointerEnter={beginCardTilt} onPointerMove={updateCardTilt} onPointerLeave={resetCardTilt}><span>03 / NPTEL CERTIFICATIONS</span><strong>100<i>%</i></strong><p>Conservation Economics</p><div className="win-decoration">✦</div></article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card reveal">
            <div className="contact-orb contact-orb--one" />
            <div className="contact-orb contact-orb--two" />
            <div className="contact-content">
              <p className="eyebrow">GOT A GOOD IDEA?</p>
              <h2>Have an idea?<br /><span>Let’s build it.</span></h2>
              <a className="button button--light" href="mailto:shekharsudhanshunitp@gmail.com">Say hello <ArrowIcon /></a>
            </div>
            <div className="contact-email">
              <span>EMAIL OR CALL</span>
              <a href="mailto:shekharsudhanshunitp@gmail.com">shekharsudhanshunitp@gmail.com</a>
              <a href="tel:+917667493568">+91 76674 93568</a>
            </div>
            <div className="contact-star">✦</div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="brand" href="#home"><img className="brand-photo" src={portraitImage} alt="" /><span>Sudhanshu<span className="brand-light"> Shekhar</span></span></a>
        <span>© {new Date().getFullYear()} · BUILT WITH CURIOSITY</span>
        <a className="footer-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

export default App;
