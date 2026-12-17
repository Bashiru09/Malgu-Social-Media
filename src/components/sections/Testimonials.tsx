import { useState } from "react";
import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

const testimonials = {
  "1:1 chat": [
    { quote: "i love answering the daily question, it's like having a date with yourself.", name: "enrico" },
    { quote: "i like most how easily it fits into my phone and my day. i don't need a new app for self reflection with MALGU.", name: "alice" },
    { quote: "it's so nice to have a little moment to pause and think about the people around me.", name: "liz" },
    { quote: "the MALGU voice is just so gentle and encouraging.", name: "raniyah" },
  ],
  "group chats": [
    { quote: "i get excited when my whole group picks the same response! it always starts a conversation.", name: "liz" },
    { quote: "it gives our group a reason to catch up and talk about something beyond the usual.", name: "alice" },
    { quote: "we end up learning new things about each other, even after years of friendship.", name: "enrico" },
    { quote: "a fun way to stay close when everyone is busy.", name: "raniyah" },
  ],
};

export default function Testimonials() {
  const [active, setActive] = useState<keyof typeof testimonials>("1:1 chat");
  return <section className="section testimonials-section" id="stories"><Container>
    <Reveal><p className="eyebrow">don't just take our word for it</p><h2 className="section-heading">what users are saying</h2></Reveal>
    <div className="testimonial-tabs" role="tablist" aria-label="Testimonial type">
      {(Object.keys(testimonials) as Array<keyof typeof testimonials>).map((tab) => <button key={tab} role="tab" aria-selected={active === tab} className={active === tab ? "active" : ""} onClick={() => setActive(tab)}>{tab}</button>)}
    </div>
    <div className="quote-grid">{testimonials[active].map((item, index) => <Reveal key={`${active}-${item.name}`} delay={index * 0.06}><figure className="quote-card"><blockquote>“{item.quote}”</blockquote><figcaption><span className="quote-avatar">{item.name[0].toUpperCase()}</span><span>{item.name}</span></figcaption></figure></Reveal>)}</div>
  </Container></section>;
}