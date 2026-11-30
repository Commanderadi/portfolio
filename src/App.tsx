import { useState, type FormEvent } from 'react';
import {
  profile,
  stats,
  caseStudies,
  projects,
  experience,
  earlier,
  education,
  skills,
  now,
  projectCategories,
  type CaseStudy,
  type ProjectCategory,
} from './data';

/* ---------- icons (inline SVG, no icon library) ---------- */
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/* ---------- sections ---------- */
function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          AS<span>.</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href={profile.resume} className="nav-cta" target="_blank" rel="noreferrer">
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-head">
          <img src={profile.avatar} alt="Aditya Singh" width={72} height={72} />
          <div>
            <p className="eyebrow">
              <span className="dot" /> {profile.current}
            </p>
            <p className="muted small">{profile.location}</p>
          </div>
        </div>
        <h1>
          {profile.name}
          <span className="role">{profile.role}</span>
        </h1>
        <p className="lead">{profile.tagline}</p>
        <div className="actions">
          <a className="btn primary" href="#work">
            See my work
          </a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
        </div>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Case({ c, index }: { c: CaseStudy; index: number }) {
  return (
    <article className="case" id={c.slug}>
      <div className="case-top">
        <span className="case-num">0{index + 1}</span>
        <span className="badge">
          <span className="dot" /> {c.status}
        </span>
      </div>
      <h3>{c.name}</h3>
      <p className="case-summary">{c.summary}</p>

      <div className="case-grid">
        <div className="area-problem">
          <h4>The problem</h4>
          <p>{c.problem}</p>
          <h4>The result</h4>
          <ul className="results">
            {c.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="area-infra">
          <h4>How it runs</h4>
          <p>{c.infra}</p>
        </div>
        <div className="area-built">
          <h4>What I built</h4>
          <ul className="checks">
            {c.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="metrics">
        {c.metrics.map((m) => (
          <div key={m.label}>
            <dt>{m.value}</dt>
            <dd>{m.label}</dd>
          </div>
        ))}
      </dl>

      <div className="case-foot">
        <ul className="tags">
          {c.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="case-links">
          {c.caseStudy && (
            <a className="link" href={c.caseStudy} target="_blank" rel="noreferrer">
              Case study <Arrow />
            </a>
          )}
          {c.link && (
            <a className="link" href={c.link.href} target="_blank" rel="noreferrer">
              {c.link.label} <Arrow />
            </a>
          )}
          <span className="muted small">Private code · walkthrough on request</span>
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work">
      <div className="container">
        <SectionTitle kicker="Selected work" title="Systems a real business runs on" />
        <div className="cases">
          {caseStudies.map((c, i) => (
            <Case key={c.slug} c={c} index={i} />
          ))}
        </div>

        <Projects />
        <p className="more">
          More on{' '}
          <a className="link" href={profile.github} target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
        </p>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  const tabs: ('All' | ProjectCategory)[] = ['All', ...projectCategories];
  return (
    <>
      <div className="projects-head">
        <h3 className="sub-title">All projects</h3>
        <div className="filters" role="tablist" aria-label="Filter projects">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={filter === t}
              className={filter === t ? 'active' : ''}
              onClick={() => setFilter(t)}
            >
              {t}
              <span>{t === 'All' ? projects.length : projects.filter((p) => p.category === t).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="projects">
        {shown.map((p) => (
          <article key={p.name} className="project">
            <span className="kind">{p.category}</span>
            <h4>{p.name}</h4>
            <p>{p.description}</p>
            <ul className="tags">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="project-links">
              <a className="link" href={p.repo} target="_blank" rel="noreferrer">
                Code <Arrow />
              </a>
              {p.demo && (
                <a className="link" href={p.demo} target="_blank" rel="noreferrer">
                  Live demo <Arrow />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionTitle kicker="Experience" title="Where I’ve worked" />
        <ol className="jobs">
          {experience.map((j) => (
            <li key={j.company} className="job">
              <div className="job-company">
                <h3>{j.company}</h3>
                <p className="muted small">{j.meta}</p>
              </div>
              <div className="job-roles">
                {j.roles.map((r) => (
                  <div key={r.title} className="role-item">
                    <div className="role-head">
                      <h4>{r.title}</h4>
                      <span className="muted small">{r.period}</span>
                    </div>
                    <ul>
                      {r.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <p className="earlier muted">{earlier}</p>
        <p className="earlier muted">{education}</p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionTitle kicker="Skills" title="What I use in production" />
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h4>{g.group}</h4>
              <ul className="tags">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="now">
          <h4>
            <span className="dot" /> Right now
          </h4>
          <ul>
            {now.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
}

function Contact() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) return;
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      setForm({ name: '', contact: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact">
      <div className="container contact">
        <div>
          <SectionTitle kicker="Contact" title="Let’s build something useful" />
          <p className="muted">
            Open to Full-Stack AI Engineer, AI Engineer and backend roles. The fastest way to reach me is email.
          </p>
          <div className="contact-links">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              <MailIcon /> {profile.email}
            </a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
          </div>
        </div>

        {status === 'sent' ? (
          <p className="form-done">Thanks, your message is on its way. I usually reply within a day or two.</p>
        ) : (
          <form className="form" name="contact" method="POST" data-netlify="true" onSubmit={submit}>
            <input type="hidden" name="form-name" value="contact" />
            <label>
              Name
              <input
                name="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Email or phone
              <input
                name="contact"
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button className="btn primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'error' && (
              <p className="form-error">
                Couldn’t send. Please email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-title">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="muted">Built with React + Vite</span>
        </div>
      </footer>
    </>
  );
}
