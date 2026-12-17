import Container from "../layout/Container";

const logos = ["STANFORD", "Oxford", "facebook", "Spotify", "BeReal", "NPR"];

export default function LogoMarquee() {
  return <section className="logo-section"><Container><p className="eyebrow">team assembled from</p></Container><div className="marquee" aria-label="Team backgrounds"><div className="marquee-track">{[...logos, ...logos].map((logo, index) => <span key={`${logo}-${index}`}>{logo}</span>)}</div></div></section>;
}