import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, CheckCircle } from 'lucide-react';

const LeafAccent = ({ side = 'right', color = '#8A9E87', opacity = 0.2 }) => (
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

export default function PhotoUploader() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [error, setError] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const fileInputRef = useRef(null);
    const MAX_FILE_SIZE = 10 * 1024 * 1024;

    const validate = (file) => {
        if (!file.type.match('image.*')) { setError('Por favor selecciona una imagen (JPG, PNG).'); return false; }
        if (file.size > MAX_FILE_SIZE) { setError('La imagen excede el límite de 10MB.'); return false; }
        return true;
    };

    const handleFileChange = (e) => {
        setError(''); setIsSuccess(false);
        if (e.target.files?.[0]) {
            if (validate(e.target.files[0])) setSelectedFile(e.target.files[0]);
            else setSelectedFile(null);
        }
    };

    const handleDragOver = (e) => e.preventDefault();
    const handleDrop = (e) => {
        e.preventDefault(); setError(''); setIsSuccess(false);
        if (e.dataTransfer.files?.[0]) {
            if (validate(e.dataTransfer.files[0])) setSelectedFile(e.dataTransfer.files[0]);
            else setSelectedFile(null);
        }
    };

    const handleUpload = () => {
        if (!selectedFile) return;
        setIsUploading(true);
        setTimeout(() => { setIsUploading(false); setIsSuccess(true); setSelectedFile(null); }, 2000);
    };

    const clearSelection = () => {
        setSelectedFile(null); setError(''); setIsSuccess(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <section style={{
            width: '100%',
            background: 'var(--color-background)',
            padding: '5rem 0 6rem',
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
                    }}>Álbum digital compartido</p>
                    <h2 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2.8rem, 9vw, 4.5rem)',
                        color: 'var(--color-primary-dark)',
                        lineHeight: 1.05,
                        margin: '0 0 0.8rem',
                    }}>Tus Recuerdos</h2>
                    <div style={{ width: 48, height: 1, background: 'var(--color-accent)', margin: '0 auto', opacity: 0.4 }} />
                    <p style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(0.95rem,3vw,1.05rem)',
                        fontStyle: 'italic',
                        color: 'var(--color-text-light)',
                        marginTop: '1.2rem',
                        opacity: 0.8,
                    }}>¿Captaste el momento? Compártelo con nosotros. Máx. 10MB.</p>
                </div>

                {/* Upload card */}
                <div className="fade-in-section" style={{ position: 'relative' }}>
                    <LeafAccent side="left" color="#8A9E87" opacity={0.2} />
                    <LeafAccent side="right" color="#8A9E87" opacity={0.16} />

                    <div
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        style={{
                            background: 'rgba(255,255,255,0.6)',
                            backdropFilter: 'blur(14px)',
                            border: '2px dashed var(--color-accent)',
                            borderRadius: '2rem',
                            padding: 'clamp(2.5rem,7vw,4rem) clamp(1.8rem,5vw,3rem)',
                            boxShadow: '0 6px 30px rgba(138,158,135,0.12)',
                            textAlign: 'center',
                            position: 'relative',
                            overflow: 'visible',
                            transition: 'border-color 0.3s ease',
                        }}
                    >
                        <div style={{
                            position: 'absolute', inset: 0, borderRadius: '2rem',
                            background: 'radial-gradient(ellipse at 50% 0%, rgba(138,158,135,0.12) 0%, transparent 65%)',
                            pointerEvents: 'none',
                        }} />

                        {/* Empty state */}
                        {!selectedFile && !isSuccess && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{
                                    width: 60, height: 60, borderRadius: '50%',
                                    background: 'rgba(138,158,135,0.18)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'var(--color-primary-dark)',
                                    marginBottom: '1.2rem',
                                }}>
                                    <UploadCloud size={28} />
                                </div>
                                <h3 style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: 'clamp(1.2rem,4vw,1.6rem)',
                                    color: 'var(--color-text)',
                                    marginBottom: '0.4rem',
                                }}>Arrastra tu foto aquí</h3>
                                <p style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.8rem',
                                    color: 'var(--color-text-light)',
                                    marginBottom: '1.6rem',
                                    opacity: 0.7,
                                }}>o explora tus archivos</p>
                                <input
                                    type="file" ref={fileInputRef} onChange={handleFileChange}
                                    accept="image/png, image/jpeg, image/jpg, image/webp"
                                    className="hidden" id="photo-upload"
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor="photo-upload" className="btn-primary" style={{ cursor: 'pointer' }}>
                                    Seleccionar Foto
                                </label>
                            </div>
                        )}

                        {/* File selected */}
                        {selectedFile && !isSuccess && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
                                <div style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    width: '100%', maxWidth: 380,
                                    background: 'white', borderRadius: '1rem',
                                    padding: '0.8rem 1rem',
                                    border: '1px solid var(--color-secondary)',
                                    boxShadow: '0 2px 10px rgba(162,196,211,0.12)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', overflow: 'hidden' }}>
                                        <div style={{
                                            padding: '0.5rem', borderRadius: '0.6rem',
                                            background: 'rgba(138,158,135,0.18)',
                                            color: 'var(--color-primary-dark)',
                                        }}>
                                            <ImageIcon size={18} />
                                        </div>
                                        <div style={{ overflow: 'hidden', textAlign: 'left' }}>
                                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--color-text)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>{selectedFile.name}</p>
                                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: 'var(--color-text-light)', opacity: 0.7 }}>{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                                        </div>
                                    </div>
                                    <button onClick={clearSelection} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)', padding: '0.3rem' }}>
                                        <X size={18} />
                                    </button>
                                </div>
                                <button
                                    onClick={handleUpload}
                                    disabled={isUploading}
                                    className="btn-primary"
                                    style={{ opacity: isUploading ? 0.65 : 1, cursor: isUploading ? 'not-allowed' : 'pointer' }}
                                >
                                    {isUploading ? 'Subiendo…' : 'Subir Foto 📸'}
                                </button>
                            </div>
                        )}

                        {/* Success */}
                        {isSuccess && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', color: 'var(--color-primary-dark)' }}>
                                <CheckCircle size={52} />
                                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem,6vw,2.8rem)', color: 'var(--color-primary-dark)', margin: 0 }}>¡Gracias!</h3>
                                <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--color-text-light)', marginBottom: '0.8rem' }}>Tu foto ya está en nuestro álbum.</p>
                                <button
                                    onClick={clearSelection}
                                    style={{
                                        background: 'none',
                                        border: '1.5px solid var(--color-primary-dark)',
                                        color: 'var(--color-primary-dark)',
                                        borderRadius: '50px',
                                        padding: '0.6rem 1.4rem',
                                        cursor: 'pointer',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.8rem',
                                        letterSpacing: '0.06em',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-primary-dark)'; e.currentTarget.style.color = 'white'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-primary-dark)'; }}
                                >
                                    Subir otra foto
                                </button>
                            </div>
                        )}

                        {/* Error */}
                        {error && (
                            <p style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8rem',
                                color: '#c0392b',
                                marginTop: '1rem',
                                background: 'rgba(192,57,43,0.06)',
                                border: '1px solid rgba(192,57,43,0.2)',
                                borderRadius: '0.6rem',
                                padding: '0.6rem 1rem',
                            }}>{error}</p>
                        )}
                    </div>
                </div>

                {/* Final flourish */}
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', opacity: 0.35 }}>
                    <svg width="80" height="18" viewBox="0 0 80 18">
                        <path d="M 0 9 C 15 2, 25 16, 40 9 C 55 2, 65 16, 80 9" stroke="var(--color-accent)" strokeWidth="1" fill="none" strokeLinecap="round" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
