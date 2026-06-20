import React from 'react';

export default function AgendaTimeline({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-visible pb-24 md:pb-32" style={{ marginTop: 'clamp(160px, 20vw, 200px)' }}>


            <div className="w-full max-w-[90%] md:max-w-5xl mx-auto fade-in-section relative z-10 flex flex-col">
                <div className="text-center mb-20 w-full flex flex-col items-center">
                    <h2 className="font-serif uppercase text-[var(--color-primary-dark)] mb-12 border-b border-[var(--color-primary)]/40 px-6 pb-3 inline-block font-semibold relative" style={{ fontSize: '1.4rem', letterSpacing: '0.35em', top: '-5px' }}>
                        ITINERARIO
                    </h2>

                    <div className="flex flex-col md:grid md:grid-cols-3 gap-14 md:gap-y-16 md:gap-x-8 relative w-full mb-10 mx-auto">
                        {/* Continuous vertical line centered (only on mobile) */}
                        <div className="md:hidden absolute left-1/2 -translate-x-1/2 top-[10px] bottom-[10px] w-px bg-[var(--color-primary-dark)]/30 -z-10"></div>

                        {config.agenda.map((item, index) => (
                            <div key={index} className="flex flex-col items-center gap-4 relative">
                                
                                {/* Líneas de flujo horizontales (Desktop) */}
                                {/* Línea izquierda (Oculta en el primer elemento de cada fila) */}
                                <div className={`hidden md:block absolute top-[24px] right-1/2 h-px bg-[var(--color-primary-dark)]/30 -z-10 ${index % 3 === 0 ? 'w-0' : 'w-full'}`}></div>
                                {/* Línea derecha (Oculta en el último elemento de cada fila o final absoluto) */}
                                <div className={`hidden md:block absolute top-[24px] left-1/2 h-px bg-[var(--color-primary-dark)]/30 -z-10 ${(index + 1) % 3 === 0 || index === config.agenda.length - 1 ? 'w-0' : 'w-full'}`}></div>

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

            {/* ── SEPARADOR HORIZONTAL (Solo Móvil) ── */}
            <div className="relative w-full h-[150px] md:hidden z-20 pointer-events-none mt-20 mb-12">
                <img src="/assets/illustrations/floral_photo_bottom.png" alt="Separador Floral" className="absolute top-[calc(50%+30px)] left-1/2 -translate-y-1/2 -translate-x-1/2 w-[120vw] max-w-none opacity-90 drop-shadow-sm" />
            </div>

            {/* Espaciador de garantía absoluta para escritorio */}
            <div className="hidden md:block w-full" style={{ minHeight: '100px' }}></div>
        </div>
    );
}
