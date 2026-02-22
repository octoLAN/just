import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Reveal } from './Reveal';
import { LayoutTemplate, Smartphone, CheckCircle, Database, Zap, ArrowUpRight, ArrowRight, Mail, AlertCircle, FileSpreadsheet, Check } from 'lucide-react';

interface ServicesProps {
  onOpenExamples: () => void;
  onOpenPortfolio: () => void;
}

// --- Das vergleichs dingens ---
const VergleichsDings = () => {
    const [wo_ist_balken, set_wo_ist_balken] = useState(50);
    const [zieht_wer, set_zieht_wer] = useState(false);
    const [kasten_breite, set_kasten_breite] = useState(0);
    const kasten_ref = useRef<HTMLDivElement>(null);
  
    // hier mach ich das die breite immer stimmt sonst sieht kacke aus
    useEffect(() => {
        if (!kasten_ref.current) return;
        
        const mach_breite_neu = () => {
            if(kasten_ref.current) {
                set_kasten_breite(kasten_ref.current.clientWidth);
            }
        };

        // einmal am anfang machen
        mach_breite_neu();

        const beobachter = new ResizeObserver(() => {
            mach_breite_neu();
        });

        beobachter.observe(kasten_ref.current);
        return () => beobachter.disconnect();
    }, []);

    const bewege_balken = useCallback((maus_x: number) => {
      if (kasten_ref.current) {
        const rechteck = kasten_ref.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(maus_x - rechteck.left, rechteck.width));
        const prozent = Math.max(0, Math.min((x / rechteck.width) * 100, 100));
        set_wo_ist_balken(prozent);
      }
    }, []);
  
    const wenn_maus_bewegt = (e: React.MouseEvent) => {
      if (zieht_wer) bewege_balken(e.clientX);
    };
  
    const wenn_finger_bewegt = (e: React.TouchEvent) => {
      if (zieht_wer) bewege_balken(e.touches[0].clientX);
    };
  
    const fang_an_ziehen = () => set_zieht_wer(true);
    const hoer_auf_ziehen = () => set_zieht_wer(false);

    return (
        <div 
            className="w-full max-w-5xl mx-auto my-16 select-none"
            onMouseUp={hoer_auf_ziehen}
            onTouchEnd={hoer_auf_ziehen}
            onMouseLeave={hoer_auf_ziehen} // sicherheitshalber stoppen
        >
             <div className="text-center mb-6">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                    Vom Chaos zur Struktur <span className="text-accent">in Sekunden.</span>
                </p>
             </div>

            <div 
                ref={kasten_ref}
                className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-2xl overflow-hidden cursor-ew-resize border border-white/10 shadow-2xl bg-[#0a0a0a]"
                onMouseMove={wenn_maus_bewegt}
                onTouchMove={wenn_finger_bewegt}
                onMouseDown={(e) => { fang_an_ziehen(); bewege_balken(e.clientX); }}
                onTouchStart={(e) => { fang_an_ziehen(); bewege_balken(e.touches[0].clientX); }}
            >
                {/* RECHTS (NACHHER) - Hinten */}
                <div className="absolute inset-0 w-full h-full bg-[#0f172a] p-4 md:p-8 flex flex-col">
                    <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                        <div className="bg-green-500/20 p-2 rounded text-green-400"><FileSpreadsheet size={20} /></div>
                        <div>
                            <span className="block text-sm font-bold text-white">Google Sheets Master</span>
                            <span className="block text-[10px] text-slate-400 font-mono">Status: Live Sync via Opal</span>
                        </div>
                    </div>
                    {/* Fake Tabelle */}
                    <div className="flex-1 overflow-hidden">
                        <div className="grid grid-cols-12 gap-4 text-[10px] font-mono text-slate-500 mb-2 px-2 uppercase tracking-wider">
                            <div className="col-span-3">Kunde</div>
                            <div className="col-span-4">Betreff</div>
                            <div className="col-span-2">Kategorie</div>
                            <div className="col-span-3 text-right">Status</div>
                        </div>
                        <div className="space-y-2">
                             {[
                                { name: 'Müller GmbH', subject: 'Anfrage Enterprise...', cat: 'Sales', status: 'Entwurf erstellt' },
                                { name: 'K. Weber', subject: 'Reklamation #402', cat: 'Support', status: 'Eskaliert' },
                                { name: 'StartUp Inc.', subject: 'Rechnung Jan', cat: 'Finance', status: 'Gespeichert' },
                                { name: 'DocuSign', subject: 'Vertrag Signed', cat: 'Legal', status: 'Archiviert' },
                                { name: 'Schmidt KG', subject: 'Terminverschiebung', cat: 'Sales', status: 'Kalender akt.' },
                             ].map((zeile, i) => (
                                <div key={i} className="grid grid-cols-12 gap-4 items-center bg-white/5 p-3 rounded border-l-2 border-accent text-xs">
                                    <div className="col-span-3 font-bold text-white truncate">{zeile.name}</div>
                                    <div className="col-span-4 text-slate-300 truncate">{zeile.subject}</div>
                                    <div className="col-span-2"><span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-slate-300">{zeile.cat}</span></div>
                                    <div className="col-span-3 text-right flex items-center justify-end gap-1 text-green-400 font-mono text-[10px]">
                                        <Check size={10} /> {zeile.status}
                                    </div>
                                </div>
                             ))}
                        </div>
                    </div>
                </div>

                {/* LINKS (VORHER / CHAOS) - Vorne drüber */}
                <div 
                    className="absolute inset-y-0 left-0 border-r border-white/20 overflow-hidden bg-[#1a1a1a]"
                    style={{ width: `${wo_ist_balken}%` }}
                >
                     {/* 
                         WICHTIG: Hier mach ich breite fest damit sich nix quetscht 
                     */}
                     <div 
                        className="absolute top-0 left-0 h-full p-4 md:p-8 bg-[#111]"
                        style={{ width: kasten_breite ? `${kasten_breite}px` : '100vw' }}
                     >
                        <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                            <div className="bg-red-500/20 p-2 rounded text-red-400 relative">
                                <Mail size={20} />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-[#111]"></div>
                            </div>
                            <div>
                                <span className="block text-sm font-bold text-white">Posteingang (99+)</span>
                                <span className="block text-[10px] text-slate-400 font-mono">Status: Überlastet</span>
                            </div>
                        </div>
                        {/* Fake Emails Liste */}
                        <div className="space-y-3 opacity-60 grayscale-[50%] blur-[0.5px]">
                            {[1, 2, 3, 4, 5].map((_, i) => (
                                <div key={i} className="p-4 bg-[#222] rounded border-l-2 border-red-500/50 flex flex-col gap-1 relative overflow-hidden">
                                     <div className="flex justify-between items-center mb-1">
                                        <div className="w-24 h-2 bg-slate-700 rounded"></div>
                                        <div className="w-12 h-2 bg-slate-800 rounded"></div>
                                     </div>
                                     <div className="w-3/4 h-2 bg-slate-600 rounded"></div>
                                     <div className="w-1/2 h-2 bg-slate-700 rounded"></div>
                                     <div className="absolute right-2 top-2 text-red-500"><AlertCircle size={12} /></div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Dunkel verlauf */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent"></div>
                     </div>
                </div>

                {/* Der Griff zum ziehen */}
                <div 
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                    style={{ left: `${wo_ist_balken}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-black">
                        <div className="flex gap-0.5">
                            <div className="w-0.5 h-3 bg-black/30"></div>
                            <div className="w-0.5 h-3 bg-black/30"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export const Services: React.FC<ServicesProps> = ({ onOpenExamples, onOpenPortfolio }) => {
  return (
    <section id="services" className="py-40 bg-[#020202] relative overflow-hidden">
       {/* Licht effekt hinten */}
       <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Service 1: WordPress Zeug */}
        <div className="mb-40">
          
            <div className="max-w-6xl mx-auto">
                <Reveal direction="down">
                  <div className="text-center mb-16 space-y-6 flex flex-col items-center">
                      <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                        01 / Web Design
                      </span>
                      <h2 className="text-4xl md:text-6xl font-serif text-white">
                        Webseiten-Erstellung <br/>
                        <span className="italic bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 text-3xl md:text-5xl">mit WordPress & Elementor</span>
                      </h2>
                      <p className="text-slate-400 max-w-2xl mx-auto font-light">
                        Für die Umsetzung von Webprojekten nutze ich das CMS WordPress in Kombination mit dem Page Builder Elementor. Diese Kombination ermöglicht eine technisch saubere und visuell flexible Umsetzung.
                      </p>
                      
                      <div className="pt-4">
                        <button 
                            onClick={onOpenPortfolio}
                            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-accent hover:bg-accent/10 transition-all duration-300 cursor-pointer"
                        >
                            <span className="font-mono text-xs font-bold tracking-widest text-white uppercase group-hover:text-accent">Portfolio ansehen</span>
                            <ArrowRight size={16} className="text-white group-hover:text-accent group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                      </div>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {/* Karte 1 */}
                     <Reveal delay={0.1} direction="left">
                       <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 h-full">
                          <LayoutTemplate className="text-white/50 mb-6 group-hover:text-accent transition-colors duration-500" size={28} strokeWidth={1} />
                          <h3 className="text-xl font-serif text-white mb-3">WordPress</h3>
                          <p className="text-slate-400 font-light text-sm leading-relaxed">
                              Als weltweit führendes CMS bietet WordPress eine stabile, zukunftssichere Basis. Sie behalten die volle Kontrolle über Ihre Daten und können Inhalte eigenständig verwalten.
                          </p>
                       </div>
                     </Reveal>
                     
                     {/* Karte 2 */}
                     <Reveal delay={0.3} direction="up">
                       <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 md:mt-8 h-full">
                          <Smartphone className="text-white/50 mb-6 group-hover:text-accent transition-colors duration-500" size={28} strokeWidth={1} />
                          <h3 className="text-xl font-serif text-white mb-3">Elementor</h3>
                          <p className="text-slate-400 font-light text-sm leading-relaxed">
                              Dieses Werkzeug erlaubt individuelle Designs ohne starre Vorlagen. Die Seiten werden von Grund auf für alle Endgeräten (Desktop, Tablet, Mobil) optimiert.
                          </p>
                       </div>
                     </Reveal>

                     {/* Karte 3 */}
                     <Reveal delay={0.5} direction="right">
                       <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 md:mt-16 h-full">
                          <CheckCircle className="text-white/50 mb-6 group-hover:text-accent transition-colors duration-500" size={28} strokeWidth={1} />
                          <h3 className="text-xl font-serif text-white mb-3">Technischer Standard</h3>
                          <p className="text-slate-400 font-light text-sm leading-relaxed">
                              Bei jedem Projekt achte ich auf eine saubere Struktur, kurze Ladezeiten und die Berücksichtigung aktueller SEO-Grundlagen für eine bessere Auffindbarkeit.
                          </p>
                       </div>
                     </Reveal>
                </div>
            </div>
          
        </div>

        {/* Service 2: Opal AI Zeug */}
        <div>
          
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center md:text-left mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                <Reveal direction="right" width="100%">
                  <div className="flex flex-col items-center md:items-start">
                      <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                      02 / Automation
                      </span>
                      <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">
                      KI-Automatisierung <br/>
                      <span className="italic text-slate-600 text-3xl md:text-5xl">mit Google Opal</span>
                      </h2>
                      <p className="text-slate-400 font-light leading-relaxed mb-8">
                      Ergänzend zur klassischen Webseite entwickle ich spezialisierte KI-Anwendungen auf Basis von Google Opal. Opal ist eine No-Code-Plattform, mit der funktionale KI-Workflows erstellt werden können, die direkt auf die Modelle von Google Gemini zugreifen.
                      </p>

                      <button 
                        onClick={onOpenExamples}
                        className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-accent hover:bg-accent/10 transition-all duration-300 cursor-pointer"
                      >
                            <span className="font-mono text-xs font-bold tracking-widest text-white uppercase group-hover:text-accent">Beispiele ansehen</span>
                            <ArrowRight size={16} className="text-white group-hover:text-accent group-hover:translate-x-1 transition-transform duration-300" />
                      </button>
                  </div>
                </Reveal>
                
                {/* Deko Kram */}
                <div className="hidden lg:flex justify-end">
                     <Reveal delay={0.4} direction="left">
                       <div className="relative w-32 h-32 flex items-center justify-center">
                          {/* Leuchtet magisch */}
                          <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl animate-pulse-slow"></div>
                          <div className="absolute inset-0 bg-white/5 rounded-full blur-xl"></div>
                       </div>
                     </Reveal>
                </div>
              </div>

              {/* Slider Ding */}
              <Reveal delay={0.2} direction="up">
                  <VergleichsDings />
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                   <Reveal delay={0.2} direction="up">
                     <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 h-full">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6 text-accent">
                              <Zap size={20} />
                          </div>
                          <h3 className="text-lg font-bold text-white mb-3">Was sind „Opals“?</h3>
                          <p className="text-slate-400 text-sm font-light leading-relaxed">
                              Webbasierte Mini-Anwendungen, die spezifische Aufgaben übernehmen. Die Logik wird direkt in der Plattform definiert und mit Datenquellen verknüpft, statt manuell programmiert zu werden.
                          </p>
                     </div>
                   </Reveal>

                   <Reveal delay={0.4} direction="up">
                     <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 h-full">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6 text-accent">
                              <Database size={20} />
                          </div>
                          <h3 className="text-lg font-bold text-white mb-3">Schnittstellen</h3>
                          <p className="text-slate-400 text-sm font-light leading-relaxed">
                              Nahtlose Verbindung mit Google Workspace (z. B. Docs, Sheets, Gmail), um Ergebnisse automatisiert zu speichern oder zu versenden.
                          </p>
                     </div>
                   </Reveal>

                   <Reveal delay={0.6} direction="up">
                     <div className="glass-panel p-8 rounded-4xl group transition-all duration-500 hover:-translate-y-2 h-full">
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-6 text-accent">
                              <ArrowUpRight size={20} className="transform rotate-45" />
                          </div>
                          <h3 className="text-lg font-bold text-white mb-3">Der Vorteil</h3>
                          <p className="text-slate-400 text-sm font-light leading-relaxed">
                              Durch den Entfall von manuellem Programmcode lassen sich individuelle Tools für Ihr Unternehmen in deutlich kürzerer Zeit und kosteneffizienter realisieren.
                          </p>
                     </div>
                   </Reveal>
              </div>

            </div>
          
        </div>

      </div>
    </section>
  );
};