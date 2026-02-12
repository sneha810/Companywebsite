import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LatticeReveal from './LatticeReveal';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const sectionRef = useRef(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);

        const pin = ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: true,
            pinSpacing: true,
        });

        return () => {
            pin.kill();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="hero"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: '#000',
                zIndex: 10
            }}
        >
            {/* The 3D Morphing Engine */}
            <LatticeReveal />

            {/* --- RESPONSIVE MINIMAL ARCHITECTURAL ELEMENTS --- */}

            {/* Top Center-ish on Mobile, Top Left on Desktop */}
            <div style={{
                position: 'absolute',
                top: isMobile ? '2.5rem' : '6rem',
                left: isMobile ? '50%' : '4rem',
                transform: isMobile ? 'translateX(-50%)' : 'none',
                zIndex: 5,
                color: 'rgba(197, 174, 121, 0.4)',
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                fontSize: isMobile ? '0.55rem' : '0.6rem',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                whiteSpace: 'nowrap'
            }}>
                {!isMobile && <span style={{ width: '40px', height: '1px', background: 'rgba(197, 174, 121, 0.2)' }}></span>}
                PROTOCOL // 001_INIT
            </div>

            {/* Top Right: System Status */}
            {!isMobile && (
                <div style={{
                    position: 'absolute',
                    top: '6rem',
                    right: '4rem',
                    zIndex: 5,
                    color: 'rgba(197, 174, 121, 0.4)',
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.4em',
                    textAlign: 'right'
                }}>
                    LATTICE_SYNC: <span style={{ color: '#c5ae79', opacity: 1 }}>ACTIVE</span> <br />
                    ENGINE_V: 2.0.26
                </div>
            )}

            {/* Mid Left: Axes Coordinates */}
            {!isMobile && (
                <div style={{
                    position: 'absolute',
                    left: '4rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 5,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    color: 'rgba(197, 174, 121, 0.3)',
                    fontFamily: 'monospace',
                    fontSize: '0.65rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#c5ae79' }}>X:</span> 124.88
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#c5ae79' }}>Y:</span> 452.12
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#c5ae79' }}>Z:</span> 001.00
                    </div>
                    <div style={{ width: '1px', height: '100px', background: 'linear-gradient(to bottom, #c5ae79, transparent)', opacity: 0.2, marginLeft: '4px' }}></div>
                </div>
            )}

            {/* Bottom: Location Meta & Floating Label */}
            <div style={{
                position: 'absolute',
                bottom: isMobile ? '5.5rem' : '4rem',
                left: isMobile ? '50%' : '4rem',
                transform: isMobile ? 'translateX(-50%)' : 'none',
                zIndex: 5,
                color: 'rgba(197, 174, 121, 0.4)',
                fontFamily: '"Cinzel Decorative", serif',
                fontSize: isMobile ? '0.6rem' : '0.7rem',
                letterSpacing: '0.2em',
                textAlign: isMobile ? 'center' : 'left',
                width: isMobile ? '100%' : 'auto'
            }}>
                <span style={{ fontSize: '0.55rem', opacity: 0.5 }}>COORDINATES</span> <br />
                83° 41' 11.2" E <br />
                18° 32' 05.4" N
            </div>

            {/* Floating Label (Bottom Right) */}
            {!isMobile && (
                <div style={{
                    position: 'absolute',
                    bottom: '4rem',
                    right: '4rem',
                    zIndex: 5,
                    color: 'rgba(197, 174, 121, 0.4)',
                    fontFamily: '"Cinzel Decorative", serif',
                    fontSize: '0.7rem',
                    letterSpacing: '0.5em',
                    textTransform: 'uppercase',
                    borderLeft: '1px solid rgba(197, 174, 121, 0.2)',
                    paddingLeft: '1.5rem',
                    textAlign: 'right'
                }}>
                    EST. 2026 <br />
                    KRYVVO DEV <br />
                    DIGITAL ARCHITECTURE
                </div>
            )}

            {/* Decorative Static Elements */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 50% 50%, rgba(197, 174, 121, 0.05) 0%, transparent 80%)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            {/* Scroll Indicator */}
            <div style={{
                position: 'absolute',
                bottom: isMobile ? '2.5rem' : '4rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 5,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <div style={{
                    width: '1px',
                    height: isMobile ? '40px' : '60px',
                    background: 'linear-gradient(to bottom, transparent, #c5ae79, transparent)',
                    animation: 'scrollLine 2.5s infinite ease-in-out'
                }} />
                {!isMobile && (
                    <span style={{
                        fontSize: '0.6rem',
                        color: '#c5ae79',
                        opacity: 0.6,
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase'
                    }}>SCROLL</span>
                )}
            </div>

            <style>{`
                @keyframes scrollLine {
                    0% { transform: scaleY(0); transform-origin: top; }
                    50% { transform: scaleY(1); transform-origin: top; }
                    51% { transform: scaleY(1); transform-origin: bottom; }
                    100% { transform: scaleY(0); transform-origin: bottom; }
                }
            `}</style>
        </section>
    );
};

export default Hero;
