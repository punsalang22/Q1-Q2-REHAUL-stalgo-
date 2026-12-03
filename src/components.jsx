import { useState } from "react";
import { Link } from "react-router-dom";
import { faqs } from "./data/faqs.js";
import { memberships } from "./data/memberships.js";
import { anytimeFitnessLinks } from "./data/siteLinks.js";

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={`section-heading${centered ? " text-center mx-auto" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, copy }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-content">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </section>
  );
}

export function ProgramCard({ program, index }) {
  return (
    <article className="program-card">
      <div className="program-image-wrap">
        <img src={`https://images.unsplash.com/${program.image}?auto=format&fit=crop&w=900&q=85`} alt={`${program.title} — illustrative fitness photo`} loading="lazy" />
        <span className="image-index">0{index + 1}</span>
      </div>
      <div className="program-card-body">
        <p className="card-kicker">{program.category}</p>
        <h3>{program.title}</h3>
        <p>{program.description}</p>
        <div className="program-meta"><span>{program.level}</span><span>{program.duration}</span></div>
      </div>
    </article>
  );
}

export function TrainerCard({ trainer }) {
  return (
    <article className="trainer-card">
      <div className="trainer-image-wrap">
        <img src={`https://images.unsplash.com/${trainer.image}?auto=format&fit=crop&w=800&q=85`} alt={trainer.name} loading="lazy" />
      </div>
      <div className="trainer-card-body">
        <p className="card-kicker">{trainer.specialty}</p>
        <h3>{trainer.name}</h3>
        <p className="trainer-title">{trainer.title}</p>
        <p>{trainer.bio}</p>
      </div>
    </article>
  );
}

export function MembershipCards({ compact = false }) {
  return (
    <div className="row g-4 align-items-stretch">
      {memberships.map((plan) => (
        <div className="col-md-4" key={plan.name}>
          <article className={`membership-card h-100${plan.featured ? " featured" : ""}`}>
            {plan.featured && <span className="popular-label">Concept highlight</span>}
            <p className="card-kicker">{plan.note}</p>
            <h3>{plan.name}</h3>
            <div className="plan-price">{plan.price}</div>
            <p className="plan-description">{plan.description}</p>
            <ul className="benefit-list">
              {plan.benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}
            </ul>
            <a className={`btn ${plan.featured ? "btn-accent" : "btn-outline-light"} w-100`} href={plan.url}>
              {compact ? "Explore details" : "Check local options"}
            </a>
          </article>
        </div>
      ))}
    </div>
  );
}

export function FAQAccordion({ items = faqs }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const open = index === openIndex;
        const panelId = `faq-answer-${index}`;
        return (
          <article className={`faq-item${open ? " is-open" : ""}`} key={item.question}>
            <button type="button" className="faq-question" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenIndex(open ? -1 : index)}>
              <span>{item.question}</span><span className="faq-plus" aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            {open && <div className="faq-answer" id={panelId}><p>{item.answer}</p></div>}
          </article>
        );
      })}
    </div>
  );
}

export function ContactForm({ membership = false, defaultPlan = "" }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {submitted && <div className="form-success" role="status">Form validation passed. This concept has no server, so your details were not sent or stored. For real membership or club inquiries, visit <a href={anytimeFitnessLinks.official}>the official Philippines website</a>.</div>}
      <div className="row g-3">
        <div className="col-sm-6"><label className="form-label" htmlFor={membership ? "member-name" : "contact-name"}>Your name</label><input className="form-control" id={membership ? "member-name" : "contact-name"} name="name" autoComplete="name" placeholder="Alex Morgan" required /></div>
        <div className="col-sm-6"><label className="form-label" htmlFor={membership ? "member-email" : "contact-email"}>Email address</label><input className="form-control" id={membership ? "member-email" : "contact-email"} name="email" type="email" autoComplete="email" placeholder="alex@email.com" required /></div>
        {membership && <div className="col-12"><label className="form-label" htmlFor="member-plan">What would you like to ask about?</label><select className="form-select" id="member-plan" name="plan" defaultValue={defaultPlan} required><option value="" disabled>Select a topic</option>{memberships.map((plan) => <option key={plan.name} value={plan.name}>{plan.name}</option>)}</select></div>}
        <div className="col-12"><label className="form-label" htmlFor={membership ? "member-message" : "contact-message"}>How can we help?</label><textarea className="form-control" id={membership ? "member-message" : "contact-message"} name="message" rows="4" placeholder="Tell us what you’re looking for..." required /></div>
        <div className="col-12"><button className="btn btn-accent" type="submit">{membership ? "Send membership inquiry" : "Send message"}<span aria-hidden="true"> ↗</span></button></div>
      </div>
    </form>
  );
}

export function CTASection() {
  return (
    <section className="cta-section">
      <div className="container cta-content">
        <Eyebrow>Your next chapter starts here</Eyebrow>
        <h2>Your fitness journey<br />starts today.</h2>
        <p>Show up as you are. We’ll help you discover what you’re capable of.</p>
        <a className="btn btn-accent" href={anytimeFitnessLinks.clubs}>Find a gym <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
