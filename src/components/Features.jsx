import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
    const sectionRef = useRef(null);
    const originSectionRef = useRef(null);
    const originTextRef = useRef(null);
    const originImageRef = useRef(null);

    const whatWeDoSectionRef = useRef(null);
    const whatWeDoTextRef = useRef(null);
    const whatWeDoImageRef = useRef(null);

    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);

        // Entrance animation - targeting inner content for stability
        gsap.fromTo(".features-inner",
            { y: 60, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "top 20%",
                    scrub: true
                }
            }
        );

        // Origin Section Text Stagger
        const originChildren = originTextRef.current.childNodes;
        gsap.fromTo(originChildren,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: originSectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        gsap.fromTo(originImageRef.current,
            { scale: 0.8, opacity: 0, rotation: 5 },
            {
                scale: 1,
                opacity: 1,
                rotation: 0,
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: originSectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // What We Do Section Animation
        gsap.fromTo(whatWeDoImageRef.current,
            { scale: 0.8, opacity: 0, rotation: -5 },
            {
                scale: 1,
                opacity: 1,
                rotation: 0,
                duration: 1.5,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: whatWeDoSectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        const doChildren = whatWeDoTextRef.current.childNodes;
        gsap.fromTo(doChildren,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: whatWeDoSectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Continuous floating animation
        gsap.to(originImageRef.current, { y: 20, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(whatWeDoImageRef.current, { y: -20, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true });

        ScrollTrigger.refresh();

        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach(st => {
                if (st.trigger === sectionRef.current) st.kill();
            });
        };
    }, []);

    const marqueeText = "STRATEGIC DESIGN • INNOVATIVE DEVELOPMENT • DIGITAL EXCELLENCE • LUXURY AESTHETICS • PERFORMANCE DRIVEN • ";

    const serviceList = [
        { title: "ARCHITECTURAL FULL-STACK", desc: "Constructing robust, unyielding technical foundations using the most advanced industry protocols." },
        { title: "ETHEREAL INTERFACES", desc: "Designing high-fidelity, cinematic liquid-motion interfaces that respond to the user's soul." },
        { title: "PERFORMANCE OPTIMIZATION", desc: "Refining every byte for absolute velocity, ensuring zero latency in the digital experience." },
        { title: "CYBER FORTIFICATION", desc: "Implementing unbreakable security layers to protect the sanctity of your digital legacy." },
        { title: "VISIBILITY PROTOCOLS", desc: "Strategizing advanced SEO landscapes to ensure your brand stands as a monument in the digital ether." }
    ];

    return (
        <section
            id="features"
            ref={sectionRef}
            style={{
                // padding: '0 0 100px',
                backgroundColor: '#000',
                position: 'relative',
                zIndex: 20
            }}
        >
            <div className="features-inner">
                {/* Marquee Header */}
                <div className="marquee-container" style={{ borderTop: 'none' }}>
                    <div className="marquee-content">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="marquee-item" style={{
                                color: 'rgba(197, 174, 121, 0.15)',
                                fontFamily: '"Plus Jakarta Sans", sans-serif',
                                fontSize: isMobile ? '0.55rem' : '0.65rem'
                            }}>{marqueeText}</span>
                        ))}
                    </div>
                </div>

                <div style={{ maxWidth: '1300px', margin: '0 auto', padding: isMobile ? '0 1.5rem' : '0 4rem' }}>

                    {/* --- ORIGIN STORY --- */}
                    <div
                        ref={originSectionRef}
                        style={{
                            display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: isMobile ? '3rem' : '6rem', alignItems: 'start',
                            marginBottom: isMobile ? '6rem' : '10rem', paddingTop: '6rem', position: 'relative'
                        }}
                    >
                        {!isMobile && <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', fontSize: '9rem', fontFamily: '"Cinzel Decorative", serif', opacity: 0.03, pointerEvents: 'none', color: '#c5ae79', zIndex: 0 }}>K</div>}
                        <div ref={originTextRef} style={{ textAlign: isMobile ? 'center' : 'left', zIndex: 1 }}>
                            <div style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: isMobile ? '0.5rem' : '0.6rem', letterSpacing: '0.5em', color: '#c5ae79', marginBottom: '1.5rem', opacity: 0.5 }}>PROVENANCE // 001</div>
                            <h2 style={{ fontSize: isMobile ? '2.8rem' : '4.5rem', lineHeight: '0.9', marginBottom: '3rem', color: '#c5ae79', fontFamily: '"Cinzel Decorative", serif', textTransform: 'uppercase', WebkitTextStroke: isMobile ? 'none' : '1px rgba(197, 174, 121, 0.25)' }}>
                                HOW <br /> <span style={{ fontSize: isMobile ? '1.8rem' : '2.5rem', opacity: 0.5, WebkitTextStroke: 'none' }}>WE ARE</span> <br /> MADE
                            </h2>
                            <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: isMobile ? '1rem' : '1.2rem', lineHeight: '1.7', marginBottom: '2.5rem', fontFamily: '"Cinzel", serif', position: 'relative' }}>
                                {!isMobile && <span style={{ fontSize: '3.5rem', float: 'left', lineHeight: '0.7', marginRight: '0.75rem', marginTop: '0.25rem', color: '#c5ae79', fontFamily: '"Cinzel Decorative", serif' }}>B</span>}
                                orn from the precise intersection of classical heritage and high-performance technology. We build not for the transient moment, but for the endurance of time.
                            </p>
                            <div style={{ width: '60px', height: '1px', background: 'rgba(197, 174, 121, 0.3)', margin: isMobile ? '2rem auto' : '3rem 0' }}></div>
                            <p style={{ color: 'rgba(197, 174, 121, 0.55)', fontSize: isMobile ? '0.8rem' : '0.9rem', lineHeight: '2', fontFamily: '"Aboreto", cursive', letterSpacing: '0.04em' }}>OUR CRAFT IS A SYMPHONY OF MATHEMATICAL PRECISION AND ARCHITECTURAL POETRY. EVERY PIXEL IS A MONUMENT IN THE MAKING.</p>
                        </div>
                        <div ref={originImageRef} style={{ position: 'relative', marginTop: isMobile ? '1rem' : '2rem', maxWidth: isMobile ? '400px' : '100%', margin: isMobile ? '0 auto' : '0' }}>
                            {!isMobile && <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '300px', height: '300px', borderTop: '1px solid rgba(197, 174, 121, 0.3)', borderRight: '1px solid rgba(197, 174, 121, 0.3)', zIndex: 0 }} />}
                            <div style={{ position: 'absolute', bottom: isMobile ? '-10px' : '-15px', left: isMobile ? '50%' : '-15px', transform: isMobile ? 'translateX(-50%)' : 'none', padding: isMobile ? '0.4rem 1rem' : '0.6rem 1.5rem', background: '#000', border: '1px solid rgba(197, 174, 121, 0.6)', color: '#c5ae79', fontFamily: '"Cinzel", serif', fontSize: '0.6rem', letterSpacing: '0.25em', zIndex: 10, whiteSpace: 'nowrap' }}>ROYAL_GUARDIAN.ARCH</div>
                            <img src="/assets/rabbit.png" alt="The Kryvvo Guardian" style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 1, filter: 'contrast(1.05) brightness(0.85) grayscale(0.1)' }} />
                        </div>
                    </div>

                    {/* --- WHAT WE DO SECTION --- */}
                    <div
                        ref={whatWeDoSectionRef}
                        style={{
                            display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(350px, 1fr) 1.2fr', gap: isMobile ? '4rem' : '8rem', alignItems: 'center',
                            marginBottom: isMobile ? '8rem' : '15rem', position: 'relative'
                        }}
                    >
                        {!isMobile && <div style={{ position: 'absolute', bottom: '-3rem', right: '-2rem', fontSize: '12rem', fontFamily: '"Cinzel Decorative", serif', opacity: 0.02, pointerEvents: 'none', color: '#c5ae79', zIndex: 0 }}>CRAFT</div>}

                        <div ref={whatWeDoImageRef} style={{ position: 'relative', order: isMobile ? 1 : 1, maxWidth: isMobile ? '400px' : '100%', margin: isMobile ? '0 auto' : '0' }}>
                            {!isMobile && <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', width: '300px', height: '300px', borderBottom: '1px solid rgba(197, 174, 121, 0.3)', borderLeft: '1px solid rgba(197, 174, 121, 0.3)', zIndex: 0 }} />}
                            <div style={{ position: 'absolute', top: isMobile ? '-10px' : '-15px', left: isMobile ? '50%' : 'auto', right: isMobile ? 'auto' : '-15px', transform: isMobile ? 'translateX(-50%)' : 'none', padding: isMobile ? '0.4rem 1rem' : '0.6rem 1.5rem', background: '#000', border: '1px solid rgba(197, 174, 121, 0.6)', color: '#c5ae79', fontFamily: '"Cinzel", serif', fontSize: '0.6rem', letterSpacing: '0.25em', zIndex: 10, whiteSpace: 'nowrap' }}>STUDIO_CAPABILITIES.V2</div>
                            <img src="/assets/frog.png" alt="Technical Precision" style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 1, filter: 'contrast(1.1) brightness(0.7) grayscale(0.5)' }} />
                        </div>

                        <div ref={whatWeDoTextRef} style={{ textAlign: isMobile ? 'center' : 'left', zIndex: 1, order: isMobile ? 2 : 2 }}>
                            <div style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: isMobile ? '0.5rem' : '0.6rem', letterSpacing: '0.5em', color: '#c5ae79', marginBottom: '1.5rem', opacity: 0.5 }}>EXECUTION // 002</div>
                            <h2 style={{ fontSize: isMobile ? '2.8rem' : '4.5rem', lineHeight: '0.9', marginBottom: '3.5rem', color: '#c5ae79', fontFamily: '"Cinzel Decorative", serif', textTransform: 'uppercase' }}>
                                WHAT <br /> <span style={{ fontSize: isMobile ? '1.8rem' : '2.5rem', opacity: 0.5 }}>WE DO</span>
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                                {serviceList.map((service, idx) => (
                                    <div key={idx} style={{ position: 'relative', paddingLeft: isMobile ? '0' : '2rem' }}>
                                        {!isMobile && <div style={{ position: 'absolute', left: 0, top: '0.5rem', width: '8px', height: '1px', background: '#c5ae79' }}></div>}
                                        <h4 style={{ fontFamily: '"Cinzel", serif', fontSize: isMobile ? '0.9rem' : '1rem', color: '#fff', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>{service.title}</h4>
                                        <p style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: isMobile ? '0.8rem' : '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: '1.6', maxWidth: isMobile ? '100%' : '450px' }}>{service.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
