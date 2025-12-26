import React from 'react';
import './FAQ.css';
import { useState } from 'react';

const FAQ = () => {

   const [show, setShow] = useState(false);
   const toggleShow = () => {
      setShow(!show);
   }


   return (
      <div className='faq'>
         <ul>
            <li>
               <h2>¿Se pueden llevar mascotas?</h2>
               <button onClick={toggleShow}>Ver más <span></span></button>
               <p style={{display:show ? 'block' :'none'}}>No,no se pueden llevar mascotas</p>
            </li>
            <li>
               <h2>¿Qué servicios ofrecemos?</h2>
               <button onClick={toggleShow}>Ver más <span></span></button>
               <p style={{display:show ? 'block' :'none'}}>Ofrecemos servicios de limpieza, seguridad y comodidad para que puedas disfrutar de tu estadía,spa y restaurante con menus muy diversos</p>
            </li>
            <li>
               <h2>¿Hay dietas para personas con alergias o intolerancias?</h2>
               <button onClick={toggleShow}>Ver más <span></span></button>
               <p style={{display:show ? 'block' :'none'}}>Sí,tenemos dietas para personas con alergias o intolerancias</p>
            </li>
            <li>
               <h2>¿Cuantos días de antelación debo reservar?</h2>
               <button onClick={toggleShow}>Ver más <span></span></button>
               <p style={{display:show ? 'block' :'none'}}>Debes reservar al menos 2 semanas antes de tu estadía</p>
            </li>
         </ul>

      </div>
   )

}
export default FAQ;