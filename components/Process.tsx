import React from 'react';
import { Reveal } from './Reveal';
import { ABLAUF_PLAN } from '../constants'; // neuer name

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-40 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Reveal direction="down">
            <div className="text-center mb-32">
                <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Workflow</span>
                <h2 className="text-5xl md:text-7xl font-serif text-white">
                    Projektablauf
                </h2>
            </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative max-w-6xl mx-auto">
          {/* Die krumme linie im hintergrund (nur pc) */}
          <svg className="hidden md:block absolute top-[60px] left-0 w-full h-24 pointer-events-none z-0 opacity-20" preserveAspectRatio="none">
             <path d="M 100 20 C 300 20, 300 20, 500 20 C 700 20, 700 20, 1100 20" stroke="white" strokeWidth="1" fill="transparent" strokeDasharray="5 5" />
          </svg>

          {ABLAUF_PLAN.map((schritt, i) => (
            <Reveal key={i} delay={i * 0.3} direction="right">
              <div className="group relative text-center md:text-left pt-10 md:pt-0">
                
                <div className="relative w-20 h-20 mx-auto md:mx-0 mb-8 flex items-center justify-center rounded-full glass-panel group-hover:scale-110 transition-all duration-500 z-10">
                    <span className="text-2xl font-serif italic text-white group-hover:text-accent transition-colors">0{schritt.stepNumber}</span>
                </div>
                
                <h3 className="text-xl font-bold font-serif text-white mb-4 group-hover:text-accent transition-colors">{schritt.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed text-sm pr-4">
                  {schritt.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};