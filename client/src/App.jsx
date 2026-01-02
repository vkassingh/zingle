import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom';
import About from './components/About'
import Contact from './components/Contact'
import Home from './pages/Home';

function App() {
 

  return (
   <Routes>
     <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
       <Route path='/contact' element={<Contact />} />
   </Routes>
  )
}

export default App
