import React from 'react';
import heroImg from '../../../fotos/novios fet 2.png';
import monogramImg from '../../../styleGuide/N&V_Monograma.png';
import FloralPhotoFrame from '../FloralPhotoFrame';

export default function WelcomeSection({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center pt-8 pb-12 overflow-hidden">


            {/* Monogram */}
            <div className="text-center fade-in-section mt-[60rem] md:mt-[68rem] mb-10 relative z-10">
                <img src={monogramImg} alt="Monograma N&V" className="w-56 md:w-64 mx-auto drop-shadow-sm mb-4" />
            </div>

            {/* Versículo & Quote */}
            <div className="text-center fade-in-section w-full max-w-[90%] md:max-w-md mx-auto relative z-10 mb-2 mt-10 flex flex-col items-center">
                <p className="text-[var(--color-primary-dark)] font-serif text-2xl md:text-3xl leading-relaxed mb-6 italic opacity-95 px-4 font-medium">
                    "{config.welcomeMessage}"
                </p>
                <p className="text-[var(--color-primary-dark)] font-serif text-base md:text-lg leading-relaxed mb-4 italic opacity-80 px-6">
                    "El que halla esposa halla el bien, y alcanza la benevolencia de Jehová."
                </p>
                <div className="text-[var(--color-primary-dark)] mb-6 font-sans text-xs uppercase tracking-[0.3em] opacity-75 font-bold">
                    Proverbios 18:22
                </div>
            </div>

            {/* Spacer before photo */}
            <div className="h-0"></div>

            {/* ── Foto con marco floral reutilizable ── */}
            <div className="w-full relative z-10 fade-in-section -mt-[20%]">

                <div className="relative w-full">
                    <FloralPhotoFrame
                        src={heroImg}
                        alt="Novios"
                        aspectRatio="h-auto"
                        objectPosition="object-center"
                    />

                    {/* Arreglo Floral Horizontal inferior *cubriendo* la foto desde adentro */}
                    <img
                        src="/assets/illustrations/floral_photo_bottom.png"
                        alt="Arreglo Floral"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[15%] z-30 drop-shadow-md pointer-events-none"
                        style={{ width: '100vw', maxWidth: 'none' }}
                    />
                </div>

                {/* Texto tipo light serif miniatura forzado con CSS nativo */}
                <div className="w-full relative z-40 flex justify-center -mt-8 md:-mt-12 mb-40 md:mb-48 px-4">
                    <h1
                        className="text-[var(--color-primary-dark)] uppercase font-serif drop-shadow-sm whitespace-nowrap text-center"
                        style={{
                            fontWeight: 300,
                            letterSpacing: '0.4em',
                            fontSize: 'clamp(22px, 5vw, 30px)',
                            lineHeight: '1.2'
                        }}
                    >
                        Nos Casamos
                    </h1>
                </div>
            </div>
        </div>
    );
}
