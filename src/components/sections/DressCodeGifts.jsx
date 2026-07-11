import React from 'react';

/* ── Estilos Tipográficos Shared ── */
const infoText = {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.85rem',
    letterSpacing: '0.2em',
    color: 'var(--color-primary-dark)',
    textTransform: 'uppercase',
    fontWeight: 600,
    lineHeight: 1.5,
    textAlign: 'center',
};

const sectionHeading = {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.5rem',
    letterSpacing: '0.35em',
    color: 'var(--color-primary-dark)',
    fontWeight: 700,
    textTransform: 'uppercase',
    marginBottom: '1rem',
    textAlign: 'center',
};

export default function DressCodeGifts({ config }) {
    return (
        <div className="relative z-10 w-full flex flex-col items-center overflow-visible pb-0" style={{ marginTop: 'clamp(10rem, 25vw, 350px)' }}>
            
            {/* ── ARREGLO FLORAL: INICIO SUPERIOR IZQUIERDO (Solo Desktop) ── */}
            <img 
                src="/assets/illustrations/floral_top_left.png" 
                alt="Decoración Esquina Superior" 
                className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                style={{ top: '-75px', left: 'calc(max(0px, 50vw - 720px))', transform: 'scale(1) rotate(0deg)' }}
            />
            
            <div className="w-full max-w-[90%] md:max-w-5xl mx-auto self-center relative z-10 flex flex-col items-center">
                
                {/* ── GRID 2 COLUMNAS: VESTIMENTA Y REGALOS ── */}
                {/* Agregamos relative para poner la línea vertical en desktop */}
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 lg:gap-24 w-full mb-10">
                    
                    {/* Línea divisoria vertical central (Solo Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[var(--color-primary-dark)]/40 transform -translate-x-1/2"></div>
                    
                    {/* ── 1. CÓDIGO DE VESTIMENTA ── */}
                    <div className="fade-in-section w-full flex flex-col items-center justify-start text-center md:pr-12 lg:pr-20">
                        <h2 style={sectionHeading}>CÓDIGO DE VESTIMENTA</h2>
                        
                        {/* Icono Circular Geométrico */}
                        <div className="my-4 relative flex justify-center items-center w-20 h-20 md:w-24 md:h-24 rounded-full border border-[var(--color-primary)] bg-[var(--color-secondary)]/30 backdrop-blur-sm shadow-sm">
                            <img
                                src="/assets/illustrations/icon_dresscode.png"
                                alt="Dress Code"
                                className="w-10 h-10 md:w-12 md:h-12 object-contain opacity-80"
                            />
                        </div>
                        
                        <p className="text-center w-full" style={{ ...infoText, marginBottom: '1.5rem', padding: '0 5px', textTransform: 'none', textAlign: 'center' }}>
                            Sugerimos vestidos tonos pasteles, nos reservamos el tono blanco y baby blue.
                        </p>
                        <p className="text-center w-full" style={{ ...infoText, marginBottom: '2rem', textTransform: 'none', textAlign: 'center' }}>
                            <strong>Caballeros:</strong> traje formal.
                        </p>

                        {/* Imagen de sugerencia de colores */}
                        <div className="w-full max-w-[280px] mx-auto overflow-hidden rounded-md shadow-sm border border-[var(--color-primary)]/10 mt-auto">
                            <img 
                                src="/assets/illustrations/weedingColoPalete.jpeg" 
                                alt="Guía de colores de vestimenta" 
                                className="w-full h-auto object-cover" 
                            />
                        </div>
                    </div>

                    {/* ── 2. SUGERENCIA DE REGALOS ── */}
                    <div className="fade-in-section w-full flex flex-col items-center justify-start text-center md:pl-12 lg:pl-20">
                        <h2 style={sectionHeading}>SUGERENCIA DE REGALOS</h2>
                        <div className="h-4"></div> {/* Spacer */}

                        {/* Frase de agradecimiento */}
                        <p className="text-center" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.95rem',
                            fontStyle: 'italic',
                            fontWeight: 400,
                            color: 'var(--color-primary-dark)',
                            lineHeight: 1.7,
                            textAlign: 'center',
                            marginBottom: '1.2rem',
                            opacity: 0.85,
                            maxWidth: '100%',
                            padding: '0 10px'
                        }}>
                            Agradecemos profundamente su compañía en esta nueva etapa. Su generosidad será el impulso que nos permitirá aterrizar en nuestro próximo destino. ¡Gracias por ser parte de nuestra primera aventura como esposos!
                        </p>

                        {/* Datos bancarios */}
                        <div className="bg-[var(--color-secondary)]/20 border border-[var(--color-primary)]/20 p-5 rounded-lg w-full max-w-[300px] text-center mt-auto flex flex-col gap-1">
                            <p style={{ ...infoText, fontSize: '0.85rem', fontWeight: 600 }}>{config.bankDetails.bankName}</p>
                            <p style={{ ...infoText, fontSize: '0.7rem' }}>Tipo: {config.bankDetails.accountType}</p>
                            <p style={{ ...infoText, color: 'var(--color-text)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.1em' }}>
                                {config.bankDetails.accountNumber}
                            </p>
                            <p style={{ ...infoText, fontSize: '0.65rem', marginTop: '0.2rem' }}>{config.bankDetails.accountName}</p>
                            <p style={{ ...infoText, fontSize: '0.65rem' }}>CI: {config.bankDetails.idNumber}</p>
                        </div>

                        {/* Avión decorativo */}
                        <img
                            src="/assets/illustrations/travel_illustration.png"
                            alt="Viaje de Novios"
                            className="object-contain opacity-80 mt-6"
                            style={{
                                width: '50%',
                                maxWidth: '140px',
                                minWidth: '100px',
                                height: 'auto',
                            }}
                        />
                    </div>
                </div>
            </div> {/* <-- Cierra el contenedor max-w-5xl --> */}

            {/* ── MENSAJE EXCLUSIVO PARA ADULTOS (Independiente) ── */}
            <div className="w-full flex justify-center fade-in-section px-4" style={{ marginTop: 'clamp(50px, 8vw, 80px)', marginBottom: 'clamp(50px, 8vw, 80px)' }}>
                <p className="text-center w-full max-w-xl mx-auto" style={{ ...infoText, fontSize: '0.78rem', color: 'var(--color-text-light)', lineHeight: '1.8', fontWeight: 'bold' }}>
                    Debido a la naturaleza de nuestro evento y las restricciones del lugar, hemos decidido celebrar una velada exclusiva para adultos, sin niños. Gracias por su comprensión.
                </p>
            </div>

            <div className="relative w-full flex flex-col items-center justify-center">
                
                {/* ── ARREGLO FLORAL: DERECHO (Solo Desktop) ── */}
                <img 
                    src="/assets/illustrations/floral_bottom_right.png" 
                    alt="Decoración Esquina Derecha" 
                    className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                    style={{ bottom: '-150px', right: 'calc(max(0px, 50vw - 720px))' }}
                />

                <div className="fade-in-section w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center pb-8 md:pb-12 px-4">
                    
                    <h2 style={sectionHeading}>CONFIRMAR ASISTENCIA</h2>
                    
                    <p className="text-center w-full mt-4" style={{ ...infoText, marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--color-text-light)' }}>¡Nos dará mucho gusto que nos acompañes!</p>
                    <p className="text-center w-full" style={{ ...infoText, marginBottom: '2rem', fontSize: '0.9rem' }}>Por favor valida tu asistencia confirmando por WhatsApp.</p>
                    
                    <div className="mt-2 w-full flex justify-center">
                        <a
                            href={config.links.whatsapp || "https://wa.link/dcb2hm"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 text-[var(--color-primary-dark)] text-[0.7rem] md:text-[0.8rem] font-sans font-semibold tracking-[0.2em] uppercase hover:opacity-70 transition-opacity"
                        >
                            <svg className="w-5 h-5 opacity-80" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.05.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            CONFIRMAR POR WHATSAPP
                        </a>
                    </div>
                </div>
            </div>

            {/* ════════════════════════════════════════
                SECCIÓN DE CIERRE (Solo Fotografía Despedida)
            ════════════════════════════════════════ */}

            {/* Contenedor Fotografía Despedida */}
            <div className="relative w-full flex flex-col items-center justify-center overflow-hidden pb-0">
                {/* ── ARREGLO FLORAL FINAL ── */}
                <div className="absolute -bottom-6 -right-6 z-20 pointer-events-none">
                    <img 
                        src="/assets/illustrations/floral_top_left.png" 
                        alt="Pie de página floral" 
                        className="w-64 md:w-[25vw] md:max-w-[350px] opacity-90 drop-shadow-sm rotate-180" 
                    />
                </div>

                {/* ── ARREGLO FLORAL: IZQUIERDO (Solo Desktop) ── */}
                <img 
                    src="/assets/illustrations/floral_top_left.png" 
                    alt="Decoración Esquina Izquierda" 
                    className="hidden md:block absolute w-[40vw] md:w-[25vw] max-w-[350px] opacity-60 pointer-events-none drop-shadow-sm -z-10" 
                    style={{ top: '-100px', left: 'calc(max(0px, 50vw - 720px))' }}
                />

                <img
                    src="/assets/illustrations/foto3.png"
                    alt="Despedida Naomi y Vladimir"
                    className="relative z-10 w-full h-auto object-cover opacity-100 block max-w-lg mx-auto"
                />

                {/* ── TEXTO FINAL (Solo Desktop) ── */}
                <div className="hidden md:block w-full text-center mt-12 mb-24 relative z-10">
                    <h3 
                        className="font-serif text-[var(--color-primary-dark)] drop-shadow-sm italic"
                        style={{
                            fontSize: 'clamp(40px, 5vw, 56px)',
                            letterSpacing: '0.1em',
                            fontWeight: 400
                        }}
                    >
                        Te Esperamos
                    </h3>
                </div>
            </div>
            
        </div>
    );
}
