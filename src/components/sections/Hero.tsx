import { motion, useReducedMotion } from "framer-motion";
import Container from "../layout/Container";
import Reveal from "../ui/Reveal";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero">
      <Container>
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <h1>the <span className="ai-word">AI<span className="sparkle">✦</span></span> for your<br className="desktop-break" /> social life</h1>
          <p className="hero-subtitle">feel more connected to your <span>friends</span></p>
          <div className="hero-actions">
            <a className="button-primary" href="#try">try it</a>
            <div className="review-pill">5-STAR REVIEWS <span aria-label="5 stars">★ ★ ★ ★ ★</span></div>
          </div>
        </motion.div>
        <Reveal className="hero-art">
          <div className="product-stack" aria-label="Illustration of MALGU product screens">
            <div className="product-card card-back"><div className="fake-top" /><div className="fake-line" /><div className="fake-message" /></div>
            <div className="product-card card-middle"><div className="fake-top" /><div className="fake-line short" /><div className="fake-message" /></div>
            <div className="product-card card-front"><div className="fake-top" /><div className="fake-line" /><div className="fake-message" /><div className="fake-line short" /></div>
          </div>
          <div className="insight-card"><span className="plant">🪴</span><p><strong>the AI that gets your relationships,</strong> because it was built with psychologists.</p></div>
        </Reveal>
      </Container>
    </section>
  );
}