import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Solutions from "./components/Solutions"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="main-div">
      <Navbar />
      <Hero />
      <About />
      <Solutions />
      <Contact />
      <Footer />
    </div>
  )
}