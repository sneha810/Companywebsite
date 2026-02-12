import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Landmark, Mail, Globe } from 'lucide-react';

const Footer = () => {
    const [isHovered, setIsHovered] = useState(null);
    const isMobile = window.innerWidth < 1024;

    const navLinks = [
        { label: 'DOMUS', href: '#hero' },
        { label: 'RECORDS', href: '#projectShowcase' },
        { label: 'IDENTITY', href: '#features' },
        { label: 'CONTACT', href: '#footer' }
    ];

    const socialLinks = [
        { icon: <Facebook size={18} />, href: '#' },
        { icon: <Twitter size={18} />, href: '#' },
        { icon: <Instagram size={18} />, href: '#' },
        { icon: <Linkedin size={18} />, href: '#' },
    ];

    return (
        <footer id="footer" style={{
            background: '#050505',
            color: '#fff',
            position: 'relative',
            padding: isMobile ? '80px 1.5rem 40px' : '120px 4rem 60px',
            borderTop: '1px solid rgba(197, 174, 121, 0.1)',
            overflow: 'hidden'
        }}>
            {/* Subtle Vellum Overlay */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                opacity: 0.03, pointerEvents: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                zIndex: 0
            }} />

            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                position: 'relative',
                zIndex: 10
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
                    gap: '4rem',
                    textAlign: isMobile ? 'center' : 'left',
                    alignItems: 'start'
                }}>

                    {/* Brand & Manifesto */}
                    <div>
                        <div style={{ color: '#c5ae79', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'center' : 'flex-start', gap: '1rem' }}>
                            <Landmark size={20} strokeWidth={1} />
                            <span style={{ fontSize: '0.6rem', letterSpacing: '0.4em', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>THE_SCRIPTORIUM</span>
                        </div>
                        <h2 style={{
                            fontFamily: '"Cinzel Decorative", serif',
                            fontSize: '2rem',
                            lineHeight: '1.2',
                            marginBottom: '2rem',
                            textTransform: 'uppercase'
                        }}>
                            KRYVVO <br />
                            <span style={{ color: '#c5ae79' }}>.DEV</span>
                        </h2>
                        <p style={{
                            color: 'rgba(255,255,255,0.4)',
                            fontFamily: '"Aboreto", cursive',
                            fontSize: '0.8rem',
                            lineHeight: '1.8',
                            maxWidth: '300px',
                            margin: isMobile ? '0 auto' : '0'
                        }}>
                            ARCHIVING DIGITAL LEGACIES THROUGH ARCHITECTURAL RATIO AND CLASSICAL DESIGN.
                        </p>
                    </div>

                    {/* Navigation Codex */}
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            fontFamily: '"Cinzel", serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'rgba(197, 174, 121, 0.4)',
                            marginBottom: '2rem'
                        }}>[ ARCHIVE_MAP ]</div>
                        <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            {navLinks.map((link, idx) => (
                                <a
                                    key={idx}
                                    href={link.href}
                                    style={{
                                        color: isHovered === `nav-${idx}` ? '#c5ae79' : 'rgba(255,255,255,0.6)',
                                        fontFamily: '"Cinzel", serif',
                                        fontSize: '0.85rem',
                                        letterSpacing: '0.2em',
                                        transition: 'all 0.3s ease',
                                        textDecoration: 'none'
                                    }}
                                    onMouseEnter={() => setIsHovered(`nav-${idx}`)}
                                    onMouseLeave={() => setIsHovered(null)}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Contact Protocol */}
                    <div style={{ textAlign: isMobile ? 'center' : 'right' }}>
                        <div style={{
                            fontFamily: '"Cinzel", serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'rgba(197, 174, 121, 0.4)',
                            marginBottom: '2rem'
                        }}>[ CORRESPONDENCE ]</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
                            <a href="mailto:tuhin.thakur1233@gmail.com" style={{
                                fontFamily: '"Playfair Display", serif',
                                fontStyle: 'italic',
                                fontSize: '1.1rem',
                                color: '#fff',
                                opacity: 0.7,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                justifyContent: isMobile ? 'center' : 'flex-end',
                                textDecoration: 'none',
                                textTransform: 'none',
                                transition: 'opacity 0.3s ease'
                            }}>
                                <span style={{ width: '6px', height: '6px', border: '1px solid #c5ae79', borderRadius: '50%' }} />
                                tuhin.thakur1233@gmail.com
                            </a>
                            <a href="mailto:antaraduttakol157@gmail.com" style={{
                                fontFamily: '"Playfair Display", serif',
                                fontStyle: 'italic',
                                fontSize: '1.1rem',
                                color: '#fff',
                                opacity: 0.7,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                justifyContent: isMobile ? 'center' : 'flex-end',
                                textDecoration: 'none',
                                textTransform: 'none',
                                transition: 'opacity 0.3s ease'
                            }}>
                                <span style={{ width: '6px', height: '6px', border: '1px solid #c5ae79', borderRadius: '50%' }} />
                                antaraduttakol157@gmail.com
                            </a>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: isMobile ? 'center' : 'flex-end' }}>
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    onMouseEnter={() => setIsHovered(`soc-${idx}`)}
                                    onMouseLeave={() => setIsHovered(null)}
                                    style={{
                                        color: isHovered === `soc-${idx}` ? '#c5ae79' : 'rgba(255,255,255,0.4)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: The Seal */}
                <div style={{
                    marginTop: '80px',
                    paddingTop: '30px',
                    borderTop: '1px solid rgba(197, 174, 121, 0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div style={{
                        fontFamily: '"Aboreto", cursive', fontSize: '0.55rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.4em'
                    }}>
                        AD_MMXXVI // UNITEDOFWEB
                    </div>

                    <div style={{ display: 'flex', gap: '3rem', opacity: 0.3 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Globe size={12} strokeWidth={1} />
                            <span style={{ fontSize: '0.5rem', letterSpacing: '0.3em', fontFamily: '"Cinzel", serif' }}>GLOBAL_COLLECTION</span>
                        </div>
                    </div>

                    <div style={{
                        fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em'
                    }}>
                        © ALL_SPECIFICATIONS_SECURED
                    </div>
                </div>
            </div>

            {/* Massive Ghostly Background Latin */}
            <div style={{
                position: 'absolute', bottom: '-5%', left: '50%', transform: 'translateX(-50%)',
                fontSize: isMobile ? '12vw' : '15vw', fontWeight: '900', fontFamily: '"Cinzel", serif',
                color: 'rgba(197, 174, 121, 0.01)', zIndex: 0, whiteSpace: 'nowrap', userSelect: 'none', pointerEvents: 'none'
            }}>
                IN_PERPETUUM
            </div>
        </footer>
    );
};

export default Footer;
