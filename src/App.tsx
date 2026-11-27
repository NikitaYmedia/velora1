import { useReveal } from "./hooks/useReveal";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Lookbook } from "./components/Lookbook";
import { Services } from "./components/Services";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  useReveal();

  return (
    <main>
      <Hero />
      <About />
      <Lookbook />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
