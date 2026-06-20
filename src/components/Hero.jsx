import React from 'react';
import heroImg from '../../fotos/novios fet 2.png';
import foto2 from '../../fotos/foto 2.jpeg';

export default function Hero({ config }) {
    return (
        <section id="cover" className="section-full relative flex flex-col fade-in-section active bg-transparent pb-12">
            
            {/* Top Half: Full Screen width Photo (16:9 approx) */}
            <div className="relative w-full h-[55vh] sm:h-[60vh] overflow-hidden">
                <img src={heroImg} alt="Nuestra Boda" className="w-full h-full object-cover object-center" />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>
                
                {/* Nuestra Boda Text Overlay */}
                <div className="absolute inset-0 w-full text-center px-4 flex flex-col items-center justify-center">
                    <h1 style={{ fontFamily: 'var(--font-heading)' }} className="text-6xl sm:text-7xl md:text-8xl text-white drop-shadow-md mb-2 w-full text-center">Nuestra Boda</h1>
                    <div className="cover-date inline-flex items-center justify-center gap-4 py-2 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm mt-2 text-white">
                        <span className="date-heart text-white opacity-80">❦</span>
                        <span className="date-text tracking-[0.2em] font-medium text-white text-sm md:text-base">{config.couple.dateDisplay}</span>
                        <span className="date-heart text-white opacity-80">❦</span>
                    </div>
                </div>
            </div>

            {/* Bottom Half: Monogram, Initials, and Foto 2 */}
            <div className="cover-content text-center z-10 px-4 w-full flex-grow flex flex-col items-center justify-center pt-10 pb-4 relative">
                
                {/* Monogram */}
                <div className="mb-4 w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[var(--color-secondary)] shadow-xl mx-auto flex-shrink-0 relative bg-white">
                    <img src="/styleGuide/N&V_Monograma.jpeg" alt="Naomi & Vladimir Logo" className="w-full h-full object-cover" />
                </div>

                {/* Names */}
                <div className="cover-names mb-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                    <span className="script-name text-4xl sm:text-5xl md:text-6xl font-heading text-[var(--color-text)]">Naomi</span>
                    <span className="cover-divider text-[var(--color-accent)] text-xl font-serif italic">&amp;</span>
                    <span className="script-name text-4xl sm:text-5xl md:text-6xl font-heading text-[var(--color-text)]">Vladimir</span>
                </div>

                <div className="w-20 h-[2px] bg-[var(--color-accent)] my-4 mx-auto rounded-full opacity-60"></div>
            </div>

            {/* Foto 2 introduced directly below monogram with gradient mask for elegant transition */}
            <div className="relative w-full max-w-lg mx-auto mt-2 mb-8 px-4 flex justify-center">
                <div className="mask-gradient w-full h-[60vh] max-h-[800px] border border-transparent">
                    <img src={foto2} alt="Los Novios" className="w-full h-full object-cover object-center" />
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                className="mt-2 flex flex-col items-center cursor-pointer group w-full"
                onClick={() => window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'smooth' })}
            >
                <span className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-light)] mb-2 font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                    Descubrir
                </span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-accent)] to-transparent relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-primary-dark)] animate-float-bob"></div>
                </div>
            </div>
        </section>
    );
}
