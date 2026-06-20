import React from 'react';
import floralA4 from '../../../floralAdd/Floral_Mask/a4.png';

export default function CoupleIntro({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-visible py-12 md:py-20">

            
            {/* Fondo Floral opcional (ya implementado en WelcomeSection, pero mantenemos estructura limpia aquí) */}

            {/* Contenido Principal Jerarquizado (Lectura Vertical Fluida) */}
            <div className="w-full max-w-[90%] md:max-w-4xl mx-auto fade-in-section flex flex-col items-center justify-center text-center gap-12 md:gap-20">
                
                {/* 1. Frase Introductoria */}
                <p className="font-serif text-[var(--color-text-light)] italic text-xl md:text-2xl leading-relaxed px-4 max-w-2xl">
                    "Con nuestro amor, la bendición de Dios y la de nuestros padres"
                </p>

                {/* 3. Nombres Destacados (Horizontal en desktop) */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 w-full">
                    <h2 className="font-script text-[var(--color-primary-dark)] text-[6rem] md:text-[8rem] lg:text-[10rem] leading-none drop-shadow-sm text-center">
                        {config.couple.person1}
                    </h2>
                    <span className="font-serif text-[var(--color-primary-light)] text-5xl md:text-6xl italic">&</span>
                    <h2 className="font-script text-[var(--color-primary-dark)] text-[6rem] md:text-[8rem] lg:text-[10rem] leading-none drop-shadow-sm text-center">
                        {config.couple.person2}
                    </h2>
                </div>
                
                {/* 4. Primera Frase de Invitación */}
                <p className="font-serif text-[var(--color-text-light)] text-lg md:text-xl leading-relaxed max-w-2xl">
                    Hemos decidido unirnos para celebrar nuestro amor con el sagrado sacramento del matrimonio.
                </p>

                {/* 5. Segunda Frase de Invitación */}
                <p className="font-serif text-[var(--color-text-light)] text-lg md:text-xl leading-relaxed max-w-2xl">
                    Con gran alegría en nuestros corazones y la bendición de nuestras familias, te invitamos a ser testigo de nuestra unión.
                </p>
            </div>

        </div>
    );
}
