import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Phone, Video, ChevronRight, CheckCircle2, ArrowLeft, Loader2, Play } from 'lucide-react';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onOpenPrivacy: () => void;
}

type BuchungsSchritt = 'date' | 'details' | 'success';
type KontaktArt = 'phone' | 'video';

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onOpenPrivacy }) => {
    const [wo_sind_wir, set_wo_sind_wir] = useState<BuchungsSchritt>('date');
    const [welches_datum, set_welches_datum] = useState<Date | null>(null);
    const [welche_zeit, set_welche_zeit] = useState<string | null>(null);
    const [wie_reden, set_wie_reden] = useState<KontaktArt>('phone');
    const [sendet_grade, set_sendet_grade] = useState(false);
    
    // hier die tage bauen (nur mi und do weil faul)
    const [moegliche_tage, set_moegliche_tage] = useState<Date[]>([]);

    useEffect(() => {
        const daten: Date[] = [];
        const heute = new Date();
        for (let i = 1; i <= 30; i++) {
            const d = new Date(heute);
            d.setDate(heute.getDate() + i);
            const wochentag = d.getDay();
            // 3 = Mittwoch, 4 = Donnerstag
            if (wochentag === 3 || wochentag === 4) {
                daten.push(d);
            }
        }
        set_moegliche_tage(daten);
    }, []);

    // Zeiten bauen (15 bis 20 uhr)
    const zeit_slots = [
        "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", 
        "18:00", "18:30", "19:00", "19:30", "20:00"
    ];

    const weg_damit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        set_sendet_grade(true);
        
        const formular_daten = new FormData(e.currentTarget);
        
        // extra zeug dazu packen
        formular_daten.append('Termin_Datum', welches_datum?.toLocaleDateString('de-DE') || '');
        formular_daten.append('Termin_Zeit', welche_zeit || '');
        formular_daten.append('Kontakt_Art', wie_reden === 'phone' ? 'Telefonanruf' : 'Video-Call (Google Meet)');

        try {
            const antwort = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formular_daten
            });

            if (antwort.ok) {
                set_wo_sind_wir('success');
            } else {
                alert("Es gab einen Fehler beim Senden. Bitte versuchen Sie es später erneut.");
            }
        } catch (kaputt) {
            alert("Verbindungsfehler.");
        } finally {
            set_sendet_grade(false);
        }
    };

    // Datum schön machen
    const mach_datum_schoen = (d: Date) => {
        return d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
    };

    const alles_auf_anfang = () => {
        set_wo_sind_wir('date');
        set_welches_datum(null);
        set_welche_zeit(null);
        set_wie_reden('phone');
    };

    // Styling für knopf
    const knopf_style = "w-full py-4 bg-white hover:bg-accent text-black font-bold uppercase tracking-widest rounded-full transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105";

    const BewegDing = motion.div as any;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Hintergrund dunkel */}
                    <BewegDing 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200]"
                    />

                    {/* Das Fenster */}
                    <BewegDing 
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 pointer-events-none z-[201] flex items-center justify-center p-4"
                    >
                        {/* Kein rand, nur schatten */}
                        <div className="bg-[#111] w-full max-w-2xl rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden pointer-events-auto flex flex-col max-h-[90vh]">
                            
                            {/* Oben */}
                            <div className="p-6 flex justify-between items-center bg-[#151515]">
                                <div>
                                    <h2 className="text-xl font-serif text-white">Termin vereinbaren</h2>
                                    <p className="text-xs text-slate-500 font-mono mt-1">
                                        {wo_sind_wir === 'date' && 'SCHRITT 1/2: ZEITRAUM'}
                                        {wo_sind_wir === 'details' && 'SCHRITT 2/2: DETAILS'}
                                        {wo_sind_wir === 'success' && 'ABGESCHLOSSEN'}
                                    </p>
                                </div>
                                <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Inhalt */}
                            <div className="p-6 overflow-y-auto custom-scrollbar">
                                
                                {/* SCHRITT 1: DATUM UND ZEIT */}
                                {wo_sind_wir === 'date' && (
                                    <div className="space-y-8">
                                        {/* Datum wahl */}
                                        <div>
                                            <div className="flex items-center gap-2 mb-4 text-accent text-xs font-bold uppercase tracking-widest">
                                                <Calendar size={14} /> <span>Wähle einen Tag (Mi / Do)</span>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                {moegliche_tage.slice(0, 8).map((tag, i) => (
                                                    <button
                                                        key={i}
                                                        onClick={() => set_welches_datum(tag)}
                                                        className={`p-3 rounded-xl text-sm font-mono transition-all ${
                                                            welches_datum?.toDateString() === tag.toDateString()
                                                            ? 'bg-accent text-black shadow-[0_0_15px_rgba(0,229,255,0.4)] scale-105'
                                                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                                                        }`}
                                                    >
                                                        {mach_datum_schoen(tag)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Zeit wahl */}
                                        <div className={!welches_datum ? 'opacity-30 pointer-events-none blur-[2px] transition-all' : 'transition-all'}>
                                            <div className="flex items-center gap-2 mb-4 text-accent text-xs font-bold uppercase tracking-widest">
                                                <Clock size={14} /> <span>Wähle eine Uhrzeit (15-20 Uhr)</span>
                                            </div>
                                            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                                                {zeit_slots.map((zeit) => (
                                                    <button
                                                        key={zeit}
                                                        onClick={() => set_welche_zeit(zeit)}
                                                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                                                            welche_zeit === zeit
                                                            ? 'bg-white text-black shadow-[0_0_10px_rgba(255,255,255,0.3)]'
                                                            : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                                        }`}
                                                    >
                                                        {zeit}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-4">
                                            <button 
                                                disabled={!welches_datum || !welche_zeit}
                                                onClick={() => set_wo_sind_wir('details')}
                                                className={knopf_style}
                                            >
                                                Weiter <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* SCHRITT 2: FORMULAR */}
                                {wo_sind_wir === 'details' && (
                                    <form onSubmit={weg_damit} className="space-y-6">
                                        <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY} />
                                        <input type="hidden" name="subject" value={`Neuer Termin: ${welches_datum?.toLocaleDateString()} um ${welche_zeit}`} />
                                        
                                        {/* Zusammenfassung */}
                                        <div className="bg-accent/10 rounded-xl p-4 flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-sm text-accent">
                                                <Calendar size={16} />
                                                <span className="font-mono font-bold">
                                                    {welches_datum?.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long' })}, {welche_zeit} Uhr
                                                </span>
                                            </div>
                                            <button type="button" onClick={() => set_wo_sind_wir('date')} className="text-[10px] uppercase font-bold text-slate-500 hover:text-white underline">Ändern</button>
                                        </div>

                                        {/* Telefon oder Video? */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div 
                                                onClick={() => set_wie_reden('phone')}
                                                className={`cursor-pointer p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                                                    wie_reden === 'phone' 
                                                    ? 'bg-white/10 text-white shadow-inner' 
                                                    : 'bg-white/5 text-slate-500 hover:bg-white/10'
                                                }`}
                                            >
                                                <Phone size={24} className={wie_reden === 'phone' ? 'text-accent' : 'text-slate-500'} />
                                                <span className="text-xs font-bold uppercase tracking-widest">Anruf</span>
                                            </div>
                                            <div 
                                                onClick={() => set_wie_reden('video')}
                                                className={`cursor-pointer p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                                                    wie_reden === 'video' 
                                                    ? 'bg-white/10 text-white shadow-inner' 
                                                    : 'bg-white/5 text-slate-500 hover:bg-white/10'
                                                }`}
                                            >
                                                <Video size={24} className={wie_reden === 'video' ? 'text-accent' : 'text-slate-500'} />
                                                <span className="text-xs font-bold uppercase tracking-widest">Video Call</span>
                                            </div>
                                        </div>

                                        {/* Eingabefelder */}
                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="text-[10px] uppercase font-bold text-slate-500">Name *</label>
                                                    <input required name="Name" type="text" placeholder="Ihr Name" className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner border-none" />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[10px] uppercase font-bold text-slate-500">Firma</label>
                                                    <input name="Firma" type="text" placeholder="Optional" className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner border-none" />
                                                </div>
                                            </div>

                                            {wie_reden === 'phone' ? (
                                                 <div className="space-y-1">
                                                    <label className="text-[10px] uppercase font-bold text-accent">Telefonnummer (Für Anruf) *</label>
                                                    <input required name="Telefon" type="tel" placeholder="+49 151 ..." className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner border-none" />
                                                </div>
                                            ) : (
                                                <div className="space-y-1">
                                                    <label className="text-[10px] uppercase font-bold text-accent">E-Mail (Für Video-Link) *</label>
                                                    <input required name="email" type="email" placeholder="name@firma.de" className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner border-none" />
                                                </div>
                                            )}
                                            
                                            {/* Extra Felder */}
                                            {wie_reden === 'phone' && (
                                                <div className="space-y-1">
                                                    <label className="text-[10px] uppercase font-bold text-slate-500">E-Mail (Optional für Bestätigung)</label>
                                                    <input name="email" type="email" placeholder="name@firma.de" className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner border-none" />
                                                </div>
                                            )}

                                            <div className="space-y-1">
                                                <label className="text-[10px] uppercase font-bold text-slate-500">Nachricht / Anliegen</label>
                                                <textarea name="Nachricht" rows={3} placeholder="Worum geht es kurz?" className="w-full bg-white/5 rounded-xl p-4 text-white focus:ring-1 focus:ring-accent/50 outline-none transition-all shadow-inner resize-none border-none"></textarea>
                                            </div>

                                            {/* Datenschutz kram */}
                                            <div className="space-y-3 pt-4">
                                                <span className="text-[10px] uppercase font-bold text-slate-500 block">Datenschutz & Einwilligung</span>
                                                <div className="flex items-start gap-3">
                                                    <input 
                                                        type="checkbox" 
                                                        id="modal-dsgvo" 
                                                        name="dsgvo-consent"
                                                        required 
                                                        className="mt-0.5 w-4 h-4 accent-accent cursor-pointer bg-white/5 border-none rounded appearance-none checked:bg-accent relative after:content-[''] after:absolute after:hidden after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-black after:left-[5px] after:top-[1px] after:rotate-45 checked:after:block" 
                                                    />
                                                    <label htmlFor="modal-dsgvo" className="text-xs text-slate-400 font-light leading-relaxed cursor-pointer select-none">
                                                        Ich willige ein, dass D.J. Hütgens die von mir übermittelten Daten verarbeitet, um meine Anfrage zu bearbeiten und mich zu diesem Zweck zu kontaktieren.
                                                    </label>
                                                </div>
                                                <p className="text-[10px] text-slate-600 leading-relaxed">
                                                    Die Angabe der Daten ist freiwillig. Sie wird ausschließlich zur Bearbeitung deiner Anfrage und etwaiger Rückfragen genutzt. Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Weitere Informationen in der <button type="button" onClick={() => { onClose(); onOpenPrivacy(); }} className="text-accent underline hover:text-white transition-colors">Datenschutzerklärung</button>.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="pt-2 flex flex-col gap-4">
                                            <button 
                                                type="submit"
                                                disabled={sendet_grade}
                                                className={knopf_style}
                                            >
                                                {sendet_grade ? <Loader2 className="animate-spin" /> : 'Termin Buchen'}
                                            </button>

                                            <button 
                                                type="button"
                                                onClick={() => set_wo_sind_wir('date')}
                                                className="text-slate-500 hover:text-white flex items-center justify-center gap-1 text-xs uppercase font-bold tracking-widest py-2"
                                            >
                                                <ArrowLeft size={14} /> Zurück
                                            </button>
                                        </div>
                                    </form>
                                )}

                                {/* SCHRITT 3: FERTIG */}
                                {wo_sind_wir === 'success' && (
                                    <div className="text-center py-10 flex flex-col items-center">
                                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6 text-green-500 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                                            <CheckCircle2 size={40} />
                                        </div>
                                        <h3 className="text-2xl font-serif text-white mb-2">Anfrage gesendet!</h3>
                                        <p className="text-slate-400 max-w-sm mb-8">
                                            Ich habe Ihren Terminwunsch für den <strong>{welches_datum?.toLocaleDateString()}</strong> um <strong>{welche_zeit}</strong> erhalten und melde mich in Kürze zur Bestätigung.
                                        </p>
                                        <button 
                                            onClick={() => { onClose(); setTimeout(alles_auf_anfang, 500); }}
                                            className="px-8 py-3 bg-white/10 text-white font-bold uppercase tracking-widest rounded-full hover:bg-white/20 transition-all"
                                        >
                                            Schließen
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </BewegDing>
                </>
            )}
        </AnimatePresence>
    );
};