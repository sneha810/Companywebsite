import React, { useState, useEffect } from 'react';

const Navbar = ({ onContactClick, onWhyUsClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [pastHero, setPastHero] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const heroHeight = window.innerHeight - 100;

            const reachedHeroBottom = currentScrollY > heroHeight;
            setPastHero(reachedHeroBottom);
            setIsScrolled(currentScrollY > 50);

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [lastScrollY]);

    // Theme configuration
    const theme = {
        hero: {
            text: '#c5ae79',
            bg: isScrolled ? 'rgba(0, 0, 0, 0.9)' : 'transparent',
            border: isScrolled ? 'rgba(197, 174, 121, 0.1)' : 'transparent'
        },
        scrolled: {
            text: '#000000',
            bg: '#ffffff',
            border: 'rgba(0,0,0,0.1)'
        }
    };

    const currentText = pastHero ? theme.scrolled.text : theme.hero.text;

    const linkStyle = {
        fontSize: isMobile ? '0.7rem' : '0.85rem',
        fontWeight: 500,
        color: currentText,
        textDecoration: 'none',
        letterSpacing: '0.05em',
        transition: 'color 0.8s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        zIndex: 10,
        padding: '5px 0'
    };

    return (
        <>
            <style>{`
                .nav-link {
                    position: relative;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 1px;
                    background-color: ${currentText};
                    transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .nav-link:hover::after {
                    width: 100%;
                }
            `}</style>
            <nav style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: isMobile ? '70px' : '90px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: isMobile ? '0 1.5rem' : '0 4rem',
                zIndex: 1000,
                transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                overflow: 'hidden'
            }}>
                {/* Background Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: theme.hero.bg,
                    borderBottom: `1px solid ${theme.hero.border}`,
                    transition: 'background-color 0.8s cubic-bezier(0.65, 0, 0.35, 1), border-color 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
                    zIndex: 1
                }} />

                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: pastHero ? '100%' : '0%',
                    background: theme.scrolled.bg,
                    borderBottom: pastHero ? `1px solid ${theme.scrolled.border}` : 'none',
                    transition: 'height 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
                    zIndex: 2
                }} />

                {/* Main Content */}
                <div style={{ display: 'flex', gap: isMobile ? '1.2rem' : '2rem', alignItems: 'center', flex: 1, position: 'relative', zIndex: 10 }}>
                    <div
                        onClick={(e) => {
                            e.preventDefault();
                            onWhyUsClick();
                        }}
                        style={linkStyle}
                        className="nav-link"
                    >
                        Why us?
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    textAlign: 'center',
                    zIndex: 10
                }}>
                    <a href="/"
                        className="nav-link"
                        style={{
                            fontSize: isMobile ? '1.1rem' : '1.5rem',
                            fontWeight: 400,
                            fontFamily: '"Saol Display", serif',
                            color: currentText,
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            textDecoration: 'none',
                            transition: 'color 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
                            display: 'inline-block'
                        }}
                    >
                        kryvvo
                    </a>
                </div>

                <div style={{ display: 'flex', gap: isMobile ? '1.2rem' : '2.5rem', alignItems: 'center', justifyContent: 'flex-end', flex: 1, position: 'relative', zIndex: 10 }}>
                    <div
                        onClick={(e) => {
                            e.preventDefault();
                            onContactClick();
                        }}
                        style={linkStyle}
                        className="nav-link"
                    >
                        Contact
                    </div>
                </div>
            </nav>
        </>
    );
};
export default Navbar;
