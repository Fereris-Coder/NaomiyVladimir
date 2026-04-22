import React from 'react';
import footerImg from '../../../fotos/Foto 3.png';

/* ── Estilos Tipográficos Shared ── */
const infoText = {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.7rem',
    letterSpacing: '0.2em',
    color: 'var(--color-primary-dark)',
    textTransform: 'uppercase',
    fontWeight: 600,
    lineHeight: 1.9,
    textAlign: 'center',
};

const sectionHeading = {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.2rem',
    letterSpacing: '0.35em',
    color: 'var(--color-primary-dark)',
    fontWeight: 700,
    textTransform: 'uppercase',
    marginBottom: '0.6rem',
    textAlign: 'center',
};

export default function DressCodeGifts({ config }) {
    return (
        <div className="relative z-10 w-full overflow-visible pb-0 mt-0">

            {/* ════════════════════════════════════════
                BLOQUES MONO-COLUMNA (Centrados)
            ════════════════════════════════════════ */}
            <div className="flex flex-col items-center gap-10 px-6">
                
                {/* ── 1. CÓDIGO DE VESTIMENTA ── */}
                <div className="fade-in-section w-full max-w-[320px] flex flex-col items-center">
                    <h2 style={sectionHeading}>CÓDIGO DE VESTIMENTA</h2>
                    
                    {/* Icono Circular Geométrico */}
                    <div className="my-4 relative flex justify-center items-center w-24 h-24 rounded-full border border-[var(--color-primary)] bg-[var(--color-secondary)]/30 backdrop-blur-sm shadow-sm">
                        <img
                            src="/assets/illustrations/icon_dresscode.png"
                            alt="Dress Code"
                            className="w-12 h-12 object-contain opacity-80"
                        />
                    </div>
                    
                    <p style={{ ...infoText, marginBottom: '0.25rem' }}>Formal &middot; Tonos claros (sin blanco)</p>
                    <p style={infoText}>Caballeros: Traje formal</p>
                </div>

                {/* ── 2. SUGERENCIA DE REGALOS ── */}
                <div className="fade-in-section w-full max-w-[320px] flex flex-col items-center">
                    <h2 style={sectionHeading}>SUGERENCIA DE REGALOS</h2>
                    <br/>
                    <p style={{ ...infoText, marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.6rem', color: 'var(--color-text-light)' }}>Transferencia ó depósito</p>
                    <p style={{ ...infoText, marginBottom: '1.0rem', opacity: 0.8, fontSize: '0.65rem' }}>La mejor opción de regalo…</p>
                    
                    <div className="bg-[var(--color-secondary)]/20 border border-[var(--color-primary)]/20 p-5 rounded-lg w-full text-center">
                        <p style={{ ...infoText, marginBottom: '0.2rem', fontSize: '0.65rem' }}>{config.bankDetails.accountName}</p>
                        <p style={{ ...infoText, color: 'var(--color-text)', fontWeight: 700, marginBottom: '0.2rem', fontSize: '0.75rem', letterSpacing: '0.25em' }}>
                            {config.bankDetails.iban}
                        </p>
                        <p style={{ ...infoText, fontSize: '0.65rem', opacity: 0.7 }}>BANCO {config.bankDetails.bankName}</p>
                    </div>
                </div>

                {/* ── 3. RSVP (FORMULARIO DRIVE) ── */}
                <div className="fade-in-section w-full max-w-[320px] flex flex-col items-center text-center">
                    <h2 style={sectionHeading}>CONFIRMAR ASISTENCIA</h2>
                    <br/>
                    <p style={{ ...infoText, marginBottom: '0.3rem', fontSize: '0.6rem', color: 'var(--color-text-light)' }}>¡Nos dará mucho gusto que nos acompañes!</p>
                    <p style={{ ...infoText, marginBottom: '1.0rem', fontSize: '0.6rem' }}>Por favor valida tu asistencia en nuestro formulario.</p>
                    <a
                        href={config.links.rsvpForm}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ovalo"
                    >
                        LLENAR FORMULARIO
                    </a>
                </div>

            </div>

            {/* ════════════════════════════════════════
                SECCIÓN DE CIERRE (Contacto, Redes y Despedida)
            ════════════════════════════════════════ */}
            
            {/* Espaciador reducido al mínimo */}
            <div className="h-6"></div>

            {/* Arreglo Floral Superior que crea el marco/corte de la foto final */}
            <div 
                className="w-full relative z-20 flex justify-center overflow-visible pointer-events-none dusty-blue-filter" 
                style={{ 
                    marginBottom: 'clamp(-400px, -40vw, -180px)', // Estandarizado con la portada
                }}
            >
                <img
                    src="/assets/illustrations/floral_photo_bottom.png"
                    alt=""
                    className="w-[100vw] max-w-none object-cover opacity-95 pointer-events-none relative left-1/2"
                    style={{
                        transform: 'translateX(-50%) rotate(180deg) translateY(-15%)', // Rotado para morder hacia abajo la foto de Despedida
                    }}
                />
            </div>

            {/* Contenedor Fotografía Despedida */}
            <div className="relative w-full h-[60vh] min-h-[450px] flex items-center justify-center overflow-hidden pt-24">
                <img
                    src={footerImg}
                    alt="Despedida Naomi y Vladimir"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
                />
                <div className="absolute inset-0 bg-[var(--color-primary-dark)] opacity-20 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center gap-6 text-white pt-20 px-6 drop-shadow-md pb-8">
                    <h1 className="font-script font-normal m-0" style={{ fontSize: 'clamp(4.5rem, 12vw, 6rem)', lineHeight: 0.9 }}>
                        Te esperamos
                    </h1>
                    
                    {/* Botón WhatsApp */}
                    <a href={config.links.whatsapp} className="btn-ovalo flex items-center gap-2 mt-4 opacity-90 hover:opacity-100" style={{ padding: '8px 24px' }}>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Contacto
                    </a>
                    
                    {/* Hashtag */}
                    {config.social && config.social.hashtag && (
                        <p className="font-sans tracking-widest uppercase font-bold text-[0.8rem] mt-2 opacity-80 hover:opacity-100 transition-opacity">
                            {config.social.hashtag}
                        </p>
                    )}
                </div>
            </div>
            
        </div>
    );
}
