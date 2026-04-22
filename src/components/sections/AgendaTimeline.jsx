import React from 'react';

export default function AgendaTimeline({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-hidden pt-12 pb-24">

            <div className="w-full max-w-[90%] md:max-w-md mx-auto fade-in-section relative z-10 flex flex-col">
                <div className="text-center mb-20 w-full flex flex-col items-center">
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-12 border-b border-[var(--color-primary)]/40 px-6 pb-3 inline-block font-semibold" style={{ fontSize: '1.4rem', letterSpacing: '0.35em', marginTop: '25px' }}>
                        ITINERARIO
                    </h2>

                    <div className="flex flex-col gap-14 relative w-full mb-10 mx-auto">
                        {/* Continuous vertical line centered */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-[10px] bottom-[10px] w-px bg-[var(--color-primary-dark)]/30 -z-10"></div>

                        {config.agenda.map((item, index) => (
                            <div key={index} className="flex flex-col items-center gap-4 relative">
                                {/* Icon Marker Centered */}
                                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-white rounded-full p-2 border-2 border-[var(--color-primary-dark)]/10 z-10 overflow-hidden shadow-sm">
                                    {item.icon.endsWith('.png') ? (
                                        <img src={item.icon} alt={item.title} className="w-full h-full object-contain mix-blend-multiply scale-105" />
                                    ) : (
                                        <span>{item.icon}</span>
                                    )}
                                </div>

                                {/* Centered Text Content */}
                                <div className="pt-3 pb-2 text-center bg-white/70 px-6 rounded-xl backdrop-blur-sm flex flex-col items-center">
                                    <h3 className="font-serif text-[var(--color-primary-dark)] uppercase font-semibold m-0 leading-tight mb-1" style={{ fontSize: '0.9rem', letterSpacing: '0.2em' }}>{item.title}</h3>
                                    <p className="font-sans text-[10px] md:text-xs text-[var(--color-text-light)] font-bold tracking-widest mt-1 mb-1">{item.time} HRS.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Separador Full Width al final del Itinerario hacia Código de Vestimenta */}
            <div className="w-full relative z-20 flex justify-center overflow-visible pointer-events-none mt-4 mb-0">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral Final" className="w-[100vw] max-w-none object-cover opacity-90 drop-shadow-sm" style={{ width: '100vw', maxWidth: '100vw', position: 'relative', left: '50%', transform: 'translateX(-50%)', marginTop: '-100px' }} />
            </div>


        </div>
    );
}
