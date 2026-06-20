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
            </div>

            {/* Spacer before photo */}
            <div className="h-0"></div>

            {/* ── Foto con marco floral reutilizable ── */}
            <div className="w-full relative z-10 fade-in-section -mt-[20%] flex flex-col items-center">

                <div className="relative w-full">
                    <FloralPhotoFrame
                        src={heroImg}
                        alt="Novios"
                        aspectRatio="h-auto"
                        objectPosition="object-center"
                    />
                </div>
                
                {/* Arreglo Floral Horizontal inferior (Espaciador fijo, imagen anclada al fondo para ignorar el padding transparente superior) */}
                <div className="relative w-full h-[120px] md:hidden z-30 pointer-events-none -mt-16">
                    <img src="/assets/illustrations/floral_photo_bottom.png" alt="Floral" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] max-w-none drop-shadow-md" />
                </div>

                {/* Texto principal NOS CASAMOS */}
                <div className="w-full relative z-40 flex justify-center mt-4 mb-24 md:mb-32 px-4">
                    <h1
                        className="text-[var(--color-primary-dark)] uppercase font-serif drop-shadow-sm whitespace-nowrap text-center"
                        style={{
                            fontWeight: 300,
                            letterSpacing: '0.35em',
                            fontSize: 'clamp(32px, 7vw, 48px)',
                            lineHeight: '1.2'
                        }}
                    >
                        Nos Casamos
                    </h1>
                </div>
                
                {/* ── ARREGLO FLORAL: DERECHO (Solo Desktop) ── */}
                <img 
                    src="/assets/illustrations/floral_bottom_right.png" 
                    alt="Decoración Esquina Derecha" 
                    className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                    style={{ bottom: '-150px', right: 'calc(max(0px, 50vw - 720px))' }}
                />
            </div>
        </div>
    );
}
