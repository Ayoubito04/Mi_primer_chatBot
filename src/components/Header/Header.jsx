import React from 'react';
import {useState} from 'react';
import './Header.css';
import logo from '../../assets/logo.png' ;
import LandbotChat from '../ChatBot/ChatBot';
import {useNavigate} from 'react-router-dom';






const Header=()=>{
     const [menu,setMenu]=useState(false);
     const toggleMenu=()=>{
         setMenu(!menu);
     }
     
         const navigate=useNavigate();
const handleClick=()=>{
    navigate('./faq')
    setMenu(false);
    
}
const HomeClick=()=>{
    navigate('./')
    setMenu(false);
}
const FormClick=()=>{
      navigate('./form')
      setMenu(false);
}     
   
    return(
         <header>
              <h1>
                <img src={logo} alt="logo"
                style={{width: '200px', height: '200px'}} />
              </h1>
              <div className={`hamburger ${menu ? 'active' : ''}`}
              onClick={toggleMenu}>
                <span></span><span></span><span></span>
              </div>
            <nav className={menu ? 'menu-open':''}>
                <ul>
                    <li onClick={FormClick}>Reserva tu habitación ahora</li>
                    <li onClick={handleClick}>Preguntas frecuentes</li>
                      <li onClick={HomeClick}>Home</li>
        
                </ul>
            </nav>
            <LandbotChat />
         

         </header>
    )

}

export default Header;