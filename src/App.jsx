
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Navbar from './components/Navbar'
import Product from './pages/Product'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'



function App() {
  
  return (
    <div>  
     <Navbar/> 
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/service" element={<Service />} />
      <Route path="/product" element={<Product />} />
      <Route path="/contact" element={<Contact/>} />
      </Routes>
      <ScrollToTop/> 
     <Footer/>
    </div>
  )
}

export default App
