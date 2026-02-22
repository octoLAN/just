import React from 'react';
import { Reveal } from './Reveal';
import { COMBO_LISTE } from '../constants'; // namen geändert

export const Synergy: React.FC = () => {
  return (
    <section id="synergy" className="py-32 bg-[#020202] relative">
      <div className="container mx-auto px-6 relative z-10">
        <Reveal direction="down">
          <div className="mb-24 text-center max-w-4xl mx-auto">
             <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Mehrwert</span>
             <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                Einsatzbeispiele: <span className="italic text-slate-500">Die Synergie</span> beider Systeme
             </h2>
             <p className="text-slate-400 font-light">
                Die Kombination aus einer WordPress-Webseite und einer Opal-Anwendung ermöglicht es, manuelle Prozesse im Hintergrund zu automatisieren.
             </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {COMBO_LISTE.map((ding, nummer) => (
            // mal von links mal von rechts
            <Reveal key={nummer} delay={nummer * 0.15} direction={nummer % 2 === 0 ? "left" : "right"}>
                 <div className="group relative p-10 h-full rounded-4xl glass-panel transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                    
                    {/* Nummer im hintergrund */}
                    <div className="absolute top-4 right-8 text-8xl font-serif text-white/[0.02] group-hover:text-white/[0.05] transition-colors pointer-events-none italic">
                        {nummer + 1}
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-xl font-serif text-white mb-4 group-hover:text-accent transition-colors duration-500">
                            {ding.area}
                        </h3>
                        <p className="text-slate-400 font-light text-sm leading-relaxed max-w-xs group-hover:text-slate-200 transition-colors duration-500">
                            {ding.function}
                        </p>
                    </div>
                    
                    {/* Strich unten */}
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent transition-all duration-700 ease-out group-hover:w-full"></div>
                </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};