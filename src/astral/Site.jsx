import React, { useEffect, useState } from 'react';
import Dome from './Dome';
import Field from './Field';

const MAIL = 'premanandlondhe16@gmail.com';
const GH = 'https://github.com/prema-16';
const IN = 'https://www.linkedin.com/in/premanand-londhe416/';
const PROJECTS = [
  ['Veyora', 'A multi-tenant pharmacy SaaS platform with isolated tenant data, branded storefronts, batch and expiry tracking, and B2B orders with GST.', 'React, Redux Toolkit, Node.js, Express, MongoDB, Tailwind CSS, JWT, Cloudinary', GH + '/Veyora-Platform', 'https://veyora-platform-peach.vercel.app'],
  ['QuickStay', 'Airbnb-style property rentals: list, edit and review homes, with secure login and image uploads.', 'Node, Express, MongoDB, EJS, Passport', GH + '/QuickStay', 'https://quickstay-mk8g.onrender.com'],
  ['Padmavati Pharma', 'Inventory and sales tracking for pharmaceutical distribution.', 'React, Express, MongoDB, MySQL', GH + '/Padmavati-Pharma', 'https://padmavatipharma.vercel.app/'],
  ['GST & EMI Calculator', 'Add or remove GST and work out loan EMIs.', 'React, Vite, CSS', GH + '/GST-EMI-Calculator', 'https://gst-emi-calculator-six.vercel.app/'],
];
const JOURNEY = [
  ['2024', 'The beginning', 'Started my BSc in Computer Science and built foundations in programming, HTML, CSS and web development.'],
  ['2025', 'Exploring development', 'Went deeper into JavaScript, React, Node.js, Express and MongoDB, and started building practical full-stack projects.'],
  ['2026', 'Becoming a full-stack developer', 'Completed my MERN learning journey and built real projects, including Padmavati Pharma and QuickStay.'],
  ['2027', 'The next chapter', 'Focusing on AI engineering and AI-powered applications, strengthening Java and DSA, and growing towards being a skilled software engineer.'],
];
const GROUPS = [
  ['Frontend', 'React, JavaScript, HTML, CSS, Tailwind, Framer Motion'],
  ['Backend', 'Node.js, Express, REST API'],
  ['Database', 'MongoDB, MySQL'],
  ['Tools', 'Git, GitHub, Postman, VS Code'],
  ['Learning now', 'AI engineering, Java, DSA'],
];

// Screenshots: public/shots/<file>.png. Results: add real, measured figures only, e.g. 'Loads in 1.2 s'
const SHOTS = { Veyora: 'veyora', QuickStay: 'quickstay', 'Padmavati Pharma': 'pharma', 'GST & EMI Calculator': 'gst', 'E-Commerce': 'ecommerce', Weather: 'weather' };
const RESULTS = { Veyora: [], QuickStay: [], 'Padmavati Pharma': [], 'GST & EMI Calculator': [], 'E-Commerce': [], Weather: [] };
const glow = e => {
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', e.clientX - b.left + 'px');
  e.currentTarget.style.setProperty('--y', e.clientY - b.top + 'px');
};

export default function Site() {
  const [resume, setResume] = useState(false);
  useEffect(() => {
    fetch('/resume.pdf', { method: 'HEAD' })
      .then(r => setResume(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    const show = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.1 });
    document.querySelectorAll('.rv').forEach(el => show.observe(el));
    return () => { show.disconnect(); };
  }, []);
  return (
    <>
      <div className="preload" aria-hidden="true">
        <div>{[...'PREMANAND'].map((l, i) => <span key={i} style={{ animationDelay: `${i * 0.07}s` }}>{l}</span>)}</div>
        <i />
      </div>
      <Field />
      <header>
        <a href="#top" className="brand">Premanand</a>
        <nav><a href="#work">Work</a><a href="#skills">Skills</a><a href="#journey">Journey</a></nav>
        <a className="pill" href="#contact">Contact me</a>
      </header>
      <div id="top" className="hero">
        <Dome />
        <div className="intro wrap">
          <h1>Premanand<br /><em>Londhe</em></h1>
          <div>
            <p className="role">Full-stack developer, moving into AI engineering</p>
            <p>I build web applications with the MERN stack.</p>
            <div className="links"><a className="pill" href="#work">See my work</a><a className="pill line" href="#contact">Contact me</a>{resume && <a className="pill line" href="/resume.pdf" download="Premanand-Londhe-Resume.pdf">Download resume</a>}</div>
          </div>
        </div>
      </div>
      <main className="wrap">
        <section id="about" className="split rv">
          <h2>About</h2>
          <div>
            <p className="big">I build web applications from the first screen to the database.</p>
            <p>I’m a computer science student working with MongoDB, Express, React and Node. I learn by shipping real projects, and I want to build software that solves real problems with a team I can learn from.</p>
          </div>
        </section>
        <section id="work">
          <h2 className="rv">Selected work</h2>
          <div className="grid">
            {PROJECTS.map(([name, text, tech, code, live]) => (
              <article key={name} className={name === 'Veyora' ? 'rv flag' : 'rv'} onPointerMove={glow}>
                <div className="shot" data-name={name}><img src={`/shots/${SHOTS[name]}.png`} alt={`Screenshot of ${name}`} loading="lazy" onError={e => e.currentTarget.remove()} /></div>
                <div className="info">
                {name === 'Veyora' && <span className="tag">Flagship project</span>}
                <h3>{name}</h3>
                <p>{text}</p>
                {RESULTS[name].length > 0 && <ul className="wins">{RESULTS[name].map(r => <li key={r}>{r}</li>)}</ul>}
                <small>{tech}</small>
                {code && <div className="links"><a href={live} target="_blank" rel="noreferrer">Open live site</a><a href={code} target="_blank" rel="noreferrer">View code</a></div>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="split rv">
          <h2>Skills</h2>
          <div className="skillset">{GROUPS.map(([g, list]) => <div key={g} className={g === 'Learning now' ? 'group next' : 'group'}><h3>{g}</h3><ul>{list.split(', ').map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </section>
        <section id="journey" className="split rv">
          <h2>Journey</h2>
          <ol className="timeline">{JOURNEY.map(([y, title, t]) => <li key={y}><b>{y}</b><div><h3>{title}</h3><p>{t}</p></div></li>)}</ol>
        </section>
        
        <section id="contact" className="end rv">
          <h2>Let’s build something.</h2>
          <div className="reach">
            <a className="profile" href={GH} target="_blank" rel="noreferrer"><b>GitHub</b><span>github.com/prema-16</span></a>
            <a className="profile" href={IN} target="_blank" rel="noreferrer"><b>LinkedIn</b><span>in/premanand-londhe416</span></a>
            <a className="pill" href={'mailto:' + MAIL}>Email me</a>
          </div>
        </section>
      </main>
    </>
  );
}
