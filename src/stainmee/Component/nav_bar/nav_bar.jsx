
import Home from "../../Page/Home/Home.jsx"
import { useEffect, useRef } from 'react';
import About from "../../Page/About/About.jsx"
import Contact from "../../Page/Contact/contact.jsx"
import Arrow from "../Arrow/Arrow.jsx"
import HomeFooter from "../Footer/HomeFooter.jsx"

import React, { useState } from 'react';
import './nav_bar.css'
function NavBar() {
  const [selectedComponent, setSelectedComponent] = useState('HOME');
  
  return (
    <>
   
    <div className="page-container">
         <Arrow/>
  <div className="web_body">
    <div className='navbar_container'>
    <div className='navbar'>
    <div className="navbar_Button">
    <h1  onClick={() => setSelectedComponent('HOME')} className='HOME'>HOME</h1>
     <h1 className='ABOUT' onClick={() => setSelectedComponent('ABOUT')}>ABOUT</h1><h1 className='CONTACT' onClick={() => setSelectedComponent('CONTACT')}>CONTACT</h1></div>
      </div></div>
     
        {selectedComponent === 'HOME' && <Home />}
        {selectedComponent === 'ABOUT' && <About />}
        {selectedComponent === 'CONTACT' && <Contact />}
        
 
         </div>

         <HomeFooter/>
     </div>
    </>
  );
}

export default NavBar;
