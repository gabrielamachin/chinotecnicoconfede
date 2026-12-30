import Hero from "./components/Hero";
import About from "./components/About";
import Sample from "./components/Sample";
import Resources from "./components/Resources";
import Socials from "./components/Socials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Sample />
        <Resources />
        <Socials />
      </main>
      <Footer />
    </>
  );
}
