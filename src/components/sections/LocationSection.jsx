import React from 'react';

export default function LocationSection({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-hidden pt-16 pb-12 mt-10">


            <div className="w-full max-w-[90%] md:max-w-md mx-auto fade-in-section relative z-10 flex flex-col">
                <div className="text-center px-4 flex flex-col items-center mb-0">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>{config.couple.time} HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>CEREMONIA</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-8 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Catedral Católica de<br />Latacunga</p>
                    <a href={config.links.catedralMap} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex tracking-widest shadow-sm rounded-sm bg-opacity-80 hover:scale-105 transition-transform" style={{ padding: '8px 12px', fontSize: '0.65rem', width: 'auto', position: 'relative', zIndex: 30 }}>
                        VER UBICACIÓN
                    </a>
                </div>
            </div>

            {/* Separador Full Width */}
            <div className="w-full relative z-20 flex justify-center overflow-visible mb-0 pointer-events-none">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral" className="w-[100vw] max-w-none object-cover opacity-90 drop-shadow-sm" style={{ width: '100vw', maxWidth: '100vw', position: 'relative', left: '50%', transform: 'translateX(-50%) scaleX(-1)', marginTop: '-100px' }} />
            </div>

            <div className="w-full max-w-[90%] md:max-w-md mx-auto fade-in-section relative z-10 flex flex-col" style={{ marginTop: '-20px' }}>
                <div className="text-center px-4 flex flex-col items-center mb-0 mt-0">
                    <h3 className="font-serif font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.1em' }}>18:00 HRS.</h3>
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-4 border-b border-[var(--color-primary)]/40 px-6 pb-2 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em' }}>RECEPCIÓN</h2>
                    <p className="font-sans text-[var(--color-text-light)] mb-8 uppercase font-semibold leading-loose" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Quinta para Eventos<br />El Molle</p>
                    <a href={config.links.recepcionMap} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex tracking-widest shadow-sm rounded-sm bg-opacity-80 hover:scale-105 transition-transform" style={{ padding: '8px 12px', fontSize: '0.65rem', width: 'auto', position: 'relative', zIndex: 30 }}>
                        VER UBICACIÓN
                    </a>
                </div>
            </div>

            {/* Separador Full Width Abajo */}
            <div className="w-full relative z-20 flex justify-center overflow-visible mb-6 pointer-events-none">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral" className="w-[100vw] max-w-none object-cover opacity-90 drop-shadow-sm" style={{ width: '100vw', maxWidth: '100vw', position: 'relative', left: '50%', transform: 'translateX(-50%)', marginTop: '-100px' }} />
            </div>
        </div>
    );
}
