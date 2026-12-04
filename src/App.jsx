import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Agenda from "./components/Agenda";
import Partners from "./components/Partners";
import Footer from "./components/Footer";
import Poster from "./components/Poster";
import { asset } from "./utils/asset";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div
          className="landing-bg"
          style={{ "--landing-bg-image": `url(${asset("/bg-landing.webp")})` }}
        >
          <About />
          <Agenda />
          <Poster />
        </div>
        <Partners />
      </main>
      <Footer />
    </>
  );
}

export default App;
