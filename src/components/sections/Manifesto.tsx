import { HeartHandshake, ScanEye, PartyPopper } from "lucide-react";import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

const beliefs = [
  { icon: ScanEye, title: "reflection", copy: "reflection is the foundation of deeper connection. understanding ourselves helps us understand each other." },
  { icon: PartyPopper, title: "playfulness", copy: "life doesn't need to feel heavy. it should be playful, curious and social." },
  { icon: HeartHandshake, title: "support", copy: "AI can be your trusted sidekick for human connection, without getting in the way of being human." },
];

export default function Manifesto() {
  return <section className="section manifesto-section" id="manifesto"><Container><Reveal><p className="eyebrow">what we believe</p><h2 className="section-heading">technology should bring us closer.</h2></Reveal><div className="belief-grid">{beliefs.map(({ icon: Icon, title, copy }, index) => <Reveal key={title} delay={index * 0.08}><article className={`belief-card belief-${index + 1}`}><Icon size={42} strokeWidth={1.5} /><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div></Container></section>;
}