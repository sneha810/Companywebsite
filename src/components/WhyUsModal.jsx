import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Landmark, Scroll, Shield, PenTool } from 'lucide-react';

const WhyUsModal = ({ isOpen, onClose }) => {
    const modalRef = useRef(null);
    const contentRef = useRef(null);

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

    const testaments = [
        {
            icon: <Shield size={20} />,
            title: "INTEGRITY",
            desc: "Mirroring the foundation of Roman aqueducts, our code is built to endure through digital eras."
        },
        {
            icon: <PenTool size={20} />,
            title: "CRAFT",
            desc: "Each pixel is handled with the precision of a Renaissance fresco, balancing art and logic."
        },
        {
            icon: <Landmark size={20} />,
            title: "RATIO",
            desc: "We apply the Divine Proportion to every digital structure, ensuring timeless harmony."
        }
    ];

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
                zIndex: 3000,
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
                        "IN_PERPETUUM_ET <br />
                        ULTIMUM_ARCHIVUM <br />
                        NOSTRUM."
                    </p>

                    <div style={{ marginTop: '3rem', opacity: 0.2 }}>
                        <Scroll size={20} />
                    </div>
                </div>

                {/* --- Right Column: The Content --- */}
                <div style={{
                    flex: 1,
                    padding: window.innerWidth < 768 ? '3rem 2rem' : '4rem 3.5rem',
                    position: 'relative',
                    overflowY: 'auto',
                    maxHeight: window.innerWidth < 768 ? '50vh' : 'auto'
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
                            transition: 'color 0.3s',
                            zIndex: 10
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
                        }}>MANIFESTO // IDENTITY</div>
                        <h2 style={{
                            fontFamily: '"Cinzel Decorative", serif',
                            fontSize: '2rem',
                            color: '#fff',
                            margin: 0
                        }}>WHY_CHOOSE_US?</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        {testaments.map((item, idx) => (
                            <div key={idx} style={{
                                display: 'flex',
                                gap: '1.5rem',
                                paddingBottom: '1.5rem',
                                borderBottom: idx !== testaments.length - 1 ? '1px solid rgba(197, 174, 121, 0.1)' : 'none'
                            }}>
                                <div style={{ color: '#c5ae79', flexShrink: 0 }}>{item.icon}</div>
                                <div>
                                    <h4 style={{ fontFamily: '"Cinzel", serif', fontSize: '0.85rem', color: '#fff', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
                                        {item.title}
                                    </h4>
                                    <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', lineHeight: '1.6' }}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Vellum noise texture overlay */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        opacity: 0.02, pointerEvents: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }} />
                </div>
            </div>

            {/* Massive Ghostly Background SEAL */}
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
                LEGATUM
            </div>
        </div>
    );
};

export default WhyUsModal;
