import React from 'react';

// Imagenes directas desde fotos
import img1 from '../../fotos/nuestra historia.jpeg';
import img2 from '../../fotos/nuestro camino.jpeg';
import img3 from '../../fotos/nuestor amor.jpeg';
import img4 from '../../fotos/si acepto.jpeg';
import img5 from '../../fotos/Foto de cierre.jpeg';

const PHOTO_DATA = [
    {
        id: 1,
        title: 'Nuestra Historia',
        subtitle: 'Donde todo comenzó',
        cssMask: 'mask-gradient',
        accentColor: '#A2C4D3',
        src: img1,
        focus: 'center 70%'
    },
    {
        id: 2,
        title: 'Nuestro Camino',
        subtitle: 'Raíces que nos unen',
        cssMask: 'mask-gradient',
        accentColor: '#C2B28F',
        src: img2
    },
    {
        id: 3,
        title: 'Nuestro Amor',
        subtitle: 'Escrito en el corazón',
        cssMask: 'mask-gradient',
        accentColor: '#8A9E87',
        src: img3,
        focus: 'center 70%'
    },
    {
        id: 4,
        title: 'El Sí Acepto',
        subtitle: 'Juntos para siempre',
        cssMask: 'mask-gradient',
        accentColor: '#7A9EAC',
        src: img4,
        focus: 'center 70%'
    },
    {
        id: 5,
        title: 'Para Siempre',
        subtitle: 'Un amor que crece',
        cssMask: 'mask-gradient',
        accentColor: '#D5E8EF',
        src: img5
    }
];

function PhotoBlock({ photo, index }) {
    return (
        <div
            className="couple-photo-card fade-in-section"
            style={{
                width: '100%',
                marginBottom: '4rem',
                position: 'relative'
            }}
        >
            {/* Centered text label above photo, outside of the image mask */}
            <div
                style={{
                    textAlign: 'center',
                    padding: '0 1.5rem',
                    marginBottom: '1.8rem',
                }}
            >
                <p
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.6rem',
                        letterSpacing: '0.28em',
                        textTransform: 'uppercase',
                        color: photo.accentColor,
                        marginBottom: '0.6rem',
                        opacity: 0.85,
                    }}
                >
                    {String(index + 1).padStart(2, '0')} ·
                </p>
                <h3
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2.4rem, 8vw, 4rem)',
                        lineHeight: 1.05,
                        color: 'var(--color-primary-dark)',
                        margin: 0,
                    }}
                >
                    {photo.title}
                </h3>
                <p
                    style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(0.95rem, 3vw, 1.1rem)',
                        fontStyle: 'italic',
                        color: 'var(--color-text-light)',
                        marginTop: '0.4rem',
                        opacity: 0.8,
                    }}
                >
                    {photo.subtitle}
                </p>
            </div>

            {/* CSS Masked container guaranteeing human anatomy via object-fit */}
            <div style={{ width: '100%', height: 'clamp(400px, 65vh, 750px)', display: 'flex', justifyContent: 'center' }}>
                <div className={photo.cssMask} style={{ width: '100%', maxWidth: '900px', height: '100%', position: 'relative', backgroundColor: 'var(--color-background)' }}>
                    <img 
                        src={photo.src} 
                        alt={photo.title} 
                        className="gallery-photo-img" 
                        style={photo.focus ? { objectPosition: photo.focus } : {}}
                    />
                </div>
            </div>

            {/* Floral divider between cards */}
            {index < PHOTO_DATA.length - 1 && (
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        marginTop: '3.5rem',
                        opacity: 0.7,
                        position: 'relative',
                        zIndex: 20
                    }}
                >
                    <div
                        style={{
                            width: 1,
                            height: 50,
                            background: `linear-gradient(to bottom, ${photo.accentColor}, transparent)`,
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default function CoupleGallery() {
    return (
        <section
            id="couple-gallery"
            style={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                padding: '5rem 0 2rem',
                overflow: 'hidden',
            }}
        >
            {/* Section header — centered */}
            <div
                className="fade-in-section"
                style={{ textAlign: 'center', padding: '0 1.5rem', marginBottom: '4rem' }}
            >
                <p
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.62rem',
                        letterSpacing: '0.28em',
                        textTransform: 'uppercase',
                        color: 'var(--color-accent)',
                        marginBottom: '0.8rem',
                    }}
                >
                    Naomi & Vladimir
                </p>
                <h2
                    style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(3rem, 10vw, 5.5rem)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1,
                        margin: '0 0 1rem',
                    }}
                >
                    Nuestra Historia
                </h2>
                <div
                    style={{
                        width: 56,
                        height: 1,
                        background: 'var(--color-accent)',
                        margin: '0 auto',
                        opacity: 0.45,
                    }}
                />
            </div>

            {/* Full-width photo blocks wrapped strictly to maintain perfect architecture */}
            <div style={{ position: 'relative', width: '100%', margin: '0 auto', padding: '0' }}>
                {PHOTO_DATA.map((photo, i) => (
                    <PhotoBlock
                        key={photo.id}
                        photo={photo}
                        index={i}
                    />
                ))}
            </div>
        </section>
    );
}
