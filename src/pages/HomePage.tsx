import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import HowItWorks from "../components/sections/HowItWorks";
import StatBand from "../components/sections/StatBand";
import Testimonials from "../components/sections/Testimonials";
import Founders from "../components/sections/Founders";
import LogoMarquee from "../components/sections/LogoMarquee";
import Manifesto from "../components/sections/Manifesto";
import FAQ from "../components/sections/FAQ";
import CallToAction from "../components/sections/CallToAction";

export default function HomePage() {
  return <><Navbar /><main><Hero /><HowItWorks /><StatBand /><Testimonials /><Founders /><LogoMarquee /><Manifesto /><FAQ /><CallToAction /></main><Footer /></>;
}