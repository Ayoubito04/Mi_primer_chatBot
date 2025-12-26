 import React from 'react';
 import { useEffect,useState } from 'react';
 import {FaArrowAltCircleLeft,FaArrowAltCircleRight} from 'react-icons/fa';
 import './Main.css';
  const Main=()=>{
       const [currentIndex,setCurrentIndex]=useState(0);
  const images = [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000", // Fachada Hotel Lujo
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000", // Piscina infinita
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000", // Jardines y exteriores
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000", // Habitación Suite
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000", // Recepción/Lobby
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000", // Buffet Desayuno
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000", // Playa frente al hotel
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000"  // Amanecer en la costa
];
       const prevIndex=()=>{
        setCurrentIndex(currentIndex-1);
        //Una vez tengamos eso
        if(currentIndex-1){
            setCurrentIndex(images.length-1);//Una vez que llegue al final de la lista

            setCurrentIndex(0);//Volverá al inicio
         
        }
       }
       const nextIndex=()=>{
        setCurrentIndex(currentIndex+1);
        if(currentIndex+1>images.length-1){//Si el inide es mayor que la longitud de la lista
            setCurrentIndex(0);
        }
        
       }
       useEffect(()=>{
        const timer=setInterval(()=>{
            nextIndex();
        },300000);
        return()=>clearInterval(timer);
       },[currentIndex]);
       return(
           <div className='main'>
               <img src={images[currentIndex]} alt=""
               key={currentIndex} className='fade-animation' />
               <FaArrowAltCircleLeft onClick={prevIndex}
               className='prev'/>
               <FaArrowAltCircleRight onClick={nextIndex}
               className='next'/>
           </div>
       )
    }
  export default Main;