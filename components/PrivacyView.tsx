import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface PrivacyViewProps {
  onBack: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ onBack }) => {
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
                <h1 className="text-3xl font-serif text-white">Datenschutzerklärung</h1>
            </div>

            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 space-y-10 font-light text-sm md:text-base">
                
                <section>
                    <h2 className="text-xl font-bold text-white mb-4">1. Keine Tracking-Cookies</h2>
                    <p className="leading-relaxed mb-4">
                        Diese Webseite verwendet <strong>keine Analyse- oder Tracking-Cookies</strong> (wie Google Analytics, Facebook Pixel o.ä.). 
                        Beim bloßen Besuch unserer Seite werden keine personenbezogenen Daten an Dritte weitergegeben. 
                        Es findet kein User-Tracking statt.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-white mb-4">2. Grundlegende Informationen</h2>
                    <p className="leading-relaxed mb-4">
                        <strong>Verantwortlicher:</strong><br/>
                        Dilan Justin Hütgens, Wollmarktstraße 4, 33098 Paderborn.<br/>
                        E-Mail: kontakt@djhuetgens.de
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-white mb-4">3. Hosting & Logfiles (Google Cloud)</h2>
                    <p className="leading-relaxed mb-4">
                        Diese Website wird bei <strong>Google Cloud</strong> gehostet (Serverstandort kann variieren, Standardvertragsklauseln gelten).
                        Zur Gewährleistung der Betriebssicherheit erfasst der Server automatisch sogenannte Server-Logfiles (IP-Adresse, Browser, OS, Zeitstempel).
                        Diese Daten werden nicht mit anderen Datenquellen zusammengeführt und dienen ausschließlich der technischen Bereitstellung.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-white mb-4">4. KI-Dienste (Just-in-Time Consent)</h2>
                    <div className="p-4 border border-accent/20 bg-accent/5 rounded mb-4">
                        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-2">Aktive Einwilligung erforderlich</p>
                        <p className="text-sm">
                            Die KI-Funktionen ("Opal Agentic Engine") sind standardmäßig gesperrt. Der "Start"-Button für die KI-Workflows ist deaktiviert, solange Sie nicht über die Checkbox Ihre Einwilligung erteilt haben.
                        </p>
                    </div>
                    <p className="leading-relaxed mb-4">
                        Erst wenn Sie den Haken in der Checkbox setzen und anschließend den Start-Button betätigen, wird eine Verbindung zur API von <strong>Google Gemini</strong> hergestellt.
                        Dabei werden Ihre Eingaben (Texte, Parameter) in die USA übertragen und dort von Google verarbeitet, um die Antwort zu generieren.
                        <br/><br/>
                        Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung). Sie können die Checkbox jederzeit deaktivieren oder die Seite verlassen, um die Datenübertragung für die Zukunft zu unterbinden.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-white mb-4">5. Terminvereinbarung & Kontakt</h2>
                    <p className="leading-relaxed mb-4">
                        Wenn Sie über unser Buchungstool einen Termin anfragen oder das Kontaktformular nutzen, werden die eingegebenen Daten (Name, Kontaktart, Telefon/E-Mail, Zeitwunsch) an uns übermittelt.
                        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen).
                    </p>
                </section>
                
                <section>
                    <h2 className="text-xl font-bold text-white mb-4">6. Ihre Rechte</h2>
                    <p className="leading-relaxed mb-4">
                        Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer gespeicherten Daten. Wenden Sie sich hierzu bitte an die oben genannte E-Mail-Adresse.
                    </p>
                </section>

            </div>
        </div>
    </BewegDing>
  );
};