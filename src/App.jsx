import Navbar from "../src/Components/Navbar/Navbar"
import About from "./Components/About/About"
import Experience from "./Components/Experience/Experience"
import Footer from "./Components/Footer/Footer"
import Home from "./Components/Home/Home"
import Projects from "./Components/Project/Projects"


function App() {
 

  return (
    <>
      <div className="bg-[#171d32] h-auto w-full overflow-hidden">
        <Navbar/>
        <Home/>
        <About/>
        <Experience/>
        <Projects/>
        <Footer/>
      </div>
    </>
  )
}

export default App
