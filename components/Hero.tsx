import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const mein_malfeld = useRef<HTMLCanvasElement>(null); // hier mal ich drauf
  const { scrollY: scrollding } = useScroll(); // gucken wie weit runter
  
  // bewegung zeug für text wenn man scrollt
  const y_text_ding = useTransform(scrollding, [0, 500], [0, 150]);
  const sichtbarkeit_text = useTransform(scrollding, [0, 400], [1, 0]);

  useEffect(() => {
    const leinwand = mein_malfeld.current;
    if (!leinwand) return; // wenn nix da dann tschüss
    const pinsel = leinwand.getContext('2d', { alpha: true }); // brauch ich zum malen
    if (!pinsel) return;

    // checken ob bildschirm krass is (retina und so)
    let bildschirm_faktor = window.devicePixelRatio || 1;
    // nicht zu krass machen sonst laggt es bei oma
    bildschirm_faktor = bildschirm_faktor > 2 ? 2 : bildschirm_faktor;

    let breite = window.innerWidth;
    let hoehe = window.innerHeight;

    const mach_groesse_richtig = () => {
        breite = window.innerWidth;
        hoehe = window.innerHeight;
        leinwand.width = breite * bildschirm_faktor;
        leinwand.height = hoehe * bildschirm_faktor;
        pinsel.scale(bildschirm_faktor, bildschirm_faktor);
        // hier nix css machen sonst kaputt
    };

    mach_groesse_richtig();

    // gucken ob handy oder pc
    const ist_handy = breite < 768;
    // handy kriegt weniger bälle sonst explodiert akku
    const anzahl_bälle = ist_handy ? 25 : 120; 
    const farben_liste = ['rgba(255, 255, 255, 0.8)', 'rgba(0, 229, 255, 0.8)'];
    
    // hier merk ich mir wo maus is und wo bälle hin sollen
    const maus_pos = { x: breite / 2, y: hoehe / 2 };
    const ziel_pos = { x: breite / 2, y: hoehe / 2 };
    
    // meine bälle liste
    const bälle_liste: { 
        x: number; 
        y: number; 
        start_x: number; 
        start_y: number; 
        dicke: number; 
        dichte: number; 
        farbe: string;
        winkel: number;
    }[] = [];

    // bälle bauen
    for (let i = 0; i < anzahl_bälle; i++) {
      const start_x = Math.random() * breite;
      const start_y = Math.random() * hoehe;
      bälle_liste.push({
        x: start_x,
        y: start_y,
        start_x: start_x,
        start_y: start_y,
        dicke: Math.random() * 2,
        dichte: (Math.random() * 20) + 1,
        farbe: farben_liste[Math.floor(Math.random() * farben_liste.length)],
        winkel: Math.random() * 360,
      });
    }

    let frame_nummer: number;

    const mach_bewegung = () => {
      pinsel.clearRect(0, 0, breite, hoehe); // alles weg radieren
      
      if (ist_handy) {
        // auf handy von alleine bewegen weil keiner tippt
        ziel_pos.x = (breite / 2) + Math.sin(Date.now() / 2000) * 50;
        ziel_pos.y = (hoehe / 2) + Math.cos(Date.now() / 2000) * 50;
      } else {
        // maus hinterher laufen aber chillig
        ziel_pos.x += (maus_pos.x - ziel_pos.x) * 0.08;
        ziel_pos.y += (maus_pos.y - ziel_pos.y) * 0.08;
      }

      for (let i = 0; i < anzahl_bälle; i++) {
        const ball = bälle_liste[i];
        ball.winkel += 0.01; // drehen
        const wackel_x = Math.sin(ball.winkel) * 10;
        const wackel_y = Math.cos(ball.winkel) * 10;

        const abstand_maus_x = (ziel_pos.x - breite / 2) * 0.04 * ball.dichte;
        const abstand_maus_y = (ziel_pos.y - hoehe / 2) * 0.04 * ball.dichte;

        ball.x = ball.start_x + wackel_x - abstand_maus_x;
        ball.y = ball.start_y + wackel_y - abstand_maus_y;
        
        // malen jetzt
        pinsel.beginPath();
        pinsel.arc(ball.x, ball.y, ball.dicke, 0, Math.PI * 2);
        pinsel.fillStyle = ball.farbe;
        pinsel.fill();
      }

      frame_nummer = requestAnimationFrame(mach_bewegung);
    };

    const wenn_fenster_anders = () => {
      mach_groesse_richtig();
    };

    const wenn_maus_bewegt = (e: MouseEvent) => {
        const kasten = leinwand.getBoundingClientRect();
        maus_pos.x = e.clientX - kasten.left;
        maus_pos.y = e.clientY - kasten.top;
    };

    window.addEventListener('resize', wenn_fenster_anders);
    if (!ist_handy) {
        window.addEventListener('mousemove', wenn_maus_bewegt);
    }
    mach_bewegung(); // los gehts

    return () => {
      window.removeEventListener('resize', wenn_fenster_anders);
      window.removeEventListener('mousemove', wenn_maus_bewegt);
      cancelAnimationFrame(frame_nummer);
    };
  }, []);

  const BewegDing = motion.div as any;
  const BewegUeberschrift = motion.h1 as any;
  const BewegSpan = motion.span as any;

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#020202]">
      {/* Das Canvas ding hier */}
      <canvas ref={mein_malfeld} className="absolute inset-0 w-full h-full z-[1] opacity-70 gpu-accelerated" />

      {/* Dunkel machen am rand */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none z-[2]"></div>
      
      <div className="relative z-10 container mx-auto px-6">
        <BewegDing
          style={{ y: y_text_ding, opacity: sichtbarkeit_text }}
          className="max-w-6xl mx-auto text-center w-full"
        >
          <BewegUeberschrift 
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-serif font-medium text-white mb-8 tracking-tighter leading-[1.2] md:leading-[1.1] break-words hyphens-auto"
          >
            Webentwicklung <br className="hidden md:block" />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-b from-slate-400 to-slate-700 font-normal relative inline-block text-2xl sm:text-3xl md:text-5xl lg:text-[5rem] mt-2 break-words hyphens-auto">
              & KI-Prozessautomatisierung
              <BewegSpan 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 1.2, ease: "circOut" }}
                className="absolute -bottom-2 left-0 w-full h-[1px] bg-accent/30 hidden md:block origin-left"
              />
            </span>
          </BewegUeberschrift>
          
          <BewegDing 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="flex flex-col items-center gap-12 mt-10"
          >
            <p className="text-base md:text-xl text-slate-400 max-w-2xl leading-relaxed font-light text-center px-4">
                Ich biete technische Lösungen an der Schnittstelle zwischen moderner <span className="text-white">Webpräsenz</span> und intelligenter <span className="text-accent">Datenverarbeitung</span>.
            </p>

            <a 
              href="#services" 
              className="group relative flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/20 hover:border-accent/50 hover:bg-white/5 transition-all duration-300 gpu-accelerated"
            >
               <ArrowDown className="text-white group-hover:text-accent group-hover:translate-y-1 transition-all duration-300" strokeWidth={1} />
               <div className="absolute inset-0 rounded-full border border-white/10 scale-100 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            </a>
          </BewegDing>
        </BewegDing>
      </div>
    </div>
  );
};