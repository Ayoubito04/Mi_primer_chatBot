import React from 'react';
import './Form.css';

const Form=()=>{
       return(
             <form action="">
                <input type="text" placeholder='Nombre'/>
                <input type="text" placeholder='Apellido'/>
                <input type="text" placeholder='Email'/>
                <input type="text" placeholder='Telefono'/>
                 <input type="text" placeholder='ida'/>
                 <input type="text" placeholder="salida" />
                <input type="text" placeholder="numero de personas" />
                <button>Reservar</button>
                <p><a href="">Si no sabes como registar puedes contactarnos al :34 928 000 000</a></p>

             </form>
       )
}
export default Form;