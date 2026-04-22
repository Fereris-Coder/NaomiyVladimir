import React from 'react';
import floralA4 from '../../../floralAdd/Floral_Mask/a4.png';
import { CountdownSection } from '../Multimedia';

export default function CoupleIntro({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-hidden pb-12">
            {/* Names & Date */}
            <div className="text-center fade-in-section w-full max-w-[90%] md:max-w-md mx-auto mb-24 relative z-10 flex flex-col items-center px-4">
                <p className="font-serif text-[var(--color-text-light)] text-xl md:text-2xl italic opacity-90 mt-28 md:mt-32 leading-relaxed px-4">
                    Con nuestro amor, la bendición de Dios y la de nuestros padres.
                </p>

                {/* Physical spacer that forces separation without relying on margins that could collapse */}
                <div className="h-10 md:h-16 w-full flex-shrink-0"></div>

                <h1 className="flex flex-col items-center justify-center font-script text-[5.5rem] md:text-[6.5rem] text-[var(--color-primary-dark)] leading-[0.85] mb-20 drop-shadow-sm font-normal">
                    Naomi
                    <div className="my-8">
                        <span className="text-5xl text-[var(--color-primary)] font-serif italic drop-shadow-sm opacity-90">&amp;</span>
                    </div>
                    Vladimir
                </h1>

                <p className="font-serif text-[var(--color-text-light)] text-lg md:text-xl mb-6 md:mb-8 leading-relaxed mt-4">
                    Toman la decisión de unirse para celebrar su amor con el sagrado sacramento del matrimonio.
                </p>

                {/* Spacer before date */}
                <div className="h-6 md:h-10 w-full flex-shrink-0"></div>

                {/* Date Layout */}
                <div className="flex items-center justify-center gap-6 mb-24 text-[var(--color-primary-dark)]">
                    <div className="text-center w-20">
                        <div className="font-serif text-lg md:text-xl font-bold uppercase tracking-widest">Agosto</div>
                    </div>
                    <div className="text-6xl sm:text-7xl font-serif leading-none border-x px-6 border-[var(--color-primary)] font-medium">
                        22
                    </div>
                    <div className="text-center w-20">
                        <div className="font-serif text-xl md:text-2xl font-bold tracking-widest">2026</div>
                    </div>
                </div>

                <CountdownSection config={config} />
            </div>


        </div>
    );
}
