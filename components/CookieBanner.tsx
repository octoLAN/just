import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export const CookieBanner: React.FC = () => {
    const [nervt_noch, set_nervt_noch] = useState(false);

    useEffect(() => {
        // warte kurz bis es aufploppt
        const warte_kurz = setTimeout(() => set_nervt_noch(true), 1500);
        return () => clearTimeout(warte_kurz);
    }, []);

    const BewegDing = motion.div as any;

    return (
        <AnimatePresence>
            {nervt_noch && (
                <BewegDing 
                    initial={{ y: 50, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 50, opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-[200] max-w-[340px] w-full"
                >
                    <div className="bg-[#111] border border-white/10 rounded-2xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                        {/* leucht effekt */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                        <div className="flex items-start gap-4 mb-4">
                            <div className="bg-accent/10 p-2.5 rounded-xl text-accent shrink-0">
                                <ShieldCheck size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm mb-2">Cookie-frei aus Überzeugung.</h3>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Diese Seite nutzt kein Tracking und keine Cookies von Drittanbietern. Du hast die volle Kontrolle: Externe Funktionen werden erst dann geladen, wenn du sie aktiv startest. Deine Daten gehören dir – und so bleibt es auch.
                                </p>
                            </div>
                        </div>

                        <button 
                            onClick={() => set_nervt_noch(false)}
                            className="w-full py-3 bg-accent text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white transition-all shadow-[0_0_15px_rgba(0,229,255,0.2)]"
                        >
                            Verstanden
                        </button>
                    </div>
                </BewegDing>
            )}
        </AnimatePresence>
    );
};