import React from 'react';
import { Reveal } from './Reveal';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

// wird glaub ich nicht benutzt aber egal
export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-black">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Referenzen</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                AKTUELLE <span className="text-slate-700">PROJEKTE</span>
              </h2>
            </div>
            <p className="text-slate-400 max-w-sm text-sm">
              Ausgewählte Arbeiten, die Design, Funktionalität und Performance vereinen.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Projekt 1 */}
          <Reveal>
            <a href="https://innowelt-studios.de" target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-video bg-card overflow-hidden mb-6 transition-colors duration-500">
                {/* Platzhalter */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black group-hover:scale-105 transition-transform duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-6xl font-bold text-white tracking-tighter">INNO</span>
                </div>
                <div className="absolute top-6 right-6 p-3 bg-black border border-white/20 rounded-full group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all">
                  <ArrowUpRight size={24} />
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">Innowelt Studios</h3>
                    <p className="text-slate-500 mt-2">Webdesign & Branding Agentur</p>
                </div>
                <span className="text-xs font-mono text-slate-600 px-2 py-1 uppercase">Online</span>
              </div>
            </a>
          </Reveal>

          {/* Projekt 2 */}
          <Reveal delay={0.2}>
            <a href="https://digiwelt.pro" target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-video bg-card overflow-hidden mb-6 transition-colors duration-500">
                 {/* Noch ein platzhalter */}
                 <div className="absolute inset-0 bg-gradient-to-bl from-slate-900 to-black group-hover:scale-105 transition-transform duration-700"></div>
                 <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-6xl font-bold text-white tracking-tighter">DIGI</span>
                </div>
                <div className="absolute top-6 right-6 p-3 bg-black border border-white/20 rounded-full group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all">
                  <ArrowUpRight size={24} />
                </div>
              </div>
               <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors">Digiwelt Pro</h3>
                    <p className="text-slate-500 mt-2">Digitale Lösungen & Consulting</p>
                </div>
                <span className="text-xs font-mono text-slate-600 px-2 py-1 uppercase">Online</span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};