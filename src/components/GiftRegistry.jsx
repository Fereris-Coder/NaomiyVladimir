import React, { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';

/* ─── Shared leaf accent ─────────────────── */
const LeafAccent = ({ side = 'right', color = '#A2C4D3', opacity = 0.22 }) => (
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

const Divider = ({ color = 'var(--color-accent)' }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '3rem auto', opacity: 0.45 }}>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, marginBottom: 8 }} />
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${color}, transparent)` }} />
    </div>
);

export default function GiftRegistry({ config }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(config.bankDetails.accountNumber);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
    };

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
                    }}>Un detalle de amor</p>
                    <h2 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2.8rem, 9vw, 4.5rem)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1.05,
                        margin: '0 0 0.8rem',
                    }}>Mesa de Regalos</h2>
                    <div style={{ width: 48, height: 1, background: 'var(--color-accent)', margin: '0 auto', opacity: 0.4 }} />
                    <p style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(0.95rem, 3vw, 1.05rem)',
                        color: 'var(--color-text-light)',
                        fontStyle: 'italic',
                        marginTop: '1.2rem',
                        opacity: 0.8,
                        maxWidth: 460,
                        margin: '1.2rem auto 0',
                    }}>
                        Tu presencia es nuestro mayor regalo. Pero si deseas tener un detalle,
                        puedes ayudarnos a hacer realidad nuestra luna de miel.
                    </p>
                </div>

                {/* Bank transfer card */}
                <div className="fade-in-section" style={{ position: 'relative', marginBottom: '1.5rem' }}>
                    <LeafAccent side="right" color="#A2C4D3" opacity={0.2} />
                    <LeafAccent side="left" color="#A2C4D3" opacity={0.16} />
                    <div style={{
                        background: 'rgba(255,255,255,0.65)',
                        backdropFilter: 'blur(14px)',
                        border: '1px solid var(--color-secondary)',
                        borderRadius: '2rem',
                        padding: 'clamp(1.8rem,5vw,2.8rem)',
                        boxShadow: '0 6px 30px rgba(162,196,211,0.15)',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'radial-gradient(ellipse at 50% 0%, rgba(162,196,211,0.15) 0%, transparent 65%)',
                            pointerEvents: 'none',
                        }} />

                        <div style={{
                            width: 54, height: 54,
                            borderRadius: '50%',
                            background: 'rgba(162,196,211,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 1.2rem',
                            fontSize: '1.6rem',
                        }}>🏦</div>

                        <h3 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.3rem,4vw,1.7rem)',
                            color: 'var(--color-text)',
                            marginBottom: '0.3rem',
                        }}>Transferencia Directa</h3>
                        <div style={{
                            background: 'var(--color-background)',
                            border: '1.5px dashed var(--color-accent)',
                            borderRadius: '1rem',
                            padding: '1rem 1.2rem',
                            marginBottom: '1.4rem',
                            textAlign: 'left',
                        }}>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)', marginBottom: '0.3rem' }}>
                                {config.bankDetails.bankName}
                            </p>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '0.6rem' }}>
                                Tipo: {config.bankDetails.accountType}
                            </p>
                            
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text-light)', marginBottom: '0.3rem', opacity: 0.7 }}>
                                NÚMERO DE CUENTA
                            </p>
                            <p style={{ fontFamily: 'monospace', fontSize: 'clamp(1rem,3vw,1.2rem)', letterSpacing: '0.08em', color: 'var(--color-text)', wordBreak: 'break-all', marginBottom: '0.8rem' }}>
                                {config.bankDetails.accountNumber}
                            </p>

                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '0.2rem' }}>
                                Nombre: {config.bankDetails.accountName}
                            </p>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '0.2rem' }}>
                                CI: {config.bankDetails.idNumber}
                            </p>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '0.2rem' }}>
                                Correo: {config.bankDetails.email}
                            </p>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                                Celular: {config.bankDetails.phone}
                            </p>
                        </div>

                        <button onClick={handleCopy} className="btn-primary" style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                        }}>
                            {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
                            {copied ? '¡Copiado!' : 'Copiar Cuenta'}
                        </button>
                    </div>
                </div>

                <Divider />

                {/* Symbolic gifts */}
                <div className="fade-in-section" style={{ position: 'relative' }}>
                    <LeafAccent side="left" color="#C2B28F" opacity={0.2} />
                    <div style={{
                        background: 'rgba(255,255,255,0.6)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid var(--color-secondary)',
                        borderRadius: '2rem',
                        padding: 'clamp(1.8rem,5vw,2.8rem)',
                        boxShadow: '0 6px 30px rgba(194,178,143,0.12)',
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'radial-gradient(ellipse at 50% 0%, rgba(194,178,143,0.12) 0%, transparent 65%)',
                            pointerEvents: 'none',
                        }} />

                        <h3 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem,6vw,2.8rem)',
                            color: 'var(--color-primary-dark)',
                            textAlign: 'center',
                            marginBottom: '1.8rem',
                        }}>Regalos Simbólicos</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {config.symbolicGifts.map((gift) => (
                                <div key={gift.id} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '0.9rem 1rem',
                                    borderRadius: '1rem',
                                    border: '1px solid transparent',
                                    transition: 'background 0.25s ease, border-color 0.25s ease',
                                    cursor: 'default',
                                }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = 'rgba(234,230,219,0.5)';
                                        e.currentTarget.style.borderColor = 'var(--color-secondary)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.borderColor = 'transparent';
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                                        <span style={{ fontSize: '1.4rem' }}>{gift.icon}</span>
                                        <span style={{
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: 'clamp(0.85rem,2.5vw,0.95rem)',
                                            color: 'var(--color-text)',
                                            fontWeight: 500,
                                        }}>{gift.name}</span>
                                    </div>
                                    <span style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '1.1rem',
                                        color: 'var(--color-primary-dark)',
                                        fontWeight: 600,
                                    }}>{gift.price}</span>
                                </div>
                            ))}
                        </div>

                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.85rem',
                            fontStyle: 'italic',
                            color: 'var(--color-text-light)',
                            textAlign: 'center',
                            marginTop: '1.5rem',
                            opacity: 0.65,
                        }}>* Elige el monto que prefieras y transfiérelo. ¡Gracias!</p>
                    </div>
                </div>

                <Divider />
            </div>
        </section>
    );
}
