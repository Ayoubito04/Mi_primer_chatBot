import React, { useEffect } from 'react';

const LandbotChat = () => {
  useEffect(() => {
    const initLandbot = () => {
      if (!window.myLandbot) {
        const s = document.createElement('script');
        s.type = "module";
        s.async = true;
        s.src = 'https://cdn.landbot.io/landbot-3/landbot-3.0.0.mjs';
        
        s.onload = () => {
          window.myLandbot = new window.Landbot.Livechat({
            configUrl: 'https://storage.googleapis.com/landbot.online/v3/H-3283813-2XVCQPBXEM3312WS/index.json',
          });
        };

        const x = document.getElementsByTagName('script')[0];
        x.parentNode.insertBefore(s, x);
      }
    };

    // Añadimos los listeners para cargar el bot al mover el ratón o tocar la pantalla (optimización)
    window.addEventListener('mouseover', initLandbot, { once: true });
    window.addEventListener('touchstart', initLandbot, { once: true });

    // Limpieza al desmontar el componente
    return () => {
      window.removeEventListener('mouseover', initLandbot);
      window.removeEventListener('touchstart', initLandbot);
    };
  }, []);

  return null; // El bot se renderiza como un widget flotante, no necesita HTML propio
};

export default LandbotChat;