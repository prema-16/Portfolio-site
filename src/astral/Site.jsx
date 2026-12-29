import React, { useEffect } from 'react';
import Dome from './Dome';
import Field from './Field';

const MAIL = 'premanandlondhe16@gmail.com';
const GH = 'https://github.com/prema-16';
const IN = 'https://www.linkedin.com/in/premanand-londhe416/';
const PROJECTS = [
  ['QuickStay', 'Airbnb-style property rentals: list, edit and review homes, with secure login and image uploads.', 'Node, Express, MongoDB, EJS, Passport', GH + '/QuickStay', 'https://quickstay-mk8g.onrender.com'],
  ['Pharma Distributor', 'Inventory and sales tracking for pharmaceutical distribution.', 'React, Express, MongoDB, MySQL', GH + '/Padmavati-Pharma', 'https://padmavatipharma.vercel.app/'],
  ['GST & EMI Calculator', 'Add or remove GST and work out loan EMIs.', 'React, Vite, CSS', GH + '/GST-EMI-Calculator', 'https://gst-emi-calculator-six.vercel.app/'],
  ['E-Commerce', 'Catalogue, cart, payments and an admin dashboard.', 'React, Node, MongoDB, Stripe'],
  ['Weather', 'Location-based forecasts in real time.', 'React, API, Framer Motion'],
];
const JOURNEY = [
  ['2024', 'Started BSc Computer Science, then learned HTML and CSS.'],
  ['2025', 'Went deep into JavaScript, Node, Express and MongoDB.'],
  ['2026', 'Built with React and brought the MERN stack together.'],
];
const SERVICES = [
  ['Frontend', 'Responsive React interfaces with smooth animation.'],
  ['Backend', 'Node and Express servers with authentication and error handling.'],
  ['Full stack', 'End-to-end MERN applications, ready to deploy.'],
  ['REST APIs', 'Clear, secure and documented API design.'],
  ['Responsive websites', 'Mobile-first pages that work across browsers.'],
  ['Databases', 'MongoDB and MySQL modelling and integration.'],
];
const GROUPS = [
  ['Frontend', 'React, JavaScript, HTML, CSS, Tailwind, Framer Motion'],
  ['Backend', 'Node.js, Express, REST API'],
  ['Database', 'MongoDB, MySQL'],
  ['Tools', 'Git, GitHub, Postman, VS Code'],
];

export default function Site() {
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
          <h1>Premanand<br />Londhe</h1>
          <div>
            <p>Full stack developer building web apps with the MERN stack.</p>
            <div className="links"><a className="pill" href="#work">See my work</a><a className="pill line" href="#contact">Contact me</a></div>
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
              <article key={name} className="rv">
                <h3>{name}</h3>
                <p>{text}</p>
                <small>{tech}</small>
                {code && <div className="links"><a href={live} target="_blank" rel="noreferrer">Open live site</a><a href={code} target="_blank" rel="noreferrer">View code</a></div>}
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="split rv">
          <h2>Skills</h2>
          <div className="cols four">{GROUPS.map(([g, list]) => <div key={g}><h3>{g}</h3><ul>{list.split(', ').map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </section>
        <section id="journey" className="split rv">
          <h2>Journey</h2>
          <div className="cols">{JOURNEY.map(([y, t]) => <div key={y}><h3>{y}</h3><p>{t}</p></div>)}</div>
        </section>
        <section id="services" className="split rv">
          <h2>Services</h2>
          <div className="cols">{SERVICES.map(([n, t]) => <div key={n}><h3>{n}</h3><p>{t}</p></div>)}</div>
        </section>
        <section id="contact" className="end rv">
          <h2>Let’s build something.</h2>
          <div>
            <a className="pill" href={'mailto:' + MAIL}>Email me</a>
            <div className="links"><a href={GH}>GitHub</a><a href={IN}>LinkedIn</a><a href="tel:+918624853376">+91 8624853376</a></div>
          </div>
        </section>
      </main>
    </>
  );
}
