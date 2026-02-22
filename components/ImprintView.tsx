import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface ImprintViewProps {
  onBack: () => void;
}

export const ImprintView: React.FC<ImprintViewProps> = ({ onBack }) => {
  const BewegDing = motion.div as any;
  return (
    <BewegDing 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="min-h-screen bg-[#020202] relative z-[100] text-slate-300"
    >
        <div className="container mx-auto max-w-3xl px-6 pt-32 pb-20 relative z-10">
            <div className="flex items-center gap-6 mb-12">
                <button 
                    onClick={onBack}
                    className="group w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                >
                    <ArrowLeft size={20} className="text-white group-hover:-translate-x-1 transition-transform" />
                </button>
                <h1 className="text-3xl font-serif text-white">Impressum</h1>
            </div>

            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 space-y-10 font-light">
                
                <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">Angaben gemäß § 5 TDDDG & § 5 TMG</h2>
                    <p className="leading-relaxed text-lg text-white">
                        Dilan Justin Hütgens<br />
                        Wollmarktstraße 4<br />
                        33098 Paderborn<br />
                        Deutschland
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">Kontakt</h2>
                    <p className="leading-relaxed">
                        Telefon: +49 (0) 151 29894028<br />
                        E-Mail: kontakt@djhuetgens.de
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">Redaktionell verantwortlich</h2>
                    <p className="leading-relaxed">
                        Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:<br />
                        Dilan Justin Hütgens<br />
                        Wollmarktstraße 4<br />
                        33098 Paderborn
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">EU-Streitschlichtung</h2>
                    <p className="leading-relaxed">
                        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
                        <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline ml-1 break-words">
                            https://ec.europa.eu/consumers/odr/
                        </a>.<br />
                        Meine E-Mail-Adresse finden Sie oben im Impressum.
                    </p>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">Verbraucherstreitbeilegung</h2>
                    <p className="leading-relaxed">
                        Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                    </p>
                </section>

                 <section>
                    <h2 className="text-lg font-bold text-white mb-2 uppercase tracking-wider text-xs font-mono text-accent">Haftung für Inhalte</h2>
                    <p className="text-sm leading-relaxed mb-4 text-slate-400">
                        Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                    </p>
                </section>
            </div>
        </div>
    </BewegDing>
  );
};