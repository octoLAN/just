import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Loader2, UserPlus, Repeat, Ticket, AlertTriangle, PenLine, ChevronRight } from 'lucide-react';
import { Footer } from './Footer';

interface ExamplesViewProps {
  onBack: () => void;
  onContact: () => void;
  onOpenImprint: () => void;
  onOpenPrivacy: () => void;
}

// --- Agenten kram typen ---
type AgentenName = 'sales' | 'marketing' | 'support';

interface AgentenInfos {
    id: AgentenName;
    icon: React.ElementType;
    title: string;
    description: string;
    inputLabel: string;
    defaultInput: string;
    sliderLabel: string;
    sliderRange: [string, string];
    logs: { t: number, msg: string }[];
    processingSteps: { command: string; output: string[] }[];
    renderArtifact: () => React.ReactNode;
}

export const ExamplesView: React.FC<ExamplesViewProps> = ({ onBack, onContact, onOpenImprint, onOpenPrivacy }) => {
    
    // --- DIE GANZEN AGENTEN ---
    const AGENTEN_LISTE: AgentenInfos[] = [
        {
            id: 'sales',
            icon: UserPlus,
            title: 'Vertriebs-Agent',
            description: 'Analysiert eingehende Leads, recherchiert Unternehmensdaten und erstellt personalisierte Erstkontakt-Entwürfe.',
            inputLabel: 'Lead Daten (aus Formular)',
            defaultInput: 'Dr. Müller, MediCare GmbH. Interesse an Enterprise-Lösung für 500 Mitarbeiter.',
            sliderLabel: 'Autonomie-Level',
            sliderRange: ['Nur Analyse', 'Vollständig + Entwurf'],
            logs: [
                { t: 0, msg: `[OPAL_CORE] Initialisiere Vertriebs-Modul...` },
                { t: 400, msg: `[TRIGGER] Neues Formular: Lead #8492` },
                { t: 800, msg: `[SUCHE] Starte Google Suche: "MediCare GmbH Umsatz Mitarbeiter"` },
                { t: 1400, msg: `[DATEN] Angereicherte Daten empfangen (Quellen: LinkedIn, Handelsregister).` },
                { t: 2000, msg: `[SCORING] Berechne ICP-Match... Score: 92/100 (Hohe Priorität).` },
                { t: 2800, msg: `[LLM] Generiere personalisierte E-Mail-Strategie...` },
                { t: 3600, msg: `[DRAFT] Entwurf in Gmail API erstellt.` },
            ],
            processingSteps: [
                {
                    command: './enrich_lead.sh --target "MediCare GmbH"',
                    output: [
                        '[INFO] Scanne öffentliche Register...',
                        '[DATEN] Gefunden: 500+ Mitarbeiter, Umsatz > €50M',
                        '[DATEN] Branche: Gesundheitswesen / MedTech',
                        '[ERFOLG] Datenanreicherung abgeschlossen.'
                    ]
                },
                {
                    command: './score_lead.py --data enriched_profile.json',
                    output: [
                        '[ANALYSE] Prüfung gegen Ideal-Kunden-Profil...',
                        '[ERGEBNIS] Übereinstimmung: 92%',
                        '[ENTSCHEIDUNG] Priorität: HOCH -> Weiterleitung an Enterprise Team'
                    ]
                }
            ],
            renderArtifact: () => (
                <div className="bg-[#111] rounded-xl overflow-hidden shadow-2xl">
                    <div className="bg-[#222] px-4 py-2 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-300">
                            <span className="font-mono">Gmail Entwurf</span>
                        </div>
                        <div className="text-[10px] text-green-400 font-mono">Gespeichert</div>
                    </div>
                    <div className="p-6 space-y-4 font-sans text-sm">
                        <div className="grid grid-cols-[60px_1fr] gap-2 items-center border-b border-white/5 pb-2">
                            <span className="text-slate-500 text-xs uppercase font-bold">An:</span>
                            <span className="text-white">dr.mueller@medicare-gmbh.de</span>
                        </div>
                        <div className="grid grid-cols-[60px_1fr] gap-2 items-center border-b border-white/5 pb-2">
                            <span className="text-slate-500 text-xs uppercase font-bold">Betreff:</span>
                            <span className="text-white">Skalierung Ihrer IT-Infrastruktur bei MediCare</span>
                        </div>
                        <div className="pt-2 text-slate-300 leading-relaxed space-y-3">
                            <p>Sehr geehrter Herr Dr. Müller,</p>
                            <p>vielen Dank für Ihre Anfrage. Basierend auf dem Wachstum der MediCare GmbH auf über 500 Mitarbeiter verstehe ich, dass eine skalierbare Enterprise-Lösung nun Priorität hat.</p>
                            <p className="p-3 bg-accent/5 border-l-2 border-accent text-slate-200 italic">
                                [KI-Notiz: Der Lead passt perfekt zu unserem 'Enterprise Scale' Paket. Ich habe bereits einen Termin-Slot für nächste Woche Donnerstag reserviert.]
                            </p>
                            <p>Ich habe Ihnen eine erste Potenzialanalyse angehängt. Wann passt es Ihnen für ein kurzes Gespräch?</p>
                            <p>Beste Grüße,<br/>D.J. Hütgens (AI Assistant)</p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: 'marketing',
            icon: Repeat,
            title: 'Content-Recycling',
            description: 'Verwandelt Blog-Posts oder Feedback in Multi-Channel-Kampagnen.',
            inputLabel: 'Artikel Thema / Text-Auszug',
            defaultInput: 'Dr. Müller mag unseren Käse überhaupt nicht.',
            sliderLabel: 'Output Dichte',
            sliderRange: ['Einzelner Post', '7-Tage Kampagne'],
            logs: [
                { t: 0, msg: `[OPAL_CORE] Initialisiere Content-Engine...` },
                { t: 400, msg: `[TRIGGER] Input erkannt: Text-Fragment` },
                { t: 1000, msg: `[ANALYSE] Bestimme Sentiment: Negativ/Konstruktiv.` },
                { t: 1600, msg: `[STRATEGIE] Wähle Strategie: "Transparenz & Humor".` },
                { t: 2400, msg: `[GEN] Generiere LinkedIn Text (Professionell)...` },
                { t: 3000, msg: `[GEN] Generiere Instagram Caption (Locker)...` },
                { t: 3800, msg: `[BILD] Rendere synthetische Bilder via Imagen 3...` },
                { t: 4200, msg: `[ERFOLG] Paket erstellt.` },
            ],
            processingSteps: [
                 {
                    command: './analyze_sentiment.sh --input "raw_text.txt"',
                    output: [
                        '[INFO] Erkannte Entität: "Dr. Müller"',
                        '[INFO] Sentiment Score: -0.6 (Negativ)',
                        '[INFO] Kern-Thema: "Produkt Feedback / Käse"',
                        '[AKTION] Wechsel zu Strategie: #Transparenz'
                    ]
                },
                {
                    command: 'opal generate --channels "linkedin, instagram"',
                    output: [
                        '> Generiere LinkedIn Text... [OK]',
                        '> Generiere Instagram Caption... [OK]',
                        '> Rendere synthetische Bilder... [OK]',
                        '[FERTIG] Paket bereit zur Überprüfung.'
                    ]
                }
            ],
            renderArtifact: () => (
                 <div className="space-y-6">
                    {/* LinkedIn Post */}
                    <div className="bg-[#111] p-6 space-y-4 rounded-xl shadow-xl">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">in</div>
                            <div className="text-xs font-bold text-white">Unternehmens-Page <span className="text-slate-500 font-normal block text-[10px]">Gerade eben</span></div>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Transparenz ist der Schlüssel. Wir haben kürzlich direktes Feedback von Dr. Müller zu unserer neuen Käsesorte erhalten. Auch wenn es nicht seinen Geschmack traf, sehen wir jede Kritik als Chance.
                            <br/><br/>
                            <span className="text-accent">#KundenFeedback #Transparenz #Produktentwicklung</span>
                        </p>
                         <div className="aspect-video bg-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-mono rounded border border-white/5">
                            [BILD GENERIERT VON OPAL]
                        </div>
                    </div>

                    {/* Instagram Post */}
                    <div className="bg-[#111] p-6 space-y-4 rounded-xl shadow-xl">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-tr from-yellow-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">IG</div>
                            <div className="text-xs font-bold text-white">CheeseVibes <span className="text-slate-500 font-normal block text-[10px]">Gesponsert</span></div>
                        </div>
                        <div className="aspect-square bg-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-mono rounded border border-white/5">
                            [BILD GENERIERT VON OPAL]
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            Autsch! 🧀💔 Dr. Müller ist KEIN Fan unserer neuen Sorte. Wir sind untröstlich, aber hey: Mutige Geschmäcker sind nicht für jeden! Mehr für uns, oder? 😉✨
                            <br/><br/>
                            <span className="text-accent">#CheeseLovers #SorryDrMuller #RealTalk</span>
                        </p>
                    </div>
                </div>
            )
        },
        {
            id: 'support',
            icon: Ticket,
            title: 'Ticket-Agent',
            description: 'Kategorisiert Support-Anfragen, prüft Dokumentation und erstellt Lösungsvorschläge.',
            inputLabel: 'Fehlermeldung / Log',
            defaultInput: 'Error 503 beim Checkout Gateway. Timeout nach 3000ms. Stacktrace: PaymentService.php:42',
            sliderLabel: 'Lösungs-Tiefe',
            sliderRange: ['Kategorisierung', 'Code-Fix & Antwort'],
            logs: [
                { t: 0, msg: `[OPAL_CORE] Überwache Ticket-System...` },
                { t: 400, msg: `[ALARM] Kritischer Fehler im Checkout erkannt.` },
                { t: 800, msg: `[PARSE] Analysiere Stacktrace... Datei: PaymentService.php` },
                { t: 1500, msg: `[RAG] Suche in interner Doku nach "Gateway Timeout"...` },
                { t: 2200, msg: `[MATCH] Bekanntes Problem: API Rate Limit.` },
                { t: 3000, msg: `[FIX] Generiere Patch-Vorschlag (Retry Logik).` },
                { t: 3800, msg: `[JIRA] Ticket erstellt: BUG-402 (Hohe Priorität).` },
            ],
            processingSteps: [
                 {
                    command: 'cat error.log | grep "503"',
                    output: [
                        'Fehler: 503 Service Unavailable',
                        'Quelle: PaymentGateway',
                        'Zeitstempel: 14:02:22 UTC'
                    ]
                },
                {
                    command: './rag_search.py --query "Payment Timeout"',
                    output: [
                        '[DOKU] Relevanter Artikel gefunden: "Handling API Rate Limits"',
                        '[VORSCHLAG] Implementiere exponentielles Backoff',
                        '[AKTION] Generiere Code-Snippet...'
                    ]
                }
            ],
            renderArtifact: () => (
                <div className="bg-[#111] rounded-xl overflow-hidden border-l-4 border-l-red-500 shadow-xl">
                    <div className="bg-[#222] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="bg-red-500/20 text-red-500 text-[10px] font-bold px-2 py-1 rounded uppercase">Hohe Priorität</span>
                            <span className="text-white font-bold text-sm">BUG-402: Checkout Timeout</span>
                        </div>
                        <div className="text-xs text-slate-500 font-mono">JIRA API</div>
                    </div>
                    <div className="p-6 space-y-6">
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Analyse</h4>
                            <p className="text-sm text-slate-300">
                                Der Fehler wird durch ein Rate-Limit des Zahlungsanbieters verursacht. Es fehlt eine Wiederholungs-Logik (Retry) im `PaymentService`.
                            </p>
                        </div>
                        
                        <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Vorgeschlagener Fix</h4>
                            <div className="bg-[#050505] p-4 rounded border border-white/10 font-mono text-xs text-slate-300 overflow-x-auto">
                                <span className="text-purple-400">try</span> {'{'} <br/>
                                &nbsp;&nbsp;$response = $this-&gt;gateway-&gt;charge($amount);<br/>
                                {'}'} <span className="text-purple-400">catch</span> (GatewayException $e) {'{'}<br/>
                                &nbsp;&nbsp;<span className="text-slate-500">// FIX: Add Retry with backoff</span><br/>
                                &nbsp;&nbsp;<span className="text-blue-400">if</span> ($e-&gt;getCode() == 503) {'{'}<br/>
                                &nbsp;&nbsp;&nbsp;&nbsp;sleep(2);<br/>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> $this-&gt;retryCharge($amount);<br/>
                                &nbsp;&nbsp;{'}'}<br/>
                                {'}'}
                            </div>
                        </div>

                        <div className="flex gap-2">
                             <button className="px-3 py-2 bg-green-600/20 text-green-500 text-xs font-bold rounded hover:bg-green-600/30">Fix genehmigen</button>
                             <button className="px-3 py-2 bg-white/5 text-slate-400 text-xs font-bold rounded hover:bg-white/10">An Entwickler zuweisen</button>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    // Status sachen
    const [welcher_agent, set_welcher_agent] = useState<AgentenName>('marketing');
    const aktueller_agent = AGENTEN_LISTE.find(a => a.id === welcher_agent) || AGENTEN_LISTE[1];

    const [eingabe_zeug, set_eingabe_zeug] = useState(aktueller_agent.defaultInput);
    const [wie_krass, set_wie_krass] = useState(3);
    const [am_machen, set_am_machen] = useState(false);
    const [hacker_text, set_hacker_text] = useState<string[]>([]);
    const [ergebnis_da, set_ergebnis_da] = useState(false);
    
    // Datenschutz kram
    const [haken_gesetzt, set_haken_gesetzt] = useState(false);
    const [warnung_anzeigen, set_warnung_anzeigen] = useState(false);
    
    const scroll_ding_ref = useRef<HTMLDivElement>(null);

    // Gucken ob schonmal erlaubt
    useEffect(() => {
        const gespeicherter_haken = localStorage.getItem('gemini-consent');
        if (gespeicherter_haken === 'true') {
            set_haken_gesetzt(true);
        }
    }, []);

    const wenn_haken_klickt = (e: React.ChangeEvent<HTMLInputElement>) => {
        const ist_an = e.target.checked;
        set_haken_gesetzt(ist_an);
        if (ist_an) {
            localStorage.setItem('gemini-consent', 'true');
            set_warnung_anzeigen(false);
        } else {
            localStorage.removeItem('gemini-consent');
        }
    };

    // Alles resetten wenn neuer agent
    useEffect(() => {
        set_eingabe_zeug(aktueller_agent.defaultInput);
        set_ergebnis_da(false);
        set_hacker_text([]);
    }, [welcher_agent]);

    // Immer nach unten scrollen im terminal
    useEffect(() => {
        if (scroll_ding_ref.current) {
            scroll_ding_ref.current.scrollTop = scroll_ding_ref.current.scrollHeight;
        }
    }, [hacker_text]);

    const start_den_bums = () => {
        if (!haken_gesetzt) {
            // Wackeln lassen wenn haken fehlt
            set_warnung_anzeigen(true);
            setTimeout(() => set_warnung_anzeigen(false), 500);
            return;
        }
        mach_matrix();
    };

    const mach_matrix = async () => {
        set_am_machen(true);
        set_ergebnis_da(false);
        set_hacker_text([]);

        const uhrzeit = new Date().toLocaleTimeString('de-DE', { hour12: false });
        
        // Logs nacheinander anzeigen
        for (const zeile of aktueller_agent.logs) {
            await new Promise(r => setTimeout(r, zeile.t === 0 ? 0 : 600)); 
            set_hacker_text(vorher => [...vorher, `${uhrzeit} ${zeile.msg}`]);
        }

        set_am_machen(false);
        set_ergebnis_da(true);
    };

    const BewegDing = motion.div as any;

    return (
        <BewegDing 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-[#050505] text-slate-300 font-mono relative z-[100]"
        >
            <div className="container mx-auto max-w-7xl px-6 pt-32 pb-20">
                
                {/* 1. Oben Menu */}
                <div className="flex flex-col gap-8 mb-16">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={onBack}
                            className="group w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 shrink-0"
                        >
                            <ArrowLeft size={20} className="text-white group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <span className="font-mono text-accent text-xs tracking-[0.3em] uppercase block mb-1">Live Demo</span>
                            <h1 className="text-4xl md:text-6xl font-serif font-medium text-white tracking-tight">Opal Agentic Engine</h1>
                        </div>
                    </div>

                    {/* Agenten Buttons */}
                    <div className="flex flex-wrap gap-2">
                        {AGENTEN_LISTE.map((agent) => (
                            <button
                                key={agent.id}
                                onClick={() => set_welcher_agent(agent.id)}
                                className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                                    welcher_agent === agent.id 
                                    ? 'bg-accent text-black shadow-[0_0_15px_rgba(0,229,255,0.4)] scale-105' 
                                    : 'bg-white/5 text-slate-500 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {agent.title.replace('-Agent', '').replace('Content-', '')}
                            </button>
                        ))}
                    </div>
                </div>


                {/* GROSSES GRID LAYOUT */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    
                    {/* LINKS: Einstellungen (Breite 5) */}
                    <div className="lg:col-span-5 flex flex-col gap-10">
                        
                        {/* Agent Infos */}
                        <AnimatePresence mode="wait">
                            <BewegDing
                                key={welcher_agent}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                <div className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-mono">Aktiver Agent</div>
                                <div className="text-white font-serif text-3xl flex items-center gap-3 mb-4">
                                    <aktueller_agent.icon className="text-accent" size={28} strokeWidth={1.5} />
                                    {aktueller_agent.title}
                                </div>
                                <p className="text-slate-400 text-base leading-relaxed font-light">
                                    {aktueller_agent.description}
                                </p>
                            </BewegDing>
                        </AnimatePresence>

                        {/* Knöpfe und so */}
                        <div className="space-y-8">
                             {/* Textfeld */}
                             <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        {aktueller_agent.inputLabel}
                                    </label>
                                    <div className="flex items-center gap-1 text-[10px] text-accent/70 uppercase tracking-widest">
                                        <PenLine size={10} />
                                        <span>Eingabe</span>
                                    </div>
                                </div>
                            
                                <div className="relative group">
                                    <textarea 
                                        value={eingabe_zeug}
                                        onChange={(e) => set_eingabe_zeug(e.target.value)}
                                        rows={6}
                                        className="w-full bg-white/5 rounded-xl p-6 text-slate-400 placeholder:text-slate-600 focus:text-white focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all font-mono leading-relaxed resize-none shadow-inner"
                                    />
                                </div>
                            </div>

                            {/* Schieberegler */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <label className="text-sm text-white font-serif">{aktueller_agent.sliderLabel}</label>
                                    <span className="text-accent font-bold font-mono">Level {wie_krass}</span>
                                </div>
                                <input 
                                    type="range" 
                                    min={1} 
                                    max={5} 
                                    value={wie_krass} 
                                    onChange={(e) => set_wie_krass(Number(e.target.value))}
                                    className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-white"
                                />
                                <div className="flex justify-between text-[10px] text-slate-600 uppercase tracking-widest font-mono">
                                    <span>{aktueller_agent.sliderRange[0]}</span>
                                    <span>{aktueller_agent.sliderRange[1]}</span>
                                </div>
                            </div>

                             {/* Start Knopf + Haken */}
                             <div className="pt-6 border-t border-white/5 space-y-6">
                                <BewegDing 
                                    animate={warnung_anzeigen ? { x: [-5, 5, -5, 5, 0] } : {}}
                                    transition={{ duration: 0.4 }}
                                    className="space-y-2"
                                >
                                    <div className="flex items-start gap-3">
                                        <input 
                                            type="checkbox" 
                                            id="ai-consent" 
                                            checked={haken_gesetzt}
                                            onChange={wenn_haken_klickt}
                                            className={`mt-0.5 w-4 h-4 accent-accent cursor-pointer bg-white/5 border-none rounded appearance-none checked:bg-accent relative after:content-[''] after:absolute after:hidden after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-black after:left-[5px] after:top-[1px] after:rotate-45 checked:after:block transition-all ${warnung_anzeigen ? 'ring-2 ring-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]' : ''}`}
                                        />
                                        <label 
                                            htmlFor="ai-consent" 
                                            className={`text-xs font-light leading-relaxed cursor-pointer select-none transition-colors ${warnung_anzeigen ? 'text-red-400 font-bold' : 'text-slate-400'}`}
                                        >
                                            Ich bin damit einverstanden, dass meine Eingaben zur Verarbeitung an <strong>Google Gemini</strong> gesendet werden.
                                        </label>
                                    </div>
                                    <p className="text-[10px] text-slate-600 pl-7">
                                        Details zum Datenschutz findest du <button onClick={onOpenPrivacy} className="text-accent underline hover:text-white">hier</button>.
                                    </p>
                                </BewegDing>

                                <button
                                    onClick={start_den_bums}
                                    disabled={am_machen}
                                    className="w-full py-5 bg-white hover:bg-accent text-black font-bold uppercase tracking-widest rounded-full transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95"
                                >
                                    {am_machen ? <Loader2 className="animate-spin" size={18} /> : <Play className="fill-current" size={18} />}
                                    <span>Workflow Starten</span>
                                </button>
                            </div>

                        </div>
                    </div>


                    {/* RECHTS: Ergebnisse (Breite 7) */}
                    <div className="lg:col-span-7 flex flex-col gap-8">
                        
                         {/* Hacker Terminal */}
                         <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-4 min-h-[160px] flex flex-col">
                            <div className="text-xs text-slate-500 font-mono mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent/50 animate-pulse"></span>
                                system_ablauf.log
                            </div>
                            <div className="w-full font-mono text-[11px] h-full text-slate-400 space-y-1 overflow-y-auto max-h-[200px] custom-scrollbar" ref={scroll_ding_ref}>
                                {hacker_text.length === 0 && !am_machen && (
                                    <span className="text-slate-700 italic">// Warten auf Start...</span>
                                )}
                                {hacker_text.map((zeile, i) => (
                                    <div key={i} className="break-all border-l-2 border-slate-800 pl-2">
                                        {zeile}
                                    </div>
                                ))}
                                {am_machen && <span className="animate-pulse text-accent">_</span>}
                            </div>
                        </div>

                         {/* Ergebnisse Anzeigen */}
                        <AnimatePresence mode="wait">
                            {ergebnis_da && (
                                <BewegDing 
                                    key={welcher_agent + '-results'}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    className="space-y-8"
                                >
                                    {/* Überschrift */}
                                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                        <div>
                                            <div className="text-xs font-bold tracking-widest text-slate-500 mb-1">GENERIERTE_ERGEBNISSE</div>
                                            <div className="text-[10px] text-slate-600">KI-Generiert (Gemini 3)</div>
                                        </div>
                                    </div>

                                    {/* BASH STYLE Schritte */}
                                    <div className="space-y-3">
                                        <div className="text-xs font-bold text-white uppercase tracking-widest">Verarbeitungsschritte</div>
                                        <div className="w-full bg-[#080808] rounded-lg border border-white/10 font-mono text-xs overflow-hidden shadow-2xl">
                                            {/* Fake Terminal Oben */}
                                            <div className="bg-[#151515] px-4 py-2 flex items-center gap-2 border-b border-white/5">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                                                </div>
                                                <div className="ml-2 text-slate-500">root@opal-engine:~/{welcher_agent}</div>
                                            </div>
                                            {/* Terminal Inhalt */}
                                            <div className="p-4 space-y-4 text-slate-300">
                                                {aktueller_agent.processingSteps.map((schritt, idx) => (
                                                    <div key={idx} className="space-y-1">
                                                        <div className="flex gap-2 text-white">
                                                            <span className="text-green-500">➜</span>
                                                            <span className="text-blue-400">~</span>
                                                            <span>{schritt.command}</span>
                                                        </div>
                                                        <div className="pl-4 text-slate-400 leading-relaxed opacity-80">
                                                            {schritt.output.map((zeile, lIdx) => (
                                                                <div key={lIdx}>{zeile}</div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                                <div className="flex gap-2">
                                                    <span className="text-green-500">➜</span>
                                                    <span className="text-blue-400">~</span>
                                                    <span className="animate-pulse">_</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Das fertige Ding */}
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-white uppercase tracking-widest">Endergebnis</div>
                                        {aktueller_agent.renderArtifact()}
                                    </div>

                                    {/* Warnung */}
                                    <div className="p-4 bg-yellow-500/5 text-yellow-500/70 text-[10px] flex items-start gap-2 leading-relaxed rounded-lg border border-yellow-500/10">
                                        <AlertTriangle size={12} className="shrink-0 mt-0.5" />
                                        <p>Haftungsausschluss: Diese Inhalte wurden durch eine Künstliche Intelligenz (Google Gemini 3) generiert. KI-Systeme können Fehler machen.</p>
                                    </div>

                                </BewegDing>
                            )}
                        </AnimatePresence>
                    </div>

                </div>

                {/* Unten Action */}
                <div className="mt-32 mb-10">
                    <div 
                        onClick={onContact}
                        className="relative rounded-3xl overflow-hidden cursor-pointer group bg-white/5 transition-all duration-500"
                    >
                        {/* Blauer effekt wenn maus drüber */}
                        <div className="absolute inset-0 bg-accent/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        
                        {/* Verlauf der sich bewegt */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>

                        <div className="relative z-10 px-8 py-20 flex flex-col items-center text-center">
                            
                            <h3 className="text-3xl md:text-5xl font-serif text-white mb-6 tracking-tight group-hover:scale-105 transition-transform duration-500">
                            Bereit für autonome <span className="text-accent">Workflows?</span>
                            </h3>
                            
                            <p className="text-slate-400 text-base max-w-lg mx-auto leading-relaxed mb-10 font-light group-hover:text-slate-200 transition-colors">
                                Lassen Sie uns definieren, welche Aufgaben Ihre digitalen Mitarbeiter übernehmen sollen.
                            </p>
                            
                            <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-full hover:bg-accent transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] hover:scale-105">
                                Jetzt Termin Vereinbaren
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="mt-16 text-center">
                    <button onClick={onBack} className="text-sm font-mono text-slate-500 hover:text-white transition-colors underline underline-offset-4">
                        Zurück zur Startseite
                    </button>
                </div>

            </div>
            <Footer simple onOpenImprint={onOpenImprint} onOpenPrivacy={onOpenPrivacy} />
        </BewegDing>
    );
};