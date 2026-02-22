import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Reveal } from './Reveal';
import { KRASSE_PC_SKILLS, CODE_ZEUG } from '../constants'; // hab namen geändert

interface BalkenInfos {
    name: string;
    level: number;
    fullMark: number;
    delay: number;
}

const BalkenDing: React.FC<BalkenInfos> = ({ name, level, fullMark, delay }) => {
    const hier = useRef(null);
    const sieht_man = useInView(hier, { once: true, margin: "-10% 0px -10% 0px" });
    const wie_viel_prozent = (level / fullMark) * 100;

    const BewegDing = motion.div as any;

    return (
        <div ref={hier} className="mb-8 last:mb-0 group">
            <div className="flex justify-between items-end mb-3">
                <span className="font-serif text-lg text-slate-200 group-hover:text-white transition-colors">{name}</span>
                <span className="font-mono text-[10px] text-accent opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                    {level} / {fullMark}
                </span>
            </div>
            
            {/* Der strich hintergrund */}
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                {/* Das bunte ding das sich füllt */}
                <BewegDing
                    className="h-full bg-accent rounded-full shadow-[0_0_15px_rgba(0,229,255,0.6)]"
                    initial={{ width: 0 }}
                    animate={{ width: sieht_man ? `${wie_viel_prozent}%` : 0 }}
                    transition={{ duration: 1.2, delay: delay, ease: [0.22, 1, 0.36, 1] }}
                />
            </div>
        </div>
    );
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-40 bg-[#020202]">
      <div className="container mx-auto px-6">
        <Reveal>
            <div className="mb-24 pb-10">
                <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                    Fähigkeiten
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                    Expertise
                </h2>
                <p className="text-slate-400 font-light text-lg max-w-2xl">
                    Ständig wachsendes Skillset durch kontinuierliche Weiterbildung
                </p>
            </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32">
          
          {/* EDV Kram */}
          <div>
              <div className="mb-10">
                  <h3 className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-8">01 — EDV</h3>
                  <div>
                    {KRASSE_PC_SKILLS.map((können, i) => (
                        <BalkenDing 
                            key={i} 
                            name={können.name} 
                            level={können.level} 
                            fullMark={können.fullMark}
                            delay={i * 0.1} 
                        />
                    ))}
                  </div>
              </div>
          </div>

          {/* Code Kram */}
          <div>
             <div className="mb-10">
                  <h3 className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-8">02 — Programmiersprachen</h3>
                  <div>
                    {CODE_ZEUG.map((können, i) => (
                        <BalkenDing 
                            key={i} 
                            name={können.name} 
                            level={können.level} 
                            fullMark={können.fullMark}
                            delay={0.2 + (i * 0.1)} 
                        />
                    ))}
                  </div>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
};