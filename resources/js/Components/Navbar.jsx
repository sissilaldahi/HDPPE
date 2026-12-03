import { useState, useEffect, useRef } from 'react';

import {
    motion,
    AnimatePresence,
    useReducedMotion
} from 'motion/react';

import {
    Menu,
    X,
    ArrowUpRight
} from 'lucide-react';

import '../../css/navbar.css';

const links = [
    { label: 'Home', href: '#home' },
    { label: 'Products', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {

    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('#home');
    const [hovered, setHovered] = useState(null);

    const navbarRef = useRef(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {

        let frame = 0;

        const updateNavbar = () => {

            setScrolled(window.scrollY > 60);

            const position =
                window.scrollY + window.innerHeight * 0.35;

            const sections = links
                .map(link => ({
                    href: link.href,
                    element: document.querySelector(link.href)
                }))
                .filter(section => section.element)
                .map(section => ({
                    href: section.href,
                    top:
                        section.element.getBoundingClientRect().top
                        + window.scrollY
                }))
                .sort((a, b) => a.top - b.top);

            let current = '#home';

            sections.forEach(section => {
                if (position >= section.top) {
                    current = section.href;
                }
            });

            const reachedBottom =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 10;

            if (reachedBottom && window.scrollY > 0) {
                current = '#contact';
            }

            setActive(current);
        };

        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(updateNavbar);
        };

        updateNavbar();

        window.addEventListener('scroll', onScroll, {
            passive: true
        });

        window.addEventListener('resize', onScroll);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };

    }, []);

    useEffect(() => {

        const handleEscape = event => {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () =>
            window.removeEventListener('keydown', handleEscape);

    }, []);

    const navigate = () => {
        setOpen(false);
        setHovered(null);
    };

    return (

        <motion.header
            ref={navbarRef}
            className={`cinematic-navbar
                ${scrolled ? 'is-scrolled' : ''}
                ${open ? 'menu-open' : ''}
            `}
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: -35 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: reducedMotion ? 0 : 0.8,
                ease: 'easeOut'
            }}
        >

            <div className="cinematic-nav-inner">


                <a
                    href="#home"
                    className="cinematic-logo"
                    onClick={navigate}
                >
                    <img
                        src="/images/hdppe-logo.png"
                        alt="HDPPE and Beyond"
                    />
                </a>


                <nav
                    className="cinematic-links"
                    aria-label="Main navigation"
                    onMouseLeave={() => setHovered(null)}
                >

                    {links.map(link => (

                        <a
                            key={link.href}
                            href={link.href}
                            className={`cinematic-link
                                ${active === link.href
                                    ? 'active'
                                    : ''}
                            `}
                            aria-current={
                                active === link.href
                                    ? 'location'
                                    : undefined
                            }
                            onMouseEnter={() =>
                                setHovered(link.href)
                            }
                            onClick={navigate}
                        >

                            {hovered === link.href && (
                                <motion.span
                                    layoutId="navbar-hover"
                                    className="nav-hover-glass"
                                    transition={{
                                        type: 'spring',
                                        stiffness: 350,
                                        damping: 32
                                    }}
                                />
                            )}

                            <span className="nav-text-mask">

                                <span className="nav-text-track">

                                    <span>{link.label}</span>

                                    <span aria-hidden="true">
                                        {link.label}
                                    </span>

                                </span>

                            </span>

                            {active === link.href && (
                                <motion.span
                                    layoutId="navbar-active"
                                    className="nav-active-indicator"
                                    transition={{
                                        type: 'spring',
                                        stiffness: 350,
                                        damping: 30
                                    }}
                                />
                            )}

                        </a>

                    ))}

                </nav>

                <motion.a
                    href="#contact"
                    className="cinematic-cta"
                    whileHover={
                        reducedMotion ? {} : { scale: 1.04 }
                    }
                    whileTap={
                        reducedMotion ? {} : { scale: 0.97 }
                    }
                    onClick={navigate}
                >

                    <span>Get in Touch</span>

                    <div className="nav-cta-icon">
                        <ArrowUpRight size={18} />
                    </div>

                </motion.a>


                <button
                    type="button"
                    className="cinematic-menu-button"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                >

                    <AnimatePresence mode="wait">

                        <motion.span
                            key={open ? 'close' : 'menu'}
                            initial={{
                                opacity: 0,
                                rotate: reducedMotion ? 0 : -45
                            }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{
                                opacity: 0,
                                rotate: reducedMotion ? 0 : 45
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            {open ? <X /> : <Menu />}
                        </motion.span>

                    </AnimatePresence>

                </button>

            </div>

            <AnimatePresence>

                {open && (

                    <motion.nav
                        className="cinematic-mobile-nav"
                        aria-label="Mobile navigation"
                        initial={{
                            opacity: 0,
                            y: reducedMotion ? 0 : -15
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >

                        {links.map((link, index) => (

                            <motion.a
                                key={link.href}
                                href={link.href}
                                className={
                                    active === link.href
                                        ? 'active'
                                        : ''
                                }
                                aria-current={
                                    active === link.href
                                        ? 'location'
                                        : undefined
                                }
                                onClick={navigate}
                                initial={{
                                    opacity: 0,
                                    x: reducedMotion ? 0 : -20
                                }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                    delay: reducedMotion
                                        ? 0
                                        : index * 0.08
                                }}
                            >

                                <span className="mobile-link-number">
                                    0{index + 1}
                                </span>

                                {link.label}

                                <ArrowUpRight size={20} />

                            </motion.a>

                        ))}

                    </motion.nav>

                )}

            </AnimatePresence>

        </motion.header>

    );
}