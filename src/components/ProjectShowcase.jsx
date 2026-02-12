import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectShowcase = () => {
    const sectionRef = useRef(null);
    const pinRef = useRef(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    const projects = [
        {
            id: 'REF_01',
            title: 'HIGH TABLE',
            category: 'INSTITUTIONAL LIQUIDITY',
            description: 'Empowering institutional traders with the speed, depth, and connectivity required to dominate the digital asset landscape.',
            image: '/assets/hightable.png',
            link: 'https://hightable.ai/'
        },
        {
            id: 'REF_02',
            title: 'HOBI HUB',
            category: 'MOTION ENGINEERING',
            description: 'High-fidelity procedural animations that transform static digital spaces into living blueprints.',
            image: '/assets/hobi2.png',
            link: 'https://hobi.co.in/'
        },
        {
            id: 'REF_03',
            title: 'ADYAN .IN',
            category: 'WEB FABRICATIONS',
            description: 'The construction of unyielding digital legacies through artisanal code and historical design theory.',
            image: '/assets/adyan.png',
            link: 'https://adyan.in/'
        },
        {
            id: 'REF_04',
            title: 'CELESTIAL GATEWAY',
            category: 'VIRTUAL SYSTEMS',
            description: 'A sanctuary of data protected by architectural encryption and high-performance visual clusters.',
            image: '/assets/project3.png'
        }
    ];

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);

        // Timeline for the morphing projects
        const sectionTl = gsap.timeline({
            scrollTrigger: {
                trigger: pinRef.current,
                start: "top top",
                end: `+=${projects.length * 100}%`,
                pin: true,
                scrub: 1.5,
                anticipatePin: 1,
                invalidateOnRefresh: true,
            }
        });

        // Intro Header Fade Out
        gsap.to(".project-intro", {
            opacity: 0,
            y: -100,
            scale: 0.9,
            scrollTrigger: {
                trigger: pinRef.current,
                start: "top 80%",
                end: "top top",
                scrub: true
            }
        });

        // Background transition - changing colors/light
        sectionTl.to(sectionRef.current, {
            backgroundColor: "#080808",
            duration: projects.length,
            ease: "none"
        }, 0);

        projects.forEach((_, i) => {
            const currentItem = `.project-item-${i}`;
            const nextItem = `.project-item-${i + 1}`;

            // Initial positioning: only first item is clickable and on top
            if (i > 0) {
                gsap.set(currentItem, { opacity: 0, scale: 0.8, y: 100, pointerEvents: 'none', zIndex: 1 });
            } else {
                gsap.set(currentItem, { pointerEvents: 'auto', zIndex: 10 });
            }

            // Animation sequence for each project
            if (i < projects.length - 1) {
                // Exit current
                sectionTl.to(currentItem, {
                    opacity: 0,
                    scale: 1.2,
                    filter: "blur(20px)",
                    pointerEvents: 'none',
                    zIndex: 1,
                    duration: 0.8,
                    ease: "power2.inOut"
                }, i + 0.5);

                // Enter next
                sectionTl.fromTo(nextItem,
                    { opacity: 0, scale: 0.5, filter: "blur(30px)", y: 200, pointerEvents: 'none', zIndex: 1 },
                    {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        y: 0,
                        pointerEvents: 'auto',
                        zIndex: 10,
                        duration: 1,
                        ease: "power3.out"
                    },
                    i + 0.5
                );
            }
        });

        // Floating particle effect on background (subtle)
        gsap.to(".project-bg-particles", {
            y: -50,
            x: 20,
            opacity: 0.2,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        ScrollTrigger.refresh();

        return () => {
            window.removeEventListener('resize', handleResize);
            sectionTl.kill();
        };
    }, [isMobile]);

    return (
        <section
            ref={sectionRef}
            style={{
                minHeight: '200vh',
                background: '#0a0a0a',
                position: 'relative',
                zIndex: 30
            }}
        >
            {/* --- SECTION INTRO HEADER --- */}
            <div className="project-intro" style={{
                height: '100vh',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 10,
                flexDirection: 'column',
                textAlign: 'center',
                padding: isMobile ? '0 1.5rem' : '0 4rem'
            }}>
                <div style={{
                    width: '1px',
                    height: isMobile ? '60px' : '100px',
                    background: 'linear-gradient(to bottom, transparent, #c5ae79)',
                    marginBottom: '3rem',
                    opacity: 0.4
                }} />

                <div style={{
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.6em',
                    color: '#c5ae79',
                    marginBottom: '1.5rem',
                    opacity: 0.6
                }}>ARCHIVE_COLLECTION // VOL.II</div>

                <h2 style={{
                    fontFamily: '"Cinzel Decorative", serif',
                    fontSize: isMobile ? '2.5rem' : '5rem',
                    color: '#fff',
                    letterSpacing: '0.15em',
                    lineHeight: '1.1',
                    marginBottom: '2rem',
                    textTransform: 'uppercase'
                }}>
                    SELECTED <br />
                    <span style={{ color: '#c5ae79', WebkitTextStroke: '1px rgba(197, 174, 121, 0.3)', WebkitTextFillColor: 'transparent' }}>WORKS</span>
                </h2>

                <div style={{
                    fontFamily: '"Aboreto", cursive',
                    fontSize: '0.55rem',
                    color: 'rgba(255,255,255,0.3)',
                    letterSpacing: '0.4em',
                    maxWidth: '400px',
                    lineHeight: '2',
                    marginTop: '2rem'
                }}>
                    A SYNTHESIS OF ARCHITECTURAL PRECISION AND <br />
                    HIGH-PERFORMANCE DIGITAL FABRICATION
                </div>

                {/* Decorative Side Coordinates */}
                {!isMobile && (
                    <>
                        <div style={{ position: 'absolute', left: '4rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(197,174,121,0.2)', fontFamily: 'monospace', fontSize: '0.5rem', writingMode: 'vertical-rl', letterSpacing: '0.5em' }}>
                            SEC_PROJECT_ARCHIVE_05 // 2026
                        </div>
                        <div style={{ position: 'absolute', right: '4rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(197,174,121,0.2)', fontFamily: 'monospace', fontSize: '0.5rem', writingMode: 'vertical-rl', letterSpacing: '0.5em' }}>
                            COORD: 83.68° E | 18.53° N
                        </div>
                    </>
                )}
            </div>

            {/* --- THE PINNED MORPHIC ENGINE --- */}
            <div ref={pinRef} style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>

                {/* Morphing Background Glow */}
                <div className="project-bg-particles" style={{
                    position: 'absolute',
                    top: '20%',
                    left: '20%',
                    width: '60vw',
                    height: '60vh',
                    background: 'radial-gradient(circle, rgba(197, 174, 121, 0.08) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                    zIndex: 1,
                    pointerEvents: 'none'
                }} />

                {/* Scroll Progress Indicator */}
                <div style={{
                    position: 'absolute',
                    left: isMobile ? '1rem' : '3rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    height: '200px',
                    width: '1px',
                    background: 'rgba(197, 174, 121, 0.1)',
                    zIndex: 100
                }}>
                    <div style={{
                        width: '3px',
                        height: '40px',
                        background: '#c5ae79',
                        position: 'absolute',
                        left: '-1px',
                        top: '0%',
                        boxShadow: '0 0 15px rgba(197, 174, 121, 0.5)'
                    }} className="progress-bar-indic" />
                </div>

                <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 10 }}>
                    {projects.map((p, i) => (
                        <div
                            key={i}
                            className={`project-item-${i}`}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: isMobile ? '0 1.5rem' : '0 10vw',
                                opacity: i === 0 ? 1 : 0
                            }}
                        >
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
                                gap: isMobile ? '2rem' : '8rem',
                                width: '100%',
                                maxWidth: '1400px',
                                alignItems: 'center'
                            }}>
                                {/* Cinematic Image Frame */}
                                <div style={{
                                    position: 'relative',
                                    height: isMobile ? '35vh' : '55vh',
                                    order: isMobile ? 1 : 1,
                                    perspective: '1000px'
                                }}>
                                    <div style={{
                                        position: 'absolute',
                                        inset: '-1px',
                                        border: '1px solid rgba(197, 174, 121, 0.3)',
                                        zIndex: 0,
                                        transform: 'translate(-10px, -10px)'
                                    }}></div>
                                    <div style={{
                                        position: 'absolute',
                                        top: '-40px',
                                        left: '0',
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        fontSize: '0.6rem',
                                        letterSpacing: '0.5em',
                                        color: '#c5ae79',
                                        opacity: 0.6
                                    }}>DATA_STREAM // {p.id}</div>

                                    <div style={{ width: '100%', height: '100%', overflow: 'hidden', clipPath: 'polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)' }}>
                                        <img
                                            src={p.image}
                                            alt={p.title}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                filter: 'grayscale(0.5) contrast(1.1) brightness(0.8)',
                                                transform: 'scale(1.1)'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Dynamic Text Content */}
                                <div style={{
                                    textAlign: 'left',
                                    order: isMobile ? 2 : 2
                                }}>
                                    <h3 style={{
                                        fontFamily: '"Cinzel Decorative", serif',
                                        fontSize: isMobile ? '2rem' : '4.5rem',
                                        color: '#fff',
                                        lineHeight: '0.9',
                                        marginBottom: '2rem',
                                        textTransform: 'uppercase'
                                    }}>
                                        {p.title.split(' ')[0]} <br />
                                        <span style={{ color: '#c5ae79', paddingLeft: isMobile ? '0' : '2rem' }}>{p.title.split(' ')[1]}</span>
                                    </h3>

                                    <p style={{
                                        fontFamily: '"Plus Jakarta Sans", sans-serif',
                                        color: 'rgba(255, 255, 255, 0.5)',
                                        fontSize: isMobile ? '0.9rem' : '1.1rem',
                                        lineHeight: '1.8',
                                        maxWidth: '450px',
                                        marginBottom: '3.5rem',
                                        borderLeft: '1px solid rgba(197, 174, 121, 0.3)',
                                        paddingLeft: '2rem'
                                    }}>{p.description}</p>

                                    {p.link ? (
                                        <a
                                            href={p.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '2rem',
                                                cursor: 'pointer',
                                                textDecoration: 'none'
                                            }}
                                        >
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                border: '1px solid rgba(197, 174, 121, 0.5)',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#c5ae79'
                                            }}>
                                                +
                                            </div>
                                            <span style={{
                                                fontFamily: '"Cinzel", serif',
                                                fontSize: '0.7rem',
                                                letterSpacing: '0.3em',
                                                color: '#c5ae79'
                                            }}>LAUNCH_INTERFACE</span>
                                        </a>
                                    ) : (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                            <div style={{
                                                width: '40px',
                                                height: '40px',
                                                border: '1px solid rgba(197, 174, 121, 0.5)',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#c5ae79',
                                                cursor: 'default'
                                            }}>
                                                +
                                            </div>
                                            <span style={{
                                                fontFamily: '"Cinzel", serif',
                                                fontSize: '0.7rem',
                                                letterSpacing: '0.3em',
                                                color: '#c5ae79'
                                            }}>DECRYPT_STUDY</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Navigation HUD */}
                <div style={{
                    position: 'absolute',
                    bottom: '3rem',
                    left: '0',
                    width: '100%',
                    padding: isMobile ? '0 1.5rem' : '0 6rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    zIndex: 100
                }}>
                    <div style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em' }}>
                        001 / <span style={{ color: '#c5ae79' }}>{projects.length.toString().padStart(3, '0')}</span>
                    </div>
                    {!isMobile && (
                        <div style={{ display: 'flex', gap: '4rem' }}>
                            <span style={{ fontFamily: '"Aboreto", cursive', fontSize: '0.5rem', color: 'rgba(197,174,121,0.4)', letterSpacing: '0.5em' }}>ARCHITECTURAL_ENGINE</span>
                            <span style={{ fontFamily: '"Aboreto", cursive', fontSize: '0.5rem', color: 'rgba(197,174,121,0.4)', letterSpacing: '0.5em' }}>KRYVVO.STUDIO</span>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProjectShowcase;
