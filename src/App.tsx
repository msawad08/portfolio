import { useState } from "react";
import CaseStudyExplorer from "./components/CaseStudyExplorer";
import { caseStudies } from "./content/case-studies";
import "./App.css";

const resumePdfUrl = import.meta.env.VITE_RESUME_URL?.trim();
const resumeUrl = resumePdfUrl || "#resume";

const [featuredStudy, ...otherStudies] = caseStudies;

function App() {
  const [activeCaseId, setActiveCaseId] = useState(featuredStudy.id);

  const exploreCase = (caseId: string) => {
    setActiveCaseId(caseId);
    const heading = document.getElementById("explorer-title");
    heading?.focus({ preventScroll: true });
    heading?.closest("section")?.scrollIntoView();
  };

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Mohammed Sawad home">
          <span className="wordmark-mark">MS</span>
          <span>Mohammed Sawad</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#approach">Architecture</a>
          <a href="#about">About</a>
          <a href={resumeUrl}>Resume</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="header-link"
          href="https://github.com/msawad08"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="top">
        <section className="hero content-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Software architect &amp; lead engineer</p>
            <h1 id="hero-title">
              I build software for <em>AI and real-time 3D.</em>
            </h1>
            <p className="hero-summary">
              I’m Mohammed Sawad, a lead engineer working across browser tools,
              AI workflows, and cloud rendering infrastructure.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View selected work <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-outline" href={resumeUrl}>
                {resumePdfUrl ? "View resume (PDF)" : "View resume"}
              </a>
            </div>
          </div>
          <figure className="hero-visual">
            <figcaption>How a browser session reaches Unreal Engine</figcaption>
            <ol className="render-flow">
              <li>
                <strong>Configure the scene</strong>
                <span>React web app</span>
              </li>
              <li>
                <strong>Connect to a cloud session</strong>
                <span>AWS · WebRTC</span>
              </li>
              <li>
                <strong>Stream the render back</strong>
                <span>Unreal Pixel Streaming</span>
              </li>
            </ol>
            <button
              className="text-action"
              type="button"
              onClick={() => exploreCase(featuredStudy.id)}
            >
              Explore the rendering system <span aria-hidden="true">↗</span>
            </button>
          </figure>
        </section>

        <section
          className="work-section section-pad"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="content-width">
            <div className="section-heading">
              <h2 id="work-title">Selected work</h2>
            </div>
            <article className="featured-project">
              <div>
                <p className="project-type">{featuredStudy.type}</p>
                <h3>{featuredStudy.title}</h3>
                <p>{featuredStudy.summary}</p>
                <p>
                  I led technical direction across the web platform, AI
                  orchestration, and cloud rendering infrastructure.
                </p>
                <button
                  className="text-action"
                  type="button"
                  onClick={() => exploreCase(featuredStudy.id)}
                >
                  Read the case study <span aria-hidden="true">↗</span>
                </button>
              </div>
              <dl className="featured-outcome">
                <dt>{featuredStudy.outcomes[0].label}</dt>
                <dd>{featuredStudy.outcomes[0].value}</dd>
              </dl>
            </article>
            <div className="project-list">
              {otherStudies.map((study) => {
                const outcome = study.outcomes[0];

                return (
                  <article className="project-row" key={study.id}>
                    <div className="project-main">
                      <h3>{study.title}</h3>
                      <p>{study.summary}</p>
                      <p className="project-result">
                        {study.outcomesAreProjected && (
                          <span>Design goal: </span>
                        )}
                        <strong>{outcome.value}</strong> {outcome.label}
                      </p>
                    </div>
                    <button
                      className="text-action"
                      type="button"
                      aria-label={"Explore " + study.title}
                      onClick={() => exploreCase(study.id)}
                    >
                      Case study <span aria-hidden="true">&#8599;</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <CaseStudyExplorer
          activeCaseId={activeCaseId}
          onCaseSelect={setActiveCaseId}
        />

        <section
          className="about-section section-pad"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="content-width about-grid">
            <div>
              <h2 id="about-title">About me</h2>
            </div>
            <div className="about-copy">
              <p>
                I’ve spent more than nine years building software, from WebGL
                editors and collaborative design tools to AI workflows and cloud
                rendering platforms.
              </p>
            </div>
          </div>
        </section>

        <section
          className="experience-section section-pad"
          id="resume"
          aria-labelledby="experience-title"
        >
          <div className="content-width experience-grid">
            <div>
              <h2 id="experience-title">Resume</h2>
            </div>
            <ol className="timeline">
              <li>
                <span className="timeline-marker" />
                <div>
                  <span className="timeline-date">APR 2026 — NOW</span>
                  <h3>Lead Software Engineer</h3>
                  <p>Omnicom Media Group</p>
                </div>
              </li>
              <li>
                <span className="timeline-marker" />
                <div>
                  <span className="timeline-date">MAY 2023 — APR 2026</span>
                  <h3>Senior Software Engineer</h3>
                  <p>Omnicom Media Group</p>
                </div>
              </li>
              <li>
                <span className="timeline-marker" />
                <div>
                  <span className="timeline-date">NOV 2020 — APR 2023</span>
                  <h3>Software Engineer II</h3>
                  <p>HomeLane</p>
                </div>
              </li>
              <li>
                <span className="timeline-marker" />
                <div>
                  <span className="timeline-date">FEB 2019 — NOV 2020</span>
                  <h3>Software Developer</h3>
                  <p>Izmo Ltd</p>
                </div>
              </li>
              <li>
                <span className="timeline-marker" />
                <div>
                  <span className="timeline-date">JUL 2017 — FEB 2019</span>
                  <h3>Associate Software Developer</h3>
                  <p>Juego Studios Pvt Ltd</p>
                </div>
              </li>
            </ol>
          </div>
          <div className="content-width education-line">
            <span className="timeline-date">
              EDUCATION · AUG 2013 — JUN 2017
            </span>
            <strong>Bachelor of Engineering in Computer Science</strong>
            <span>Bearys Institute of Technology, Bangalore</span>
          </div>
        </section>

        <section
          className="other-apps-section section-pad"
          id="other-apps"
          aria-labelledby="other-apps-title"
        >
          <div className="content-width">
            <div className="section-heading">
              <h2 id="other-apps-title">Other apps</h2>
            </div>
            <div className="other-apps-grid">
              <article className="other-app-card">
                <div>
                  <h3>Quran Kannada</h3>
                  <p>
                    A Quran app developed in collaboration with Islamic Way,
                    available on Google Play and the App Store.
                  </p>
                  <div className="other-app-links">
                    <a
                      href="https://itsallwidgets.com/quran-kannda"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Project page <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.sawad.qurankannada"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Google Play <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="https://apps.apple.com/in/app/quran-kannada/id1460722437?platform=iphone"
                      target="_blank"
                      rel="noreferrer"
                    >
                      App Store <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
              <article className="other-app-card">
                <div>
                  <h3>Manqoos Mawlid</h3>
                  <p>
                    A multilingual app featuring Kannada and English
                    translations and recitation.
                  </p>
                  <div className="other-app-links">
                    <a
                      href="https://itsallwidgets.com/manqoos-mawlid"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Project page <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="https://apps.apple.com/app/manqoos-mawlid/id1536435313"
                      target="_blank"
                      rel="noreferrer"
                    >
                      App Store <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="contact-section section-pad"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="content-width contact-inner">
            <h2 id="contact-title">Get in touch</h2>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href="https://www.linkedin.com/in/mohammed-sawad/"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-outline"
                href="https://github.com/msawad08"
                target="_blank"
                rel="noreferrer"
              >
                Explore GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer content-width">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark">MS</span>
          <span>Mohammed Sawad</span>
        </a>
        <span>© 2026</span>
        <a href="#top" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}

export default App;
