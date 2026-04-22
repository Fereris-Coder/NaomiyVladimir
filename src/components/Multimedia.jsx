import React, { useState, useEffect } from 'react';

/* ─── Countdown ────────────────────────────────── */
const LABELS = { days: 'Días', hours: 'Horas', minutes: 'Minutos', seconds: 'Segundos' };

const Countdown = ({ targetDate }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const target = new Date(targetDate).getTime();
        const tick = () => {
            const distance = target - Date.now();
            if (distance < 0) return;
            setTimeLeft({
                days: Math.floor(distance / 86400000),
                hours: Math.floor((distance % 86400000) / 3600000),
                minutes: Math.floor((distance % 3600000) / 60000),
                seconds: Math.floor((distance % 60000) / 1000),
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [targetDate]);

    return (
        <div style={{
            display: 'flex',
            flexWrap: 'nowrap',
            justifyContent: 'center',
            gap: 'clamp(0.3rem, 2vw, 0.75rem)',
            margin: '0.5rem 0 2rem 0',
            width: '100%',
        }}>
            {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.7)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid var(--color-secondary)',
                    borderRadius: '1rem',
                    padding: '0.4rem 0.2rem',
                    flex: '1 1 0',
                    maxWidth: '5rem',
                    boxShadow: '0 4px 20px rgba(162,196,211,0.15)',
                }}>
                    <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.5rem,5vw,2.4rem)',
                        fontWeight: 300,
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1,
                    }}>
                        {String(value).padStart(2, '0')}
                    </span>
                    <span style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.55rem,2vw,0.65rem)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        color: 'var(--color-text-light)',
                        marginTop: '0.5rem',
                        opacity: 0.75,
                    }}>
                        {LABELS[unit]}
                    </span>
                </div>
            ))}
        </div>
    );
};

/* ─── Nanobanana divider ───────────────────────── */
const Divider = ({ color = 'var(--color-accent)' }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '3.5rem auto', opacity: 0.5 }}>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, marginBottom: 8 }} />
        <div style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${color}, transparent)` }} />
    </div>
);


/* ─── Section heading ──────────────────────────── */
const SectionHead = ({ title, sub }) => (
    <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
        {sub && (
            <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6rem',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '0.6rem',
                opacity: 0.85,
            }}>{sub}</p>
        )}
        <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 9vw, 4.5rem)',
            color: 'var(--color-primary-dark)',
            lineHeight: 1.05,
            margin: 0,
        }}>{title}</h2>
        <div style={{
            width: 48,
            height: 1,
            background: 'var(--color-accent)',
            margin: '0.8rem auto 0',
            opacity: 0.45,
        }} />
    </div>
);

/* ─── Main components ───────────────────────────── */

export function CountdownSection({ config }) {
    return (
        <section className="fade-in-section" style={{ position: 'relative', textAlign: 'center', margin: '0 auto', maxWidth: 680, padding: '0 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
                <div style={{
                    display: 'flex', flexDirection: 'column',
                    justifyContent: 'center', alignItems: 'center',
                    padding: '1.5rem 1rem', zIndex: 4
                }}>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.5rem,4vw,2rem)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1,
                        margin: 0,
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em'
                    }}>Faltan…</h2>

                    <Countdown targetDate={`${config.couple.date}T${config.couple.time}:00`} />

                    <p style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(0.95rem,3vw,1.1rem)',
                        color: 'var(--color-text-light)',
                        fontStyle: 'italic',
                        opacity: 0.75,
                        margin: 0,
                    }}>para el gran día</p>
                </div>
            </div>
        </section>
    );
}

export function EventDetailsSection({ config }) {
    return (
        <section className="fade-in-section" style={{ position: 'relative', textAlign: 'center', margin: '3rem auto', maxWidth: 680, padding: '0 1.5rem' }}>
            <SectionHead title="Dónde y Cuándo" sub="El Gran Día" />
            
            <div style={{ margin: '2rem 0', color: 'var(--color-text)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 <p className="font-serif text-lg md:text-xl">
                    Te esperamos con los brazos abiertos a las <b className="text-[var(--color-primary-dark)] text-xl leading-none">{config.couple.time}</b> hrs.
                 </p>
                 <p className="font-sans text-sm text-[var(--color-text-light)] max-w-sm mx-auto">
                    Acompáñanos a crear recuerdos inolvidables comenzando en la Catedral y posteriormente en la Recepción.
                 </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mt-8 mb-6">
                <div style={{
                    flex: 1,
                    background: 'white',
                    borderRadius: '1.5rem',
                    padding: '2rem 1.5rem',
                    boxShadow: '0 6px 28px rgba(162,196,211,0.14)',
                    border: '1px solid var(--color-secondary)'
                }}>
                    <h3 className="font-heading text-4xl text-[var(--color-primary-dark)] mb-2">Ceremonia</h3>
                    <p className="font-sans text-sm text-[var(--color-text-light)] mb-4">Catedral Católica de Latacunga</p>
                    <a
                        href={config.links.catedralMap}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}
                    >
                        <span>📍</span> Ver en Google Maps
                    </a>
                </div>

                <div style={{
                    flex: 1,
                    background: 'white',
                    borderRadius: '1.5rem',
                    padding: '2rem 1.5rem',
                    boxShadow: '0 6px 28px rgba(162,196,211,0.14)',
                    border: '1px solid var(--color-secondary)'
                }}>
                    <h3 className="font-heading text-4xl text-[var(--color-primary-dark)] mb-2">Recepción</h3>
                    <p className="font-sans text-sm text-[var(--color-text-light)] mb-4">Quinta para Eventos El Molle</p>
                    <a
                        href={config.links.recepcionMap}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}
                    >
                        <span>🥂</span> Ver en Google Maps
                    </a>
                </div>
            </div>

            <Divider />
        </section>
    );
}

export function PlaylistSection({ config }) {
    return (
        <section className="fade-in-section" style={{ position: 'relative', textAlign: 'center', margin: '3rem auto', maxWidth: 680, padding: '0 1.5rem' }}>
            <SectionHead title="Nuestra Música" sub="Playlist de boda" />
            <p className="font-sans text-sm text-[var(--color-text-light)] max-w-sm mx-auto mb-6">
                Hemos preparado esta selección especial para ti. ¡Acompáñanos sintonizando y entra en el modo celebración!
            </p>
            <div style={{
                borderRadius: '1.5rem',
                overflow: 'hidden',
                border: '1px solid var(--color-secondary)',
                boxShadow: '0 6px 28px rgba(162,196,211,0.14)',
                background: 'white',
            }}>
                <iframe
                    src={config.links.spotifyPlaylist}
                    width="100%"
                    height="352"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    title="Playlist de boda"
                />
            </div>
            <Divider color="var(--color-primary)" />
        </section>
    );
}
