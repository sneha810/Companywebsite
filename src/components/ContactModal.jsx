import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Send, Landmark, Scroll, PenTool } from 'lucide-react';

const ContactModal = ({ isOpen, onClose }) => {
    const modalRef = useRef(null);
    const contentRef = useRef(null);
    const glassRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
            gsap.fromTo(contentRef.current,
                { scale: 0.9, y: 50, opacity: 0 },
                { scale: 1, y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "expo.out" }
            );
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div
            ref={modalRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0,0,0,0.95)',
                zIndex: 2000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)',
                padding: '1.5rem'
            }}
        >
            <div
                ref={contentRef}
                style={{
                    width: '100%',
                    maxWidth: '800px',
                    position: 'relative',
                    background: '#0a0a0a',
                    border: '1px solid rgba(197, 174, 121, 0.2)',
                    padding: '0',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: window.innerWidth < 768 ? 'column' : 'row'
                }}
            >
                {/* --- Left Column: Archival Decorative --- */}
                <div style={{
                    width: window.innerWidth < 768 ? '100%' : '35%',
                    background: 'linear-gradient(45deg, #0d0d0d, #151515)',
                    padding: '3rem 2rem',
                    borderRight: '1px solid rgba(197, 174, 121, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                }}>
                    <div style={{ color: '#c5ae79', marginBottom: '2rem', opacity: 0.6 }}>
                        <Landmark size={40} strokeWidth={1} />
                    </div>
                    <h3 style={{
                        fontFamily: '"Cinzel Decorative", serif',
                        color: '#c5ae79',
                        fontSize: '1.2rem',
                        marginBottom: '1rem',
                        letterSpacing: '0.2em'
                    }}>DEDICATIO</h3>
                    <p style={{
                        fontFamily: '"Aboreto", cursive',
                        fontSize: '0.65rem',
                        color: 'rgba(255,255,255,0.3)',
                        lineHeight: '2',
                        letterSpacing: '0.1em'
                    }}>
                        "SCRIPTUM EST IN SECULIS, <br />
                        ARCHIVUM NOSTRUM <br />
                        ETERNALE EST."
                    </p>

                    <div style={{ marginTop: '3rem', opacity: 0.2 }}>
                        <Scroll size={20} />
                    </div>
                </div>

                {/* --- Right Column: The Form --- */}
                <div style={{
                    flex: 1,
                    padding: window.innerWidth < 768 ? '3rem 2rem' : '4rem 3.5rem',
                    position: 'relative'
                }}>
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: '1.5rem',
                            right: '1.5rem',
                            background: 'none',
                            border: 'none',
                            color: 'rgba(255,255,255,0.3)',
                            cursor: 'pointer',
                            padding: '0.5rem',
                            transition: 'color 0.3s'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#c5ae79'}
                        onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.3)'}
                    >
                        <X size={20} />
                    </button>

                    <div style={{ marginBottom: '3rem' }}>
                        <div style={{
                            fontFamily: '"Plus Jakarta Sans", sans-serif',
                            fontSize: '0.6rem',
                            letterSpacing: '0.4em',
                            color: '#c5ae79',
                            marginBottom: '1rem',
                            opacity: 0.5
                        }}>CORRESPONDENCE // PROTOCOL</div>
                        <h2 style={{
                            fontFamily: '"Cinzel Decorative", serif',
                            fontSize: '2rem',
                            color: '#fff',
                            margin: 0
                        }}>ENQUIRE_NOW</h2>
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); alert('Message sent to the archive.'); onClose(); }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                            <div style={{ borderBottom: '1px solid rgba(197, 174, 121, 0.2)', paddingBottom: '0.5rem' }}>
                                <label style={{ display: 'block', fontFamily: '"Cinzel", serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: '0.5rem', letterSpacing: '0.2em' }}>NOMEN</label>
                                <input required type="text" placeholder="Full Name" style={{ background: 'none', border: 'none', width: '100%', color: '#fff', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '0.9rem', outline: 'none' }} />
                            </div>
                            <div style={{ borderBottom: '1px solid rgba(197, 174, 121, 0.2)', paddingBottom: '0.5rem' }}>
                                <label style={{ display: 'block', fontFamily: '"Cinzel", serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: '0.5rem', letterSpacing: '0.2em' }}>E-MAIL</label>
                                <input required type="email" placeholder="example@studio.com" style={{ background: 'none', border: 'none', width: '100%', color: '#fff', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '0.9rem', outline: 'none' }} />
                            </div>
                        </div>

                        <div style={{ borderBottom: '1px solid rgba(197, 174, 121, 0.2)', paddingBottom: '0.5rem', marginBottom: '3rem' }}>
                            <label style={{ display: 'block', fontFamily: '"Cinzel", serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', marginBottom: '0.5rem', letterSpacing: '0.2em' }}>EPISTOLA // MESSAGE</label>
                            <textarea required placeholder="Your message to the archive..." rows="4" style={{ background: 'none', border: 'none', width: '100%', color: '#fff', fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '0.9rem', outline: 'none', resize: 'none' }}></textarea>
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                background: '#c5ae79',
                                border: 'none',
                                color: '#000',
                                padding: '1.2rem',
                                fontFamily: '"Cinzel", serif',
                                fontSize: '0.8rem',
                                letterSpacing: '0.3em',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '1rem',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#dfcc9a'}
                            onMouseLeave={(e) => e.target.style.background = '#c5ae79'}
                        >
                            SUBMIT_MESSAGE <Send size={14} />
                        </button>
                    </form>

                    {/* Vellum noise texture overlay for the right column too */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        opacity: 0.02, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }} />
                </div>
            </div>

            {/* Massive Ghostly Background Seal */}
            <div style={{
                position: 'fixed',
                bottom: '-10%',
                right: '-5%',
                fontSize: '25vw',
                fontFamily: '"Cinzel", serif',
                color: 'rgba(197, 174, 121, 0.03)',
                pointerEvents: 'none',
                zIndex: -1,
                lineHeight: 1
            }}>
                SIGILLUM
            </div>
        </div>
    );
};

export default ContactModal;
