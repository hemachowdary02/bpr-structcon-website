import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Services from "../components/Services";
import Footer from "../components/Footer";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Stats />
      <About />
      <Projects />
      <Contact />
      <Services />
      <Footer />
    </>
  );
}