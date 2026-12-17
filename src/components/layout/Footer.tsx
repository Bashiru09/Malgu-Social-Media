import Container from "./Container";

export default function Footer() {
  return <footer className="footer"><Container className="footer-inner"><a className="wordmark" href="/">MALGU<span>✳</span></a><p>© {new Date().getFullYear()} MALGU. Made for human connection.</p><div><a href="#manifesto">manifesto</a><a href="#faq">FAQ</a><a href="mailto:hello@malgu.com">contact</a></div></Container></footer>;
}