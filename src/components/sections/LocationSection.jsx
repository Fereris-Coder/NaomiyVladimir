import React from 'react';
import { CountdownSection } from '../Multimedia';

export default function LocationSection({ config }) {
    return (
        <div id="location" className="relative z-10 w-full flex flex-col items-center pt-24 md:pt-40 pb-24 md:pb-48 overflow-visible">
            {/* ── ARREGLO FLORAL: INICIO SUPERIOR IZQUIERDO (Solo Desktop) ── */}
            <img 
                src="/assets/illustrations/floral_top_left.png" 
                alt="Decoración Esquina Superior" 
                loading="lazy"
                className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                style={{ top: '-75px', left: 'calc(max(0px, 50vw - 720px))', transform: 'scale(1) rotate(0deg)' }}
            />

            {/* ── FECHA Y CONTADOR (Separados de los nombres) ── */}
            <div className="w-full flex flex-col items-center justify-center gap-16 md:gap-24 mb-32 md:mb-48 fade-in-section w-full px-4">
                
                {/* FECHA */}
                <div className="flex items-center justify-center gap-4 md:gap-8 text-[var(--color-primary-dark)] whitespace-nowrap font-serif font-medium uppercase tracking-[0.25em] md:tracking-[0.35em] lining-nums" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                    <span>AGOSTO</span>
                    <span className="opacity-30 font-light">·</span>
                    <span>22</span>
                    <span className="opacity-30 font-light">·</span>
                    <span>2026</span>
                </div>

                {/* CONTADOR */}
                <div className="w-full md:w-auto flex-shrink-0">
                    <CountdownSection config={config} />
                </div>
            </div>

            {/* Ceremonia y Recepción unidas */}
            <div className="w-full max-w-[90%] md:max-w-4xl mx-auto fade-in-section relative z-10 flex flex-col md:flex-row items-start justify-center gap-10 md:gap-16">

                {/* ── CEREMONIA ── */}
                <div className="text-center px-4 flex flex-col items-center mb-0 w-full">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>{config.couple.time} HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>CEREMONIA</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-4 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Catedral Católica de<br />Latacunga</p>
                    
                    {/* Foto Iglesia (Clickable, Solo la imagen) */}
                    <a 
                        href={config.links.catedralMap} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group w-full max-w-[280px] overflow-hidden rounded-3xl mb-6 relative block cursor-pointer bg-transparent"
                    >
                        <img src="/assets/illustrations/iglesia_nueva.jpg?v=1" alt="Iglesia de San Francisco" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
                        
                        {/* Overlay Multiply & Blur */}
                        <div className="absolute inset-0 bg-[var(--color-primary-dark)]/40 backdrop-blur-[3px] mix-blend-multiply opacity-0 group-hover:opacity-100 transition-all duration-500 z-10"></div>
                        
                        {/* Map Icon */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                            <svg className="w-12 h-12 text-white drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </a>
                </div>

                {/* Línea divisoria clara entre Ceremonia y Recepción */}
                <div className="w-[80%] max-w-[320px] h-[1px] md:w-[1px] md:h-64 bg-[var(--color-primary-dark)] opacity-40 my-12 md:my-0 self-center"></div>

                {/* ── RECEPCIÓN ── */}
                <div className="text-center px-4 flex flex-col items-center mb-0 w-full">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>18:00 HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>RECEPCIÓN</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-4 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Quinta para Eventos<br />El Molle</p>
                    
                    {/* Foto Recepción (Clickable, Solo la imagen) */}
                    <a 
                        href={config.links.recepcionMap} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group w-full max-w-[280px] overflow-hidden rounded-3xl mb-6 relative block cursor-pointer bg-transparent"
                    >
                        <img src="/assets/illustrations/recepcion_nueva.jpg?v=1" alt="Quinta para Eventos El Molle" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
                        
                        {/* Overlay Multiply & Blur */}
                        <div className="absolute inset-0 bg-[var(--color-primary-dark)]/40 backdrop-blur-[3px] mix-blend-multiply opacity-0 group-hover:opacity-100 transition-all duration-500 z-10"></div>
                        
                        {/* Map Icon */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                            <svg className="w-12 h-12 text-white drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </a>
                </div>
            </div>

            {/* ── SEPARADOR HORIZONTAL (Solo Móvil) ── */}
            <div className="relative w-full h-[150px] md:hidden z-20 pointer-events-none mt-20 mb-12">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral" className="absolute top-[calc(50%+30px)] left-1/2 -translate-y-1/2 -translate-x-1/2 w-[120vw] max-w-none opacity-90 drop-shadow-sm" />
            </div>

            {/* ── ARREGLO FLORAL: DERECHO (Solo Desktop) ── */}
            <img 
                src="/assets/illustrations/floral_bottom_right.png" 
                alt="Decoración Esquina Derecha" 
                className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                style={{ bottom: '-150px', right: 'calc(max(0px, 50vw - 720px))' }}
            />
        </div>
    );
}
