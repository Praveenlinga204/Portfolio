import Navbar from "../src/Components/Navbar/Navbar"
import About from "./Components/About/About"
import Experience from "./Components/Experience/Experience"
import Home from "./Components/Home/Home"


function App() {
 

  return (
    <>
      <div className="bg-[#171d32] h-auto w-full overflow-hidden">
        <Navbar/>
        <Home/>
        <About/>
        <Experience/>
      </div>
    </>
  )
}

export default App
