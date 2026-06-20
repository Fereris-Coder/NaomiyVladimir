import React, { useEffect } from 'react';
import MainInvitation from './components/MainInvitation';

function App() {
    useEffect(() => {
        // ── Observer para animaciones fade-in ─────────────────────
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );

        const hiddenElements = document.querySelectorAll('.reveal-card, .reveal-text, .reveal-photo, .fade-in-section');
        hiddenElements.forEach((el) => observer.observe(el));


    }, []);

    return (
        <div id="app-wrapper" className="relative w-full overflow-hidden bg-[#fcfdff]">

            {/* ── Fondo acuarela ESTÁTICO (Escala reducida para que se aprecie completo) ── */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply" style={{
                backgroundImage: "url('/assets/watercolor_bg.png')",
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }} />



            {/* ── Arreglo floral esquina superior izquierda ── */}
            <div className="absolute -top-6 -left-6 pointer-events-none z-[1]">
                <img src="/assets/illustrations/floral_top_left.png" alt="floral decoración" className="w-56 md:w-[330px] lg:w-[390px] opacity-90 drop-shadow-sm" />
            </div>



            {/* Contenido principal por encima de toda la decoración */}

            <div className="relative z-10">
                <MainInvitation />
            </div>
        </div>
    );
}

export default App;

