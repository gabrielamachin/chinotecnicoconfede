import Hero from "./components/Hero";
import About from "./components/About";
import Sample from "./components/Sample";
import Socials from "./components/Socials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Sample />
        <Socials />
      </main>
      <Footer />
    </>
  );
}
