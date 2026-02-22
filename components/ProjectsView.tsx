import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Footer } from './Footer';

interface ProjectsViewProps {
  onBack: () => void;
  onContact: () => void;
  onOpenImprint: () => void;
  onOpenPrivacy: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onBack, onContact, onOpenImprint, onOpenPrivacy }) => {
  const MotionDiv = motion.div as any;
  return (
    <MotionDiv 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="min-h-screen bg-[#050505] relative z-[100]"
    >
        <div className="container mx-auto max-w-6xl px-6 pt-32 pb-20 relative z-10 min-h-[80vh] flex flex-col">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-20">
                <button 
                    onClick={onBack}
                    className="group w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-all border border-white/5"
                >
                    <ArrowLeft size={20} className="text-white group-hover:-translate-x-1 transition-transform" />
                </button>
                <div>
                    <span className="font-mono text-accent text-xs tracking-widest uppercase block mb-1">Portfolio</span>
                    <h1 className="text-3xl md:text-6xl font-serif text-white">Ausgewählte Arbeiten</h1>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                
                {/* Project: Innowelt Studios */}
                <Reveal width="100%">
                    <a href="https://innowelt-studios.de" target="_blank" rel="noopener noreferrer" className="group block h-full">
                        {/* Simulated Browser Preview Container */}
                        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(0,229,255,0.15)] group-hover:-translate-y-2">
                            
                            {/* Browser Content */}
                            <div className="absolute inset-0 bg-black flex flex-col">
                                {/* Fake Browser Bar */}
                                <div className="h-7 bg-[#111] w-full flex items-center px-4 gap-1.5 z-20 border-b border-white/5">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                    {/* URL Bar Simulation */}
                                    <div className="ml-4 flex-1 h-3 bg-white/5 rounded-full max-w-[200px] opacity-50"></div>
                                </div>
                                
                                {/* Viewport Area - VIDEO LOADED HERE */}
                                <div className="relative w-full h-full bg-black overflow-hidden">
                                     <video 
                                        src="https://videos.files.wordpress.com/uo8dFsJ6/b6765021-d0ff-42a6-a3fc-720774b4f17a.mov" 
                                        poster="https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=2564&auto=format&fit=crop"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 bg-black"
                                     />
                                     
                                     {/* Subtle Dark Overlay to keep text readable/moody, fades out on hover */}
                                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
                                </div>
                            </div>

                            {/* Hover Action Icon */}
                            <div className="absolute bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-xl z-30">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>

                        <div className="mt-8 px-2">
                            <h3 className="text-2xl font-serif text-white mb-3 group-hover:text-accent transition-colors">Innowelt Studios</h3>
                            <p className="text-slate-400 font-light leading-relaxed text-sm mb-4">
                                Wir sind ein junges, dynamisches Team, das sich auf die professionelle Erstellung von KI-generierten Werbe- und Erklärvideos spezialisiert hat. Durch den gezielten Einsatz künstlicher Intelligenz verwandeln wir selbst komplexe Inhalte in emotionale, leicht verständliche Bewegtbilder.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">KI-Video</span>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">Marketing</span>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">Content</span>
                            </div>
                        </div>
                    </a>
                </Reveal>

                {/* Project: Concret Marketing */}
                <Reveal width="100%" delay={0.2}>
                    <a href="https://concret-marketing.de" target="_blank" rel="noopener noreferrer" className="group block h-full">
                        {/* Simulated Browser Preview Container */}
                        <div className="relative aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(0,229,255,0.15)] group-hover:-translate-y-2">
                            
                            {/* Browser Content */}
                            <div className="absolute inset-0 bg-black flex flex-col">
                                {/* Fake Browser Bar */}
                                <div className="h-7 bg-[#111] w-full flex items-center px-4 gap-1.5 z-20 border-b border-white/5">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                    {/* URL Bar Simulation */}
                                    <div className="ml-4 flex-1 h-3 bg-white/5 rounded-full max-w-[200px] opacity-50"></div>
                                </div>
                                
                                {/* Viewport Area - IMAGE/VIDEO PLACEHOLDER */}
                                <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
                                     {/* PLATZHALTER: Hier Bild oder Video einfügen */}
                                     <img 
                                        src="https://picsum.photos/seed/concret/800/600" 
                                        alt="Concret Marketing Preview"
                                        className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 bg-black"
                                     />
                                     
                                     {/* Subtle Dark Overlay to keep text readable/moody, fades out on hover */}
                                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
                                </div>
                            </div>

                            {/* Hover Action Icon */}
                            <div className="absolute bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-xl z-30">
                                <ArrowUpRight size={20} />
                            </div>
                        </div>

                        <div className="mt-8 px-2">
                            <h3 className="text-2xl font-serif text-white mb-1 group-hover:text-accent transition-colors">Concret Marketing</h3>
                            <p className="text-xs font-mono text-accent uppercase tracking-widest mb-3">Digital Signage • Made in Germany</p>
                            
                            <div className="text-slate-400 font-light leading-relaxed text-sm mb-4 space-y-3">
                                <p>
                                    Als Deutscher Technologieanbieter und Fachagentur für Digital Signage entwickeln wir ganzheitliche Marketing-Konzepte und KI-basierte Softwarelösungen.
                                </p>
                                <p>
                                    Die 100% in Deutschland entwickelte Hard- und Software verwandelt öffentliche Räume in zeitgemäße Informationszentren und ermöglicht die Interaktion zwischen Bürgerinnen und Bürgern, Kommunen, Unternehmen oder Gästen.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">Digital Signage</span>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">KI-Software</span>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-wider">Hardware</span>
                            </div>
                        </div>
                    </a>
                </Reveal>

            </div>

            {/* CTA SECTION - Aligned with Showcase View */}
            <div className="mt-32 mb-10">
                <div 
                    onClick={onContact}
                    className="relative rounded-3xl overflow-hidden cursor-pointer group bg-white/5 transition-all duration-500"
                >
                    {/* Hover Effect Layer - Blue Blur */}
                    <div className="absolute inset-0 bg-accent/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Subtle Gradient that moves */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>

                    <div className="relative z-10 px-8 py-20 flex flex-col items-center text-center">
                        
                        <h3 className="text-3xl md:text-5xl font-serif text-white mb-6 tracking-tight group-hover:scale-105 transition-transform duration-500">
                           Vision wird <span className="text-accent">Wirklichkeit.</span>
                        </h3>
                        
                        <p className="text-slate-400 text-base max-w-lg mx-auto leading-relaxed mb-10 font-light group-hover:text-slate-200 transition-colors">
                            Ob Web-Neuentwicklung oder KI-Integration – lassen Sie uns gemeinsam das nächste Level erreichen.
                        </p>
                        
                        <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-full hover:bg-accent transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] hover:scale-105">
                            Jetzt Termin Vereinbaren
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Nav - Matches Showcase View */}
            <div className="mt-16 text-center">
                <button onClick={onBack} className="text-sm font-mono text-slate-500 hover:text-white transition-colors underline underline-offset-4">
                    Zurück zur Startseite
                </button>
            </div>
        </div>

        <Footer simple onOpenImprint={onOpenImprint} onOpenPrivacy={onOpenPrivacy} />
    </MotionDiv>
  );
};