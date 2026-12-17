import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return <main className="not-found"><p className="wordmark">MALGU<span>✳</span></p><h1>this page wandered off.</h1><Link to="/" className="button-primary">back home</Link></main>;
}