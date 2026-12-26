import { useEffect, useState } from "react";
import {
  nav,
  bookPdf,
  contactEmail,
  pillars,
  steps,
  chapters,
  faqs,
  vision,
  mission,
  dimensions,
  authors,
} from "./content.js";

const Waves = () => (
  <svg
    className="waves"
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M0 64C240 120 480 8 720 56s480 72 720 0v64H0Z" opacity=".25" />
    <path d="M0 88C240 40 480 128 720 88s480-56 720 0v32H0Z" />
  </svg>
);

const icons = {
  blue: "M2 8c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 14c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 20c3 0 3-3 6-3s3 3 6 3 3-3 6-3",
  green: "M5 19C5 9 11 4 20 4c0 10-5 15-13 15M4 21c3-6 7-9 11-11",
  people:
    "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21c0-4 3-7 7-7s7 3 7 7M17 4a4 4 0 0 1 0 7M18 14c3 1 4 4 4 7",
};

const Icon = ({ name }) => (
  <span className="icon">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  </span>
);

const Head = ({ kicker, title, children }) => (
  <header className="head">
    <p className="kicker">{kicker}</p>
    <h2>{title}</h2>
    {children && <p className="sub">{children}</p>}
  </header>
);

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav wrap" aria-label="Main">
      <a href="#top" className="brand">
        <span className="logo">OW</span>
        <span>
          <b>Ogun Waterside</b>
          <small>Our Dream, Our Future</small>
        </span>
      </a>
      <button
        className="burger"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <ul id="menu" className={open ? "open" : ""}>
        {nav.map(([label, href]) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function App() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="hero" id="top">
        <Nav />
        <div className="wrap hero-body">
          <h1>
            <span>Our Dream,</span> Our Future
          </h1>
          <p className="lead">
            Ogun Waterside: an agenda for development. Opening the blue, green
            and livelihoods economy for growth.
          </p>
          <ul className="ticks">
            <li>Blue economy</li>
            <li>Green economy</li>
            <li>Livelihoods</li>
          </ul>
          <a href="#book" className="btn">
            Explore the book
          </a>
        </div>
        <Waves />
      </div>

      <main>
        <section className="strip">
          <p className="wrap">
            A development agenda by the{" "}
            <b>Ogun Waterside Concerned Professionals</b>
          </p>
        </section>

        <section id="vision" className="wrap">
          <Head kicker="Our vision" title="The future we want" />
          <blockquote className="vision">{vision}</blockquote>
          <ul className="dims">
            {dimensions.map(([title, text]) => (
              <li key={title} className="card reveal">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="mission">
            <h3>Our mission</h3>
            <p>{mission}</p>
          </div>
        </section>

        <section id="agenda" className="wrap agenda">
          <Head kicker="Charting a new course" title="Five ways we get there" />
          <ol className="timeline">
            {steps.map(([title, text], i) => (
              <li key={title} className="reveal">
                <span className="num">{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="economy" className="tint">
          <div className="wrap">
            <Head kicker="Three pillars" title="The economy we want to open">
              Water, land and people, developed together.
            </Head>
            <div className="grid three">
              {pillars.map((p) => (
                <article key={p.key} className="card reveal">
                  <Icon name={p.key} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="chips">
                    {p.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="deep">
          <div className="wrap">
            <Head kicker="The book" title="An agenda everyone can read" />
            <div className="feature reveal">
              <img
                className="cover"
                src="/cover.jpg"
                alt="Book cover: Ogun Waterside, Our Dream, Our Future, over an aerial view of a waterside town"
              />
              <div>
                <h3>Ogun Waterside: Our Dream, Our Future</h3>
                <p>
                  A book on opening the blue, green and livelihoods economy of
                  Ogun Waterside for growth and development.
                </p>
                {bookPdf ? (
                  <div className="actions">
                    <a
                      className="btn light"
                      href={bookPdf}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read online
                    </a>
                    <a
                      className="btn ghost"
                      href={bookPdf}
                      download="Ogun Waterside - Our Dream, Our Future.pdf"
                    >
                      Download PDF
                    </a>
                  </div>
                ) : (
                  <p className="badge">Writing in progress. Coming soon.</p>
                )}
              </div>
            </div>
            {chapters.length > 0 && (
              <h3 className="outline-title">Inside the book</h3>
            )}
            <ol className="grid three chapters">
              {chapters.map(([title, text, page], i) => (
                <li key={title} className="reveal">
                  <span>
                    Chapter {i + 1} · page {page}
                  </span>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="wrap">
          <Head
            kicker="The authors"
            title="Ogun Waterside Concerned Professionals"
          />
          <ul className="authors">
            {authors.map(([name, creds]) => (
              <li key={name} className="card reveal">
                <b>{name}</b>
                {creds && <small>{creds}</small>}
              </li>
            ))}
          </ul>
          {contactEmail && (
            <p className="contact">
              <a className="btn" href={`mailto:${contactEmail}`}>
                Get in touch
              </a>
            </p>
          )}
        </section>

        <section id="faq" className="tint">
          <div className="wrap narrow">
            <Head kicker="FAQ" title="Common questions" />
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <b>Ogun Waterside: Our Dream, Our Future</b>
          <p>An agenda for development</p>
          <small>
            © {new Date().getFullYear()} Ogun Waterside Concerned Professionals
          </small>
        </div>
      </footer>
    </>
  );
}
