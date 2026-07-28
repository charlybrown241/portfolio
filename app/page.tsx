"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useRef } from "react";

export default function Home() {
  const [copied, setCopied] = useState(false);
  // Référence pour contrôler le défilement du conteneur de projets
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("charlyotoo82@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Fonctions de navigation pour les boutons
  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // On se déplace de la largeur d'une carte de projet (environ 500px)
      const scrollAmount = 532; // 500px de largeur + 32px de gap (gap-8)
      
      scrollContainerRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#F3F4F6] text-black font-sans overflow-x-hidden relative select-none selection:bg-black selection:text-white">
      
      {/* 1. GRILLE DE LIGNES VERTICALES (Arrière-plan signature) */}
      <div className="absolute inset-0 grid grid-cols-6 pointer-events-none z-0">
        <div className="border-r border-black/[0.04] h-full"></div>
        <div className="border-r border-black/[0.04] h-full hidden md:block"></div>
        <div className="border-r border-black/[0.04] h-full hidden md:block"></div>
        <div className="border-r border-black/[0.04] h-full hidden md:block"></div>
        <div className="border-r border-black/[0.04] h-full hidden md:block"></div>
        <div className="h-full"></div>
      </div>

      {/* 2. BARRE LATÉRALE GAUCHE (Textes verticaux & réseaux) */}
      <aside className="absolute left-0 top-0 bottom-0 w-[80px] hidden lg:flex flex-col justify-between items-center py-12 z-40 text-[11px] font-bold tracking-widest text-black/60 uppercase pointer-events-none">
        <div className="flex flex-col gap-12 rotate-[-90deg] translate-y-16">
          <span className="hover:text-black pointer-events-auto cursor-pointer transition-colors">process</span>
          <span className="hover:text-black pointer-events-auto cursor-pointer transition-colors">développement</span>
          <span className="hover:text-black pointer-events-auto cursor-pointer transition-colors">conception</span>
        </div>
        <div className="flex flex-col gap-6 text-[10px] lowercase">
          <a href="https://linkedin.com/in/charly-otoo" target="_blank" rel="noopener noreferrer" className="hover:text-black pointer-events-auto rotate-[-90deg] transition-colors">in.</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-black pointer-events-auto rotate-[-90deg] transition-colors">git.</a>
        </div>
      </aside>

      {/* 3. HEADER / NAVBAR */}
      <header className="max-w-7xl mx-auto px-8 lg:pl-[100px] py-8 flex justify-between items-center relative z-40">
        <div className="text-2xl font-black tracking-tight text-black flex items-center">
          charly<span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38BDF8] ml-0.5 animate-pulse"></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-wider text-black/60">
          <a href="#" className="text-black border-b-2 border-black pb-1">accueil</a>
          <a href="#about" className="hover:text-black transition-colors">à propos</a>
          <a href="#projects" className="hover:text-black transition-colors">projets</a>
          <a href="#contact" className="hover:text-black transition-colors">contact</a>
        </nav>

        <div className="flex items-center gap-6">
          <a 
            href="/CV_Charly_Assoumou.pdf" 
            download="CV_Charly_Assoumou.pdf"
            className="text-xs font-bold uppercase tracking-wider border border-black px-4 py-2 hover:bg-black hover:text-white transition-all duration-300"
          >
            Télécharger CV
          </a>
          <a 
            href="#contact" 
            className="text-xs font-bold uppercase tracking-wider hover:underline transition-all hidden sm:inline-block"
          >
            ME CONTACTER
          </a>
        </div>
      </header>

      {/* 4. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-8 lg:pl-[100px] min-h-[calc(100vh-100px)] flex flex-col justify-center relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center w-full py-12">
          
          {/* TEXTES DE GAUCHE */}
          <div className="lg:col-span-5 flex flex-col justify-center relative z-20">
            <span className="text-sm font-bold text-black/60 mb-2">Hello World, je suis</span>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-none mb-6">
              charly<span className="text-[#FF4F18]">.</span>
            </h1>

            <p className="text-sm md:text-base text-black/70 leading-relaxed max-w-md mb-8">
              Développeur Full-Stack basé à Casablanca. Je traduis vos idées complexes en architectures web robustes, performantes et magnifiquement calibrées.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              <button 
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-[#1A1A1A] hover:bg-black text-white px-8 py-4 text-xs uppercase font-bold tracking-widest transition-colors duration-300 text-center"
              >
                Planifier un échange
              </button>
              <a 
                href="/CV_Charly_Assoumou.pdf" 
                download="CV_Charly_Assoumou.pdf"
                className="border-2 border-black hover:bg-black hover:text-white text-black px-8 py-4 text-xs uppercase font-bold tracking-widest transition-colors duration-300 text-center flex items-center justify-center gap-2"
              >
                Télécharger mon CV <span>↓</span>
              </a>
            </div>
          </div>

          {/* ZONE DROITE : PHOTO AVEC INFOBULLES INTERACTIVES */}
          <div className="lg:col-span-7 flex justify-center relative py-12">
            <div className="relative w-[300px] h-[380px] md:w-[450px] md:h-[550px] flex items-end justify-center">
              
              {/* Image Principale */}
              <div className="w-full h-[110%] relative z-20 grayscale contrast-115 -translate-y-[12%] md:-translate-y-[16%] transition-transform duration-300">
                <Image
                  src="/images/profil.png"
                  alt="Charly Assoumou"
                  fill
                  priority
                  className="object-contain object-bottom"
                />
              </div>

              {/* INFOBULLE 1 : UI Design (Haut Gauche) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute top-[20%] left-0 md:-left-8 bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-wider py-2 px-3.5 shadow-xl z-30 flex items-center gap-1.5"
              >
                <span>UI/UX Design</span>
                <span className="text-[#38BDF8]">✦</span>
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[6px] border-l-[#1A1A1A]" />
              </motion.div>

              {/* INFOBULLE 2 : Mobile Apps (Milieu Droite) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute top-[35%] right-[-10px] md:right-[-40px] bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-wider py-2 px-3.5 shadow-xl z-30 flex items-center gap-1.5"
              >
                <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[6px] border-r-[#1A1A1A]" />
                <span>Applications Mobiles</span>
              </motion.div>

              {/* INFOBULLE 3 : Laravel & React (Bas Gauche) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.9, type: "spring" }}
                className="absolute bottom-[20%] left-[-20px] md:left-[-60px] bg-[#1A1A1A] text-white text-[11px] font-bold uppercase tracking-wider py-2 px-3.5 shadow-xl z-30 flex items-center gap-1.5"
              >
                <span>Full-Stack Laravel & React</span>
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[6px] border-l-[#1A1A1A]" />
              </motion.div>

              {/* RECTANGLES DE COMPÉTENCE */}
              <div className="absolute bottom-[10%] right-[-10px] md:right-[-40px] flex flex-col gap-2 z-30">
                <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-xs rounded shadow-lg hover:scale-105 transition-transform cursor-pointer">
                  UI
                </div>
                <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center text-[10px] rounded shadow-lg hover:scale-105 transition-transform cursor-pointer">
                  &lt;/&gt;
                </div>
                <div className="w-10 h-10 bg-[#1A1A1A] text-white flex items-center justify-center rounded shadow-lg hover:scale-105 transition-transform cursor-pointer">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5. SECTION À PROPOS */}
      <section id="about" className="bg-[#F3F4F6] border-t border-black/[0.05] py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-8 lg:pl-[100px] grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-black uppercase tracking-tight text-black/40">About<br/><span className="text-black">Myself.</span></h2>
          </div>
          <div className="md:col-span-8 text-black/70 text-sm md:text-base leading-relaxed space-y-4">
            <p>
              Je m'appelle Charly Assoumou, développeur et concepteur d'architectures web robustes. Loin des modèles préconçus, je mise sur une structure asymétrique, brute et carrée : du code propre, une exécution performante et des interfaces mémorables.
            </p>
          </div>
        </div>
      </section>

      {/* 6. SECTION PROJETS (Défilement horizontal asymétrique avec contrôles) */}
      <section id="projects" className="py-24 border-t border-black/[0.05] relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 lg:pl-[100px] mb-12">
          <h2 className="text-4xl font-black uppercase tracking-tight text-black">
            Projets<span className="text-[#FF4F18]">.</span>
          </h2>
          
          {/* Zone d'indications et de boutons alignés */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
            <p className="text-xs font-bold uppercase tracking-widest text-black/40">
              Explorez mes réalisations
            </p>
            
            {/* Boutons brutalistes de navigation */}
            <div className="flex gap-3">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 border-2 border-black bg-white hover:bg-[#1A1A1A] hover:text-white text-black text-sm font-black transition-colors duration-200 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                aria-label="Projet précédent"
              >
                ←
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 border-2 border-black bg-white hover:bg-[#1A1A1A] hover:text-white text-black text-sm font-black transition-colors duration-200 flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                aria-label="Projet suivant"
              >
                ➔
              </button>
            </div>
          </div>
        </div>

        {/* Conteneur de scroll (sans barre de défilement visible et contrôlé) */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-hidden px-8 lg:pl-[100px] pb-8 scroll-smooth snap-x snap-mandatory"
        >
          
          {/* Projet 1: MFS Insights */}
          <div className="min-w-[300px] md:min-w-[500px] bg-white border border-black/10 p-6 snap-start group flex flex-col justify-between">
            <div>
              <div className="relative w-full h-[200px] md:h-[300px] overflow-hidden mb-6 bg-gray-100">
                <Image
                  src="/images/projet1.png"
                  alt="MFS Insights"
                  fill
                  className="object-cover transition-all duration-500 scale-100 group-hover:scale-102"
                />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-black mb-2">MFS-Insights</h3>
              <p className="text-xs text-black/60 leading-relaxed mb-6">
                Plateforme d'analyses de données institutionnelles et de formulaires dynamiques complexes.
              </p>
            </div>
            <a 
              href="https://mfs-insights.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-xs font-black uppercase tracking-wider text-black group-hover:text-[#FF4F18] transition-colors"
            >
              Visiter le site <span className="ml-2">➔</span>
            </a>
          </div>

          {/* Projet 2: Itsu */}
          <div className="min-w-[300px] md:min-w-[500px] bg-white border border-black/10 p-6 snap-start group flex flex-col justify-between">
            <div>
              <div className="relative w-full h-[200px] md:h-[300px] overflow-hidden mb-6 bg-gray-100">
                <Image
                  src="/images/projet2.png"
                  alt="Itsu"
                  fill
                  className="object-cover transition-all duration-500 scale-100 group-hover:scale-102"
                />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-black mb-2">Itsu</h3>
              <p className="text-xs text-black/60 leading-relaxed mb-6">
                Conception d'une interface asymétrique et épurée optimisée pour l'expérience utilisateur moderne.
              </p>
            </div>
            <a 
              href="https://itsu.ma" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-xs font-black uppercase tracking-wider text-black group-hover:text-[#FF4F18] transition-colors"
            >
              Visiter le site <span className="ml-2">➔</span>
            </a>
          </div>

          {/* Projet 3: MFS Insights */}
          <div className="min-w-[300px] md:min-w-[500px] bg-white border border-black/10 p-6 snap-start group flex flex-col justify-between">
            <div>
              <div className="relative w-full h-[200px] md:h-[300px] overflow-hidden mb-6 bg-gray-100">
                <Image
                  src="/images/projet1.png"
                  alt="MFS Insights"
                  fill
                  className="object-cover transition-all duration-500 scale-100 group-hover:scale-102"
                />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-black mb-2">MFS-Insights</h3>
              <p className="text-xs text-black/60 leading-relaxed mb-6">
                Plateforme d'analyses de données institutionnelles et de formulaires dynamiques complexes.
              </p>
            </div>
            <a 
              href="https://mfs-insights.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-xs font-black uppercase tracking-wider text-black group-hover:text-[#FF4F18] transition-colors"
            >
              Visiter le site <span className="ml-2">➔</span>
            </a>
          </div>

          {/* Projet 4: Itsu */}
          <div className="min-w-[300px] md:min-w-[500px] bg-white border border-black/10 p-6 snap-start group flex flex-col justify-between">
            <div>
              <div className="relative w-full h-[200px] md:h-[300px] overflow-hidden mb-6 bg-gray-100">
                <Image
                  src="/images/projet2.png"
                  alt="Itsu"
                  fill
                  className="object-cover transition-all duration-500 scale-100 group-hover:scale-102"
                />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight text-black mb-2">Itsu</h3>
              <p className="text-xs text-black/60 leading-relaxed mb-6">
                Conception d'une interface asymétrique et épurée optimisée pour l'expérience utilisateur moderne.
              </p>
            </div>
            <a 
              href="https://itsu.ma" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center text-xs font-black uppercase tracking-wider text-black group-hover:text-[#FF4F18] transition-colors"
            >
              Visiter le site <span className="ml-2">➔</span>
            </a>
          </div>

        </div>
      </section>

      {/* 7. SECTION CONTACT */}
      <section id="contact" className="py-32 border-t border-black bg-white text-black relative z-10">
        <div className="max-w-7xl mx-auto px-8 lg:pl-[100px]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Colonne gauche : Titre, Localisation & CTA Direct */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-black/40 block mb-3">✦ DISPONIBLE POUR DE NOUVEAUX PROJETS</span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none">
                  Let's Talk<span className="text-[#FF4F18]">.</span>
                </h2>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-black/40">Localisation</p>
                <p className="text-sm font-bold text-black flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse inline-block"></span>
                  Casablanca, Maroc / Libreville, Gabon
                </p>
              </div>

              {/* Bouton brutaliste de copie rapide d'email */}
              <div className="pt-4">
                <button
                  onClick={handleCopyEmail}
                  className="w-full sm:w-auto border-2 border-black bg-black text-white hover:bg-white hover:text-black px-8 py-4 text-xs uppercase font-bold tracking-widest transition-colors duration-300 flex items-center justify-center gap-3"
                >
                  <span>{copied ? "Email copié !" : "Copier mon adresse email"}</span>
                  {!copied && <span className="text-[#38BDF8]">✦</span>}
                </button>
              </div>
            </div>

            {/* Colonne droite : Canaux de communication épurés */}
            <div className="lg:col-span-7 w-full border-t border-black lg:border-t-0">
              
              {/* Ligne Email */}
              <div className="border-b border-black py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/40 block mb-1">Par message</span>
                  <a href="mailto:charlyotoo82@gmail.com" className="text-lg md:text-xl font-black tracking-tight hover:text-[#FF4F18] transition-colors duration-200">
                    charlyotoo82@gmail.com
                  </a>
                </div>
                <a href="mailto:charlyotoo82@gmail.com" className="w-10 h-10 border border-black rounded-full flex items-center justify-center text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300">
                  ➔
                </a>
              </div>

              {/* Ligne WhatsApp */}
              <div className="border-b border-black py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/40 block mb-1">Par téléphone ou chat</span>
                  <a href="https://wa.me/212704695707" target="_blank" rel="noopener noreferrer" className="text-lg md:text-xl font-black tracking-tight hover:text-[#FF4F18] transition-colors duration-200">
                    +212 704 695 707
                  </a>
                </div>
                <a href="https://wa.me/212704695707" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-black rounded-full flex items-center justify-center text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300">
                  ➔
                </a>
              </div>

              {/* Ligne LinkedIn */}
              <div className="border-b border-black py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-black/40 block mb-1">Réseau professionnel</span>
                  <a href="https://www.linkedin.com/in/charly-otoo" target="_blank" rel="noopener noreferrer" className="text-lg md:text-xl font-black tracking-tight hover:text-[#FF4F18] transition-colors duration-200">
                    linkedin.com/in/charly-otoo
                  </a>
                </div>
                <a href="https://www.linkedin.com/in/charly-otoo" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-black rounded-full flex items-center justify-center text-sm font-bold hover:bg-black hover:text-white transition-colors duration-300">
                  ➔
                </a>
              </div>

            </div>

          </div>

          {/* Footer */}
          <div className="mt-32 pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-black/40">
            <span>© {new Date().getFullYear()} Charly Assoumou. Tous droits réservés.</span>
            <span>Développé depuis Casablanca</span>
          </div>

        </div>
      </section>

    </main>
  );
}