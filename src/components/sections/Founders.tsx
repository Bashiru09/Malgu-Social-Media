import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

const founders = [{ name: "stelio ✨", role: "chief vibe officer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85" }, { name: "thomas 🪐", role: "chief AI whisperer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85" }];

export default function Founders() {
  return <section className="section founders-section"><Container><Reveal><p className="eyebrow">the people behind MALGU</p><h2 className="section-heading">meet the founders</h2></Reveal><div className="founder-grid">{founders.map((founder, index) => <Reveal key={founder.name} delay={index * 0.1}><article className="founder-card"><img src={founder.image} alt={`Portrait placeholder for ${founder.name}`} /><div><h3>{founder.name}</h3><p>{founder.role}</p></div></article></Reveal>)}</div></Container></section>;
}