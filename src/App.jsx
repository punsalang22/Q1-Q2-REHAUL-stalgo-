import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { programs } from "./data/programs.js";
import { trainers } from "./data/trainers.js";
import { testimonials } from "./data/testimonials.js";
import { faqs } from "./data/faqs.js";
import { anytimeFitnessLinks } from "./data/siteLinks.js";
import {
  CTASection,
  ContactForm,
  FAQAccordion,
  Eyebrow,
  MembershipCards,
  PageHero,
  ProgramCard,
  SectionHeading,
  TrainerCard,
} from "./components.jsx";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Trainers", to: "/trainers" },
  { label: "Membership", to: "/membership" },
  { label: "Contact", to: "/contact" },
];

function Brand({ footer = false }) {
  return <Link className={`brand${footer ? " footer-brand" : ""}`} to="/" aria-label="Anytime Fitness concept home"><span className="brand-mark">AF</span><span>ANYTIME<span className="brand-light">FITNESS</span></span></Link>;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container" aria-label="Main navigation">
        <Brand />
        <button className={`navbar-toggler${menuOpen ? "" : " collapsed"}`} type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`navbar-collapse${menuOpen ? " show" : " collapse"}`}>
          <div className="navbar-nav ms-auto align-items-lg-center">
            {navigation.map((item) => <NavLink key={item.to} onClick={closeMenu} to={item.to} end={item.to === "/"} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>{item.label}</NavLink>)}
            <a className="btn btn-accent nav-join" href={anytimeFitnessLinks.clubs} onClick={closeMenu}>Find a gym <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>
      <p className="concept-notice">Independent student concept · Not affiliated with Anytime Fitness</p>
      {location.pathname !== "/" && <div className="header-rule" />}
    </header>
  );
}

function ScrollToRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }, [pathname, hash]);

  return null;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-5 footer-main">
          <div className="col-lg-4">
            <Brand footer />
            <p className="footer-summary">An independent student concept exploring a clearer, more welcoming way to discover Anytime Fitness training options.</p>
            <div className="social-links"><a href={anytimeFitnessLinks.official}>Official Philippines website <span aria-hidden="true">↗</span></a><a href={anytimeFitnessLinks.clubs}>Find a gym <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="col-6 col-lg-2"><h3 className="footer-heading">Explore</h3><ul className="footer-links">{navigation.slice(1, 5).map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}</ul></div>
          <div className="col-6 col-lg-3"><h3 className="footer-heading">Find a club</h3><p>Opening and staffed hours vary by location. Check details with your chosen club.</p><a className="footer-contact-link" href={anytimeFitnessLinks.clubs}>Official club finder ↗</a></div>
          <div className="col-lg-3"><h3 className="footer-heading">Explore</h3><p>Discover local membership options, training services, and free fitness consultations on the official website.</p><a className="footer-contact-link" href={anytimeFitnessLinks.membership}>Membership information ↗</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Independent student concept. Not affiliated with Anytime Fitness.</span><span>Unofficial redesign concept</span></div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <Eyebrow>Anytime Fitness · Philippines</Eyebrow>
            <h1>Make time<br /><span>for you.</span></h1>
            <p>Flexible gym access, personal and group training, and support to help you keep moving toward your goals.</p>
            <div className="hero-actions"><a className="btn btn-accent" href={anytimeFitnessLinks.freeTrial}>Try us free <span aria-hidden="true">↗</span></a><Link className="btn btn-text" to="/programs">Explore training <span aria-hidden="true">↗</span></Link></div>
          </div>
          <div className="hero-bottom">
            <span className="hero-location"><span className="live-dot" /> Find your local club</span>
            <div className="hero-stats">
              <div><strong>24<span>/7</span></strong><small>Gym access</small></div>
              <div><strong>6,000<span>+</span></strong><small>Gyms worldwide</small></div>
              <div><strong>1:1</strong><small>And group training</small></div>
            </div>
          </div>
        </div>
        <span className="hero-vertical-label">ANYTIME FITNESS · INDEPENDENT CONCEPT</span>
      </section>

      <section className="section-padding about-home">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85" alt="Modern gym interior used as illustrative concept photography" loading="lazy" /><div className="image-note"><span>01 / 03</span> Space to move</div></div>
            </div>
            <div className="col-lg-6 about-copy">
              <SectionHeading eyebrow="Fitness that fits real life" title={<>Your goals.<br /><em>Your routine.</em></>} copy="The official Philippines website highlights 24-hour gym access, a network of clubs, personalized plans, personal and group training, and free fitness consultations." />
              <div className="value-list"><div><span>01</span><div><h3>Train on your schedule</h3><p>Check your chosen club for membership access and staffed hours.</p></div></div><div><span>02</span><div><h3>Find your support</h3><p>Explore personal training, group sessions, and a free consultation.</p></div></div><div><span>03</span><div><h3>Choose your club</h3><p>Check local membership options and services before you join.</p></div></div></div>
              <a className="text-link" href={anytimeFitnessLinks.official}>Visit the official website <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="Training options" title={<>Find support<br /><em>for your goals.</em></>} copy="Explore training and wellness options listed on the official Philippines website. Specific services depend on the club." /><Link className="text-link section-top-link" to="/programs">All training options <span aria-hidden="true">↗</span></Link></div>
          <div className="row g-4">{programs.slice(0, 3).map((program, index) => <div className="col-md-6 col-lg-4" key={program.title}><ProgramCard program={program} index={index} /></div>)}</div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="Illustrative profiles only" title={<>Concept coaches.<br /><em>Fictional people.</em></>} copy="Sample profiles demonstrate a possible trainer directory; they are not actual Anytime Fitness staff." /><Link className="text-link section-top-link" to="/trainers">View concept profiles <span aria-hidden="true">↗</span></Link></div>
          <div className="row g-4">{trainers.slice(0, 4).map((trainer) => <div className="col-sm-6 col-lg-3" key={trainer.name}><TrainerCard trainer={trainer} /></div>)}</div>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="Membership options" title={<>Your club.<br /><em>Your next step.</em></>} copy="Membership availability and pricing depend on your chosen club. Check the official site for current local details." /><Link className="text-link section-top-link" to="/membership">Explore options <span aria-hidden="true">↗</span></Link></div>
          <MembershipCards compact />
        </div>
      </section>

      <section className="section-padding testimonials-section">
        <div className="container">
          <SectionHeading eyebrow="Illustrative concept content" title={<>Sample stories.<br /><em>Sample progress.</em></>} copy="Fictional placeholder testimonials for this student redesign—not statements from actual Anytime Fitness members." centered />
          <div className="row g-4 mt-4">{testimonials.map((item) => <div className="col-md-4" key={item.name}><article className="testimonial-card"><div className="stars" aria-label={`${item.rating} out of 5 stars`}>★★★★★</div><blockquote>“{item.quote}”</blockquote><div className="testimonial-person"><span className="testimonial-avatar">{item.name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{item.name}</strong><small>{item.plan}</small></div></div></article></div>)}</div>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container faq-layout">
          <div><SectionHeading eyebrow="Good to know" title={<>Questions?<br /><em>We’ve got you.</em></>} copy="Answers based on published information; confirm membership and club details with your local location." /><a className="text-link" href={anytimeFitnessLinks.official}>Visit Anytime Fitness Philippines <span aria-hidden="true">↗</span></a></div>
          <FAQAccordion items={faqs.slice(0, 4)} />
        </div>
      </section>
      <CTASection />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About this concept" title={<>A clearer way<br />to <em>get moving.</em></>} copy="An independent student concept redesign exploring how Anytime Fitness Philippines services could be presented with clearer pathways to local clubs, training, and membership information." />
      <section className="section-padding"><div className="container">
        <div className="row g-5 align-items-center"><div className="col-lg-6"><SectionHeading eyebrow="The business" title={<>A network built<br /><em>around access.</em></>} copy="Anytime Fitness is an international gym brand. Its Philippines website highlights 24-hour access, a network of clubs, fitness consultations, personalized plans, and personal and group training." /><p className="body-copy">This student concept is not an official Anytime Fitness website. The supplied freelance-portfolio URL is used as a visual reference; current business information is checked against the official Philippines website.</p><a className="text-link" href={anytimeFitnessLinks.official}>Official Philippines website <span aria-hidden="true">↗</span></a></div><div className="col-lg-6"><div className="about-image-wrap about-page-image"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85" alt="Gym interior used as illustrative concept photography" loading="lazy" /></div></div></div>
        <div className="row g-4 mission-grid"><div className="col-md-6"><article className="mission-card"><Eyebrow>Why redesign this page?</Eyebrow><h3>Make key choices easier to find.</h3><p>The supplied reference landing page emphasizes conversion and training offers. This concept gives visitors dedicated routes for services, coaches, membership information, and contacting a club.</p></article></div><div className="col-md-6"><article className="mission-card"><Eyebrow>What this concept improves</Eyebrow><h3>Clearer paths. Fewer assumptions.</h3><p>Prices, staffed hours, equipment, and service availability vary by location. This redesign directs visitors to verify local details rather than presenting invented club facts as official information.</p></article></div></div>
        <div className="values-section"><SectionHeading eyebrow="Design priorities" title={<>The concept <em>principles.</em></>} centered /><div className="row g-4 mt-3">{[["Clear paths", "Give visitors quick routes to the club finder and training information."], ["Local details", "Avoid guessing about prices, facilities, and club-specific hours."], ["Flexible access", "Make 24-hour access and local terms easy to understand."], ["Honest content", "Mark fictional profiles, sample reviews, and demo forms clearly."]].map(([title, copy], i) => <div className="col-sm-6 col-lg-3" key={title}><div className="value-tile"><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></div></div>)}</div></div>
      </div></section>
      <section className="section-padding section-muted"><div className="container section-topline"><SectionHeading eyebrow="Illustrative profiles only" title={<>Concept coaches.<br /><em>Fictional people.</em></>} copy="Sample profiles demonstrate a possible trainer directory; they are not actual Anytime Fitness staff." /><Link className="text-link section-top-link" to="/trainers">View concept profiles <span aria-hidden="true">↗</span></Link></div><div className="container"><div className="row g-4">{trainers.slice(0, 4).map((trainer) => <div className="col-sm-6 col-lg-3" key={trainer.name}><TrainerCard trainer={trainer} /></div>)}</div></div></section>
      <CTASection />
    </>
  );
}

function ProgramsPage() {
  return (
    <>
      <PageHero eyebrow="Training options" title={<>Find support<br /><em>for your goals.</em></>} copy="Explore training and wellness options listed on the official Philippines website. Specific services depend on the club." />
      <section className="section-padding"><div className="container"><div className="catalog-intro"><SectionHeading eyebrow="Published service categories" title="Find a starting point." copy="These cards summarize services presented by Anytime Fitness Philippines. Confirm exact availability and details with your chosen club." /><span className="catalog-count">06 options</span></div><div className="row g-4">{programs.map((program, index) => <div className="col-md-6 col-lg-4" key={program.title}><ProgramCard program={program} index={index} /></div>)}</div><a className="btn btn-accent mt-4" href={anytimeFitnessLinks.training}>Explore official services <span aria-hidden="true">↗</span></a></div></section>
      <CTASection />
    </>
  );
}

function TrainersPage() {
  return (
    <>
      <PageHero eyebrow="Coaching and support" title={<>Coaching for<br /><em>your next step.</em></>} copy="Explore personal and group training from the official service categories. Ask a local club about coaches, programs, and current availability." />
      <section className="section-padding"><div className="container"><SectionHeading eyebrow="Illustrative profiles only" title={<>Concept coaches.<br /><em>Fictional people.</em></>} copy="These sample profiles demonstrate how coach biographies could appear in a redesign. They are not actual Anytime Fitness staff." /><div className="row g-4 mt-4">{trainers.map((trainer) => <div className="col-sm-6 col-lg-3" key={trainer.name}><TrainerCard trainer={trainer} /></div>)}</div></div></section>
      <section className="coach-quote"><div className="container"><Eyebrow>Explore official services</Eyebrow><blockquote>Personal and group training, with options that vary by club.</blockquote><a className="text-link" href={anytimeFitnessLinks.training}>Check the official website <span aria-hidden="true">↗</span></a></div></section>
      <CTASection />
    </>
  );
}

function MembershipPage() {
  return (
    <>
      <PageHero eyebrow="Membership options" title={<>Find your club.<br /><em>Check locally.</em></>} copy="Prices, terms, and offers can vary by location. Use official channels to check current details for the club you plan to visit." />
      <section className="section-padding"><div className="container"><div className="membership-intro"><SectionHeading eyebrow="Explore published benefits" title="Start with what matters." copy="A summary of benefits highlighted on the Philippines website—not a price list or a guarantee of club-specific terms." /><span>Confirm details with your club</span></div><MembershipCards /></div></section>
      <section className="section-padding section-muted"><div className="container comparison"><SectionHeading eyebrow="Philippines website highlights" title="A quick overview." centered /><div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th>Published benefit</th><th>Listed online</th><th className="highlight-col">Local confirmation</th></tr></thead><tbody>{["24-hour gym access", "Access to 6,000+ gyms", "Personalized plan", "Personal and group training", "Free fitness consultation", "App progress tracking"].map((label) => <tr key={label}><td>{label}</td><td><span className="check-mark">✓</span></td><td className="highlight-col">Ask your club</td></tr>)}</tbody></table></div></div></section>
      <section className="section-padding" id="membership-inquiry"><div className="container inquiry-layout"><div><SectionHeading eyebrow="Local membership details" title={<>Let’s find your<br /><em>nearest club.</em></>} copy="Membership enquiries are handled through each location. This demo form only validates fields locally; it does not transmit or store information." /><p className="small-note">Use the official club finder to ask about current prices, opening access, and services.</p><a className="btn btn-accent" href={anytimeFitnessLinks.clubs}>Find a gym <span aria-hidden="true">↗</span></a></div><ContactForm membership /></div></section>
      <CTASection />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact and location" title={<>Find your<br /><em>local club.</em></>} copy="Use the official club finder for current locations, local contact details, opening information, and membership enquiries." />
      <section className="section-padding"><div className="container contact-layout"><div className="contact-details">
        <SectionHeading eyebrow="Official club finder" title={<>Your next stop:<br /><em>your local gym.</em></>} copy="Club addresses, staffed hours, and contact details are location-specific. Use the official site for current information." />
        <div className="contact-detail"><span>Find a gym</span><p>Search official Anytime Fitness Philippines locations.</p><a className="text-link" href={anytimeFitnessLinks.clubs}>Open official club finder ↗</a></div>
        <div className="contact-detail"><span>Membership questions</span><p>Ask your selected club about current pricing, terms, and available services.</p></div>
        <div className="contact-detail"><span>Access and staffed hours</span><p>24-hour access is advertised; confirm conditions and staffed hours directly with your club.</p></div>
      </div><div className="contact-form-panel"><Eyebrow>Interactive form demo</Eyebrow><h2>Try the form.</h2><p>Validation is local only. No details leave your browser.</p><ContactForm /></div></div></section>
      <CTASection />
    </>
  );
}

function NotFoundPage() {
  return <section className="not-found"><Eyebrow>404 — Off the map</Eyebrow><h1>This page took<br /><em>a wrong turn.</em></h1><p>Let’s get you back to somewhere good.</p><Link className="btn btn-accent" to="/">Back to home <span aria-hidden="true">↗</span></Link></section>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <ScrollToRoute />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
