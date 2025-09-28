import About from "./components/About"
import Home from "./components/Home"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Projects from "./components/Projects"
import Contact from "./components/Contact" 
import Navbar from "./common/Navbar"
import Footer from "./common/Footer"
function App() {
 

  return ( 
    <div className=" text-white ">
    <BrowserRouter> 
        <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}></Route>
      

      <Route path="/about" element={<About/>}></Route>
      <Route path='/projects' element={<Projects/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
     </Routes>
     <Footer/>

    </BrowserRouter> </div>
  )
}

export default App
