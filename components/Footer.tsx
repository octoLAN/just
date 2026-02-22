import React from 'react';

interface FussZeilenInfos {
    simple?: boolean; // nur unten oder alles
    onOpenImprint: () => void;
    onOpenPrivacy: () => void;
}

export const Footer: React.FC<FussZeilenInfos> = ({ simple = false, onOpenImprint, onOpenPrivacy }) => {
  return (
    <footer id="contact" className="bg-[#020202] text-white py-20 relative overflow-hidden">
      {/* Hintergrund leuchten */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {!simple && (
            <>
                <div className="mb-16 text-center">
                    <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Kontakt</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 tracking-tight">
                        INTERESSE GEWECKT?
                    </h2>
                    <p className="text-slate-400 font-light max-w-xl mx-auto">
                        Sende mir deine Anfrage – ich melde mich umgehend.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto glass-panel p-8 md:p-12 rounded-4xl mb-20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
                        <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY} />
                        <input type="hidden" name="subject" value="Neue Anfrage via Portfolio Website" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="vorname" className="text-xs uppercase tracking-widest text-slate-500 font-bold">Vorname</label>
                                <input type="text" id="vorname" name="Vorname" required placeholder="Max" className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="nachname" className="text-xs uppercase tracking-widest text-slate-500 font-bold">Nachname</label>
                                <input type="text" id="nachname" name="Nachname" required placeholder="Mustermann" className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="firmenname" className="text-xs uppercase tracking-widest text-slate-500 font-bold">Firmenname</label>
                            <input type="text" id="firmenname" name="Firmenname" placeholder="Musterfirma GmbH" className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs uppercase tracking-widest text-slate-500 font-bold">E-Mail</label>
                                <input type="email" id="email" name="email" required placeholder="max@beispiel.de" className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="telefon" className="text-xs uppercase tracking-widest text-slate-500 font-bold">Telefon</label>
                                <input type="tel" id="telefon" name="Telefon" placeholder="+49 ..." className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-xs uppercase tracking-widest text-slate-500 font-bold">Deine Nachricht</label>
                            <textarea id="message" name="message" required placeholder="Wie kann ich helfen?" rows={5} className="w-full bg-white/10 rounded-lg px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent focus:bg-white/15 transition-all duration-300 resize-y"></textarea>
                        </div>

                        <div className="space-y-4 pt-2">
                            <span className="text-xs uppercase tracking-widest text-slate-500 font-bold block">Datenschutz & Einwilligung</span>
                            <div className="flex items-start gap-4">
                                <input type="checkbox" id="dsgvo" name="dsgvo-consent" required className="mt-1 w-5 h-5 accent-accent cursor-pointer bg-white/5 border-none" />
                                <label htmlFor="dsgvo" className="text-sm text-slate-400 font-light leading-relaxed cursor-pointer select-none">
                                Ich willige ein, dass D.J. Hütgens die von mir übermittelten Daten verarbeitet,
                                um meine Anfrage zu bearbeiten und mich zu diesem Zweck zu kontaktieren.
                                </label>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Die Angabe der Daten ist freiwillig. Sie wird ausschließlich zur Bearbeitung deiner Anfrage
                                und etwaiger Rückfragen genutzt. Du kannst deine Einwilligung jederzeit mit Wirkung für die
                                Zukunft widerrufen. Weitere Informationen in der <button type="button" onClick={onOpenPrivacy} className="text-accent underline hover:text-white transition-colors">Datenschutzerklärung</button>.
                            </p>
                        </div>

                        <button type="submit" className="w-full py-4 bg-accent text-black font-bold uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
                            Absenden
                        </button>
                    </form>
                </div>
            </>
        )}

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-mono text-slate-500">
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-center text-center md:text-left">
                <p>&copy; {new Date().getFullYear()} D.J. HÜTGENS.</p>
                <div className="flex flex-col md:flex-row gap-2 md:gap-8">
                    <span className="text-slate-300 hover:text-accent transition-colors cursor-pointer">+49 (0) 151 29894028</span>
                     <a href="mailto:kontakt@djhuetgens.de" className="text-slate-300 hover:text-accent transition-colors">kontakt@djhuetgens.de</a>
                </div>
            </div>
            <div className="flex gap-6">
                <button onClick={onOpenImprint} className="hover:text-white transition-colors uppercase">Impressum</button>
                <button onClick={onOpenPrivacy} className="hover:text-white transition-colors uppercase">Datenschutz</button>
            </div>
        </div>
      </div>
    </footer>
  );
};