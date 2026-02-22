import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Synergy } from './components/Synergy';
import { Process } from './components/Process';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';
import { ExamplesView } from './components/ExamplesView';
import { ProjectsView } from './components/ProjectsView';
import { ImprintView } from './components/ImprintView';
import { PrivacyView } from './components/PrivacyView';
import { BookingModal } from './components/BookingModal';
import { CookieBanner } from './components/CookieBanner';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [runtergescrollt, set_runtergescrollt] = useState(false);
  const [welche_seite, set_welche_seite] = useState<'home' | 'examples' | 'portfolio' | 'imprint' | 'privacy'>('home');
  const [termin_offen, set_termin_offen] = useState(false);
  
  // Scroll balken zeug
  const { scrollYProgress } = useScroll();
  const skala_x_ding = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const maus_update = (ev: MouseEvent) => {
      if (containerRef.current) {
        containerRef.current.style.setProperty('--x', `${ev.clientX}px`);
        containerRef.current.style.setProperty('--y', `${ev.clientY}px`);
      }
    };
    
    const guck_ob_scroll = () => {
        set_runtergescrollt(window.scrollY > 50);
    };

    window.addEventListener('mousemove', maus_update);
    window.addEventListener('scroll', guck_ob_scroll);
    return () => {
        window.removeEventListener('mousemove', maus_update);
        window.removeEventListener('scroll', guck_ob_scroll);
    };
  }, []);

  const mach_beispiele_auf = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      set_welche_seite('examples');
  };

  const mach_portfolio_auf = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set_welche_seite('portfolio');
  };

  const mach_impressum_auf = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set_welche_seite('imprint');
  };

  const mach_datenschutz_auf = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set_welche_seite('privacy');
  };

  const geh_zurueck_home = () => {
      set_welche_seite('home');
      setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
  };

  const mach_buchung_auf = () => {
      set_termin_offen(true);
  };

  const BewegDing = motion.div as any;
  const BewegNav = motion.nav as any;

  return (
    <div 
      ref={containerRef}
      className="min-h-screen font-sans text-slate-200 relative bg-[#020202] overflow-x-hidden w-full"
    >
      <div className="spotlight" />
      
      <BookingModal 
        isOpen={termin_offen} 
        onClose={() => set_termin_offen(false)} 
        onOpenPrivacy={mach_datenschutz_auf}
      />
      
      <CookieBanner />

      {/* Scroll balken oben */}
      <BewegDing
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[70]"
        style={{ scaleX: skala_x_ding }}
      />

      {/* Das ding ganz oben */}
      <div className="fixed top-0 left-0 w-full z-[60] bg-accent text-black font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest py-2 text-center shadow-[0_0_20px_rgba(0,229,255,0.3)]">
         Nur noch 1 Platz frei für diesen Monat
      </div>

      {/* Schwebendes Menü (Nur auf Home) */}
      <div className={`fixed top-12 md:top-14 left-0 w-full z-50 flex justify-center px-4 pointer-events-none transition-opacity duration-500 ${welche_seite !== 'home' ? 'opacity-0' : 'opacity-100'}`}>
        <BewegNav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-auto glass-pill rounded-full px-5 py-3 md:px-8 md:py-4 flex items-center justify-between md:justify-center gap-4 md:gap-12 transition-all duration-500 w-full max-w-[90%] md:w-auto md:max-w-none ${runtergescrollt ? 'scale-95 md:scale-90' : 'scale-100'}`}
        >
            <a href="#" className="font-serif text-base md:text-lg font-bold text-white tracking-wide hover:text-accent transition-colors whitespace-nowrap">
              D.J. HÜTGENS
            </a>
            
            <div className="hidden md:flex items-center gap-8 text-[10px] font-mono tracking-widest text-slate-400">
                <a href="#services" className="hover:text-white transition-colors">LÖSUNGEN</a>
                <a href="#process" className="hover:text-white transition-colors">ABLAUF</a>
                <a href="#skills" className="hover:text-white transition-colors">EXPERTISE</a>
            </div>

            <button 
              onClick={mach_buchung_auf}
              className="flex items-center px-4 py-2 bg-accent text-black text-[9px] md:text-[10px] font-bold tracking-widest rounded-full hover:bg-white transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(0,229,255,0.4)] whitespace-nowrap"
            >
              TERMIN <span className="hidden md:inline pl-1">VEREINBAREN</span>
            </button>
        </BewegNav>
      </div>

      <main className="relative z-10 pt-8 w-full overflow-hidden">
        <AnimatePresence mode="wait">
            {welche_seite === 'home' && (
                <BewegDing
                    key="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full"
                >
                    <Hero />
                    <Services onOpenExamples={mach_beispiele_auf} onOpenPortfolio={mach_portfolio_auf} />
                    <Synergy />
                    <Process />
                    <Skills />
                    <Footer onOpenImprint={mach_impressum_auf} onOpenPrivacy={mach_datenschutz_auf} />
                </BewegDing>
            )}
            
            {welche_seite === 'examples' && (
                <ExamplesView 
                    onBack={geh_zurueck_home} 
                    onContact={mach_buchung_auf}
                    onOpenImprint={mach_impressum_auf}
                    onOpenPrivacy={mach_datenschutz_auf}
                />
            )}

            {welche_seite === 'portfolio' && (
                <ProjectsView 
                    onBack={geh_zurueck_home} 
                    onContact={mach_buchung_auf}
                    onOpenImprint={mach_impressum_auf}
                    onOpenPrivacy={mach_datenschutz_auf}
                />
            )}

            {welche_seite === 'imprint' && (
                <ImprintView onBack={geh_zurueck_home} />
            )}

            {welche_seite === 'privacy' && (
                <PrivacyView onBack={geh_zurueck_home} />
            )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;