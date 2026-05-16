import React from 'react';
import fotoIglesia from '../../../fotos/Foto iglesia.png';
import fotoRecepcion from '../../../fotos/Foto recepcion.png';

export default function LocationSection({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-hidden pt-16 pb-12 mt-10">

            {/* Ceremonia y Recepción unidas */}
            <div className="w-full max-w-[90%] md:max-w-md mx-auto fade-in-section relative z-10 flex flex-col items-center">

                {/* ── CEREMONIA ── */}
                <div className="text-center px-4 flex flex-col items-center mb-0 w-full">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>{config.couple.time} HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>CEREMONIA</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-4 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Catedral Católica de<br />Latacunga</p>
                    
                    {/* Foto Iglesia */}
                    <div className="w-full max-w-[280px] overflow-hidden rounded-lg shadow-md mb-6 border border-[var(--color-primary)]/20 bg-[var(--color-secondary)]/10">
                        <img src={fotoIglesia} alt="Catedral Católica de Latacunga" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700" />
                    </div>

                    <a href={config.links.catedralMap} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex tracking-widest shadow-sm rounded-sm bg-opacity-80 hover:scale-105 transition-transform" style={{ padding: '8px 12px', fontSize: '0.65rem', width: 'auto', position: 'relative', zIndex: 30 }}>
                        VER UBICACIÓN
                    </a>
                </div>

                {/* Línea divisoria clara entre Ceremonia y Recepción */}
                <div className="w-[80%] max-w-[320px] h-[1px] bg-[var(--color-primary-dark)] opacity-40 my-14"></div>

                {/* ── RECEPCIÓN ── */}
                <div className="text-center px-4 flex flex-col items-center mb-0 w-full">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>18:00 HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>RECEPCIÓN</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-4 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Quinta para Eventos<br />El Molle</p>
                    
                    {/* Foto Recepción */}
                    <div className="w-full max-w-[280px] overflow-hidden rounded-lg shadow-md mb-6 border border-[var(--color-primary)]/20 bg-[var(--color-secondary)]/10">
                        <img src={fotoRecepcion} alt="Quinta para Eventos El Molle" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700" />
                    </div>

                    <a href={config.links.recepcionMap} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex tracking-widest shadow-sm rounded-sm bg-opacity-80 hover:scale-105 transition-transform" style={{ padding: '8px 12px', fontSize: '0.65rem', width: 'auto', position: 'relative', zIndex: 30 }}>
                        VER UBICACIÓN
                    </a>
                </div>
            </div>

            {/* Separador Full Width Abajo */}
            <div className="w-full relative z-20 flex justify-center overflow-visible mb-6 pointer-events-none mt-12">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral" className="w-[100vw] max-w-none object-cover opacity-90 drop-shadow-sm" style={{ width: '100vw', maxWidth: '100vw', position: 'relative', left: '50%', transform: 'translateX(-50%)', marginTop: '-100px' }} />
            </div>
        </div>
    );
}
