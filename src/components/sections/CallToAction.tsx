import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

export default function CallToAction() {
  return <section className="cta-section" id="try"><Container><Reveal><p className="eyebrow">your people are worth it</p><h2>ready to feel more connected?</h2><p>bring a little more intention to the conversations that matter.</p><a className="button-light" href="mailto:hello@malgu.com">get in touch ↗</a></Reveal></Container></section>;
}