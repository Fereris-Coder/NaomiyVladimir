import React from 'react';
import { Send } from 'lucide-react';

const LeafAccent = ({ side = 'right', color = '#7A9EAC', opacity = 0.22 }) => (
    <div style={{
        position: 'absolute',
        [side]: '-1.5rem',
        top: '50%',
        transform: `translateY(-50%) ${side === 'left' ? 'scaleX(-1)' : ''}`,
        pointerEvents: 'none',
        opacity,
    }}>
        <svg width="70" height="140" viewBox="0 0 70 140" fill="none">
            <path d="M 35 135 C 33 105 18 78 9 48 C 4 30 12 10 35 6 C 58 10 66 30 61 48 C 52 78 37 105 35 135 Z"
                fill={color} opacity="0.55" />
            <path d="M 35 115 C 24 92 10 70 7 48" stroke={color} strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.35" />
            <ellipse cx="19" cy="62" rx="10" ry="5" fill={color} opacity="0.3" transform="rotate(-28 19 62)" />
            <ellipse cx="51" cy="57" rx="9" ry="4.5" fill={color} opacity="0.28" transform="rotate(22 51 57)" />
        </svg>
    </div>
);

export default function RSVP({ config }) {
    return (
        <section style={{
            width: '100%',
            background: 'var(--color-background)',
            padding: '5rem 0',
            position: 'relative',
            zIndex: 2,
            overflow: 'hidden',
        }}>
            <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 1.5rem' }}>

                {/* Section header */}
                <div className="fade-in-section" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <p style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.28em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                        marginBottom: '0.6rem',
                        opacity: 0.85,
                    }}>Confirmación de asistencia</p>
                    <h2 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2.8rem, 9vw, 4.5rem)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1,
                        margin: '0 0 0.8rem',
                    }}>R.S.V.P.</h2>
                    <div style={{ width: 48, height: 1, background: 'var(--color-accent)', margin: '0 auto', opacity: 0.4 }} />
                    <p style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(0.95rem,3vw,1.05rem)',
                        fontStyle: 'italic',
                        color: 'var(--color-text-light)',
                        marginTop: '1.2rem',
                        opacity: 0.8,
                    }}>
                        Por favor confírmanos tu asistencia para compartir juntos este gran día.
                    </p>
                </div>

                {/* RSVP card */}
                <div className="fade-in-section" style={{ position: 'relative' }}>
                    <LeafAccent side="right" color="#7A9EAC" opacity={0.2} />
                    <LeafAccent side="left" color="#7A9EAC" opacity={0.16} />

                    <div style={{
                        background: 'rgba(255,255,255,0.65)',
                        backdropFilter: 'blur(16px)',
                        border: '1px solid var(--color-secondary)',
                        borderRadius: '2rem',
                        padding: 'clamp(2.5rem,7vw,4rem) clamp(1.8rem,5vw,3rem)',
                        boxShadow: '0 8px 40px rgba(122,158,172,0.15)',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'radial-gradient(ellipse at 50% 0%, rgba(122,158,172,0.15) 0%, transparent 65%)',
                            pointerEvents: 'none',
                        }} />

                        <div style={{
                            width: 60, height: 60,
                            borderRadius: '50%',
                            background: 'rgba(122,158,172,0.18)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 1.5rem',
                            fontSize: '1.8rem',
                        }}>💌</div>

                        <h3 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem,6vw,3rem)',
                            color: 'var(--color-primary-dark)',
                            lineHeight: 1.05,
                            marginBottom: '0.8rem',
                        }}>¿Nos acompañas?</h3>

                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(0.95rem,3vw,1.05rem)',
                            color: 'var(--color-text-light)',
                            fontStyle: 'italic',
                            marginBottom: '2.2rem',
                            opacity: 0.8,
                            maxWidth: 360,
                            margin: '0 auto 2.2rem',
                        }}>
                            Solo te pediremos tu nombre. La privacidad de nuestros invitados es nuestra prioridad.
                        </p>

                        <a
                            href={config.links.rsvpForm}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.6rem',
                            }}
                        >
                            Confirmar Asistencia
                            <Send size={16} />
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '3rem auto', opacity: 0.4 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-primary)', marginBottom: 8 }} />
                    <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--color-primary), transparent)' }} />
                </div>

            </div>
        </section>
    );
}
