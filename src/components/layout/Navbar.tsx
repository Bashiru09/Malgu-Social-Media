import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "./Container";

const links = [{ label: "manifesto", href: "#manifesto" }, { label: "how it works", href: "#how-it-works" }, { label: "FAQ", href: "#faq" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <Container className="nav-inner">
        <a className="wordmark" href="/" aria-label="MALGU home">MALGU<span>✳</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a className="nav-cta" href="#try">try it <span>↗</span></a>
        </nav>
        <button className="mobile-menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a href="#try" onClick={() => setOpen(false)}>try it ↗</a>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}