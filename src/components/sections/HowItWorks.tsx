import { Brain, MessageCircle, Smartphone, Sprout } from "lucide-react";
import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

const features = [
  { icon: Sprout, text: "the AI that gets your relationships, because it was built with psychologists." },
  { icon: Smartphone, text: "seamlessly integrates into your WhatsApp." },
  { icon: MessageCircle, text: "from 1:1 support to AI-enhanced group chats, take every convo deeper." },
  { icon: Brain, text: "unlock personalized insights for a social & emotional glow-up." },
];

export default function HowItWorks() {
  return <section className="section how-section" id="how-it-works"><Container>
    <Reveal><p className="eyebrow">a little help for your social life</p><h2 className="section-heading">more meaningful moments,<br />with your people.</h2></Reveal>
    <div className="feature-grid">{features.map(({ icon: Icon, text }, index) => <Reveal key={text} delay={index * 0.08}><article className={`feature-card feature-${index + 1}`}><Icon size={31} strokeWidth={1.6} /><p>{text}</p></article></Reveal>)}</div>
  </Container></section>;
}