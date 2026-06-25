import About from "./components/About";
import Contact from "./components/Contact";
import Dishes from "./components/Dishes";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <Dishes />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;