import { ChevronDown } from "lucide-react";
import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

const questions = [
  { q: "what is MALGU?", a: "MALGU is an AI companion for your social life, designed to help you feel more connected to the people who matter to you." },
  { q: "how do i try it?", a: "Use the try it link to begin. The current website is a frontend build; account creation and WhatsApp integration are not connected yet." },
  { q: "how are the insights generated?", a: "The concept is built around psychology-informed prompts and AI-powered reflection. Production insights will require a backend and a clearly defined privacy policy." },
  { q: "what about data privacy and security?", a: "This frontend prototype does not collect or transmit personal data. Before launch, add a real privacy policy explaining data processing, retention and user controls." },
];

export default function FAQ() {
  return <section className="section faq-section" id="faq"><Container><Reveal><p className="eyebrow">good questions</p><h2 className="section-heading">curious? we've got you.</h2></Reveal><div className="faq-list">{questions.map((item, index) => <details key={item.q} className="faq-item" open={index === 0}><summary>{item.q}<ChevronDown size={20} /></summary><p>{item.a}</p></details>)}</div></Container></section>;
}