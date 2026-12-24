import { useState } from "react";
import "../styles.css";

const services = [
  {
    icon: "⌘",
    iconClass: "icon-lilac",
    number: "01 / FIX",
    title: <>Fix what’s<br />getting in the way.</>,
    description: "Responsive glitches, broken links, UI issues or API errors. Find the cause, fix it, test it.",
    link: "See bug-fix options",
    href: "#packages",
  },
  {
    icon: "↗",
    iconClass: "icon-yellow",
    number: "02 / IMPROVE",
    title: <>Make every<br />second count.</>,
    description: "Improve slow-loading pages with image, code and bundle optimisations that make a real difference.",
    link: "Explore performance care",
    href: "#packages",
  },
  {
    icon: "✳",
    iconClass: "icon-mint",
    number: "03 / BUILD",
    title: <>Bring your next<br />big idea online.</>,
    description: "New features, thoughtful enhancements, landing pages and brand-new websites for your business.",
    link: "Tell me what you’re planning",
    href: "#contact",
  },
];

const packages = [
  {
    number: "01",
    type: "ONE-TIME",
    title: "Bug Fix Sprint",
    description: "Get the annoying things sorted and get back to business.",
    price: "AED 450",
    priceSuffix: " / from",
    priceNote: "One-time · up to 3 hours",
    features: [
      "Up to 3 small website bugs",
      "Responsive, UI and broken-link fixes",
      "API error investigation (front-end)",
      "Cross-device checks after the fix",
    ],
  },
  {
    number: "02",
    type: "ONE-TIME",
    title: "Speed Tune-up",
    description: "A more nimble experience, from first click to final image.",
    price: "AED 950",
    priceSuffix: " / from",
    priceNote: "One-time · up to 5 hours",
    features: [
      "Performance and loading review",
      "Image sizing and loading improvements",
      "Front-end bundle and code review",
      "Before-and-after findings summary",
    ],
  },
  {
    number: "03",
    type: "ONE-TIME",
    title: "Website Refresh",
    description: "A considered clean-up for a website that needs a little of everything.",
    price: "AED 1,450",
    priceSuffix: " / from",
    priceNote: "One-time · up to 8 hours",
    features: [
      "Up to 5 small bug fixes",
      "Responsive and UI improvements",
      "Page-speed and image optimisation",
      "Front-end API error checks",
    ],
    featured: true,
  },
  {
    number: "04",
    type: "MONTHLY",
    title: "Monthly Care",
    description: "Steady, proactive support so little problems stay little.",
    price: "AED 1,200",
    priceSuffix: " / month",
    priceNote: "Two update rounds each month",
    features: [
      "Two content, image or link updates",
      "Responsive checks (mobile, tablet, desktop)",
      "Bug triage and performance review",
      "Monthly work summary",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    icon: "↗",
    title: "Tell me what’s up",
    description: "Share your website, the issue and the package you have in mind.",
  },
  {
    number: "02",
    icon: "◎",
    title: "We make a plan",
    description: "We’ll have a quick call to understand the scope and agree on a clear quote.",
  },
  {
    number: "03",
    icon: "⌘",
    title: "I get to work",
    description: "I’ll work through the agreed requirements and keep you updated.",
  },
  {
    number: "04",
    icon: "✓",
    title: "Test & hand over",
    description: "We test the result together, then wrap up payment and delivery.",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Material UI",
  "Bootstrap",
  "Data visualisation",
];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " footer-brand" : ""}`} href="#home" aria-label="IL Web Works home">
      <span className="brand-mark">il<span>.</span></span>
      <span className="brand-name">web works</span>
    </a>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" role="img" aria-label="Illustration of a website performance dashboard">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="spark spark-one">✳</div>
      <div className="spark spark-two">✦</div>
      <div className="browser-card">
        <div className="browser-top">
          <div className="window-dots"><i /><i /><i /></div>
          <div className="browser-url">yourwebsite.com</div>
          <span className="browser-menu">•••</span>
        </div>
        <div className="mock-page">
          <div className="mock-nav"><b>studio<span>.</span></b><i /><i /><i /><em /></div>
          <div className="mock-content">
            <div className="mock-copy">
              <span className="mock-kicker" />
              <b /><b />
              <div className="mock-button" />
            </div>
            <div className="mock-image"><span>✳</span></div>
          </div>
          <div className="mock-bottom"><i /><i /><i /></div>
        </div>
      </div>
      <div className="health-card">
        <span className="health-icon">✓</span>
        <div><small>Website health</small><strong>Looking good</strong></div>
        <span className="health-spark">↗</span>
      </div>
      <div className="speed-card">
        <span className="speed-label">PAGE SPEED</span>
        <div className="speed-number">92<span>/100</span></div>
        <div className="speed-bars">
          {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
        </div>
        <small>Fast feels better.</small>
      </div>
      <div className="art-caption">A little care goes a long way <span>↗</span></div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [formFeedback, setFormFeedback] = useState("");

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormFeedback("Thanks — your details are validated. Connect an inbox or form service to receive enquiries.");
  }

  function packageLink(packageName, className = "button button-outline") {
    return (
      <a
        className={className}
        href="#contact"
        onClick={() => setSelectedPackage(packageName)}
      >
        {packageName === "Custom project" ? "Let’s talk" : "Choose this package"} <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <>
      <header className="site-header">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span /><span />
        </button>
        <nav className={`nav-links${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> YOUR WEBSITE, IN GOOD HANDS</div>
            <h1>Good websites<br />deserve <span>great upkeep.</span></h1>
            <p className="hero-intro">
              Thoughtful fixes, faster pages and dependable updates for the website you’ve worked
              hard to build.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#packages">Explore packages <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#contact">Tell me what you need <span aria-hidden="true">→</span></a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true"><span>UI</span><span>JS</span><span>✦</span></div>
              <p><strong>6 years in IT</strong><br />Building and caring for the web</p>
            </div>
          </div>
          <HeroArtwork />
          <a className="scroll-hint" href="#services"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="services section-wrap" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow">HOW I CAN HELP</div>
              <h2>More than just<br />keeping the lights on.</h2>
            </div>
            <p>From the quick fix you need today to the next big idea you want to bring to life.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className={`service-icon ${service.iconClass}`}>{service.icon}</span>
                <span className="card-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={service.href}>{service.link} <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="packages section-wrap" id="packages">
          <div className="section-heading packages-heading">
            <div>
              <div className="eyebrow">STRAIGHTFORWARD SUPPORT</div>
              <h2>The right care.<br /><span>Clear from the start.</span></h2>
            </div>
            <p>Starting prices in AED for UAE-based clients. Final scope and quote are agreed before work begins.</p>
          </div>
          <div className="package-grid">
            {packages.map((item) => (
              <article className={`package-card${item.featured ? " package-featured" : ""}`} key={item.title}>
                {item.featured && <div className="featured-ribbon">THE ALL-ROUNDER</div>}
                <div className="package-topline"><span>{item.number}</span><span className="package-tag">{item.type}</span></div>
                <h3>{item.title}</h3>
                <p className="package-description">{item.description}</p>
                <div className="price">{item.price}<span>{item.priceSuffix}</span></div>
                <div className="price-note">{item.priceNote}</div>
                <hr />
                <ul>
                  {item.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                {packageLink(item.title, item.featured ? "button button-dark" : "button button-outline")}
              </article>
            ))}
          </div>
          <div className="custom-banner">
            <div className="custom-mark">✳</div>
            <div>
              <span>HAVE SOMETHING ELSE IN MIND?</span>
              <h3>Custom features or a brand-new website?</h3>
              <p>Let’s shape the right scope together. New websites start from AED 2,500, depending on requirements.</p>
            </div>
            {packageLink("Custom project", "button button-light")}
          </div>
          <p className="pricing-note">
            Prices are starting estimates in AED. Final quote depends on access, platform and project scope.
            Third-party subscriptions, hosting, major backend work and new features are quoted separately.
          </p>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-visual">
            <div className="about-photo">
              <div className="photo-orbit" />
              <div className="photo-initials">SM<span>.</span></div>
              <div className="photo-sticker">MADE WITH<br />CARE <span>✳</span></div>
            </div>
            <div className="experience-tag"><strong>5<span>+</span></strong><small>years building<br />for the web</small></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">A LITTLE ABOUT ME</div>
            <h2>Hi, I’m Sushmitha.<br /><span>Your website’s<br />new favourite person.</span></h2>
            <p className="about-lead">I’m a website developer with 6 years in IT and 5 years focused on web development.</p>
            <p>
              I’ve worked across teams to fix bugs, build features, optimise code, integrate third-party plugins,
              maintain websites and deploy applications to production. I’ve contributed to 10+ projects across
              e-commerce, data visualisation, government and manufacturing.
            </p>
            <div className="skill-label">TOOLS I WORK WITH</div>
            <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <a className="text-link about-link" href="https://my-portfolio-app-vercel.vercel.app/" target="_blank" rel="noreferrer">
              Take a look at my portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="process section-wrap" id="process">
          <div className="section-heading">
            <div>
              <div className="eyebrow">NO MYSTERY, JUST A GOOD PROCESS</div>
              <h2>From “something’s off”<br />to all sorted.</h2>
            </div>
            <p>Clear communication at every step. You’ll know what’s happening before any work begins.</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <div className="process-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-copy">
            <div className="eyebrow">LET’S MAKE YOUR WEBSITE BETTER</div>
            <h2>Tell me what<br />you <span>need.</span></h2>
            <p>Have a bug, a big idea or just a question? Leave a few details and we’ll figure out the next step together.</p>
            <div className="contact-note"><span>✳</span><p>No pressure. Just a friendly conversation<br />and a plan that makes sense for you.</p></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your name<input name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            </div>
            <div className="form-row">
              <label>Phone number <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+971 50 123 4567" /></label>
              <label>Interested in <span className="optional">(optional)</span>
                <select name="package" value={selectedPackage} onChange={(event) => setSelectedPackage(event.target.value)}>
                  <option value="">Choose a package</option>
                  {packages.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
                  <option value="Custom project">Custom project</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </label>
            </div>
            <label>Anything else I should know? <span className="optional">(optional)</span>
              <textarea name="comments" rows="4" placeholder="Tell me a little about your website or what you’re looking to build…" />
            </label>
            <button className="button button-dark submit-button" type="submit">Prepare enquiry <span aria-hidden="true">↗</span></button>
            <p className="form-feedback" role="status" aria-live="polite">{formFeedback}</p>
            <p className="form-disclaimer">This enquiry form is a front-end demo and does not send or store your details yet. Connect a form service or inbox endpoint before publishing.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <Brand footer />
        <p>Good websites deserve great upkeep.</p>
        <a className="footer-portfolio" href="https://my-portfolio-app-vercel.vercel.app/" target="_blank" rel="noreferrer">
          Portfolio <span aria-hidden="true">↗</span>
        </a>
        <span className="copyright">© {new Date().getFullYear()} IL Web Works</span>
      </footer>
    </>
  );
}

export default App;
