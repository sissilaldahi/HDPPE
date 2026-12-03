
import { useRef } from 'react';

import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion
} from 'motion/react';

import {
    Mail,
    Camera,
    MapPin,
    ArrowUpRight,
    ArrowUp
} from 'lucide-react';

import '../../css/footer.css';

export default function Footer() {

    const footerRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ['start end', 'end end']
    });

    const watermarkX = useTransform(
        scrollYProgress,
        [0, 1],
        [-100, 0]
    );

    const reveal = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: 'easeOut'
            }
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'instant' : 'smooth'
        });
    };

    return (
        <footer
            className="hdppe-footer"
            id="contact"
            ref={footerRef}
        >
            <div className="footer-background-grid" />

            <motion.div
                className="footer-watermark"
                aria-hidden="true"
                style={{
                    x: reducedMotion ? 0 : watermarkX
                }}
            >
                HDPPE
            </motion.div>

            <div className="footer-container">

                <motion.div
                    className="footer-main"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                    initial={reducedMotion ? false : 'hidden'}
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.1
                    }}
                >

                    <motion.div
                        className="footer-brand"
                        variants={reveal}
                    >
                        <div className="footer-eyebrow">
                            <span />
                            LET'S CONNECT
                        </div>

                        <h2>
                            BUILT ON TRUST.
                            <br />
                            <span>DRIVEN BY QUALITY.</span>
                        </h2>

                        <p>
                            Your partner in industrial excellence.
                            Delivering safety, performance and
                            reliability across Sierra Leone.
                        </p>

                        <a href="#home" className="footer-logo">
                            <img
                                src="/images/hdppe-logo.png"
                                alt="HDPPE and Beyond"
                            />
                        </a>

                    </motion.div>

                    <motion.div
                        className="footer-contact"
                        variants={reveal}
                    >
                        <h3>GET IN TOUCH</h3>

                        <a
                            href="mailto:hdppe.beyond@gmail.com"
                            className="footer-contact-item"
                        >
                            <div className="footer-contact-icon">
                                <Mail size={21} />
                            </div>

                            <div className="footer-contact-text">
                                <small>EMAIL</small>
                                <span>
                                    hdppe.beyond@gmail.com
                                </span>
                            </div>

                            <ArrowUpRight
                                size={18}
                                className="footer-link-arrow"
                            />
                        </a>

                        <a
                            href="https://www.instagram.com/hdppe.and.beyond/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-contact-item"
                        >
                            <div className="footer-contact-icon">
                                <Camera size={21} />
                            </div>

                            <div className="footer-contact-text">
                                <small>INSTAGRAM</small>
                                <span>@hdppe.and.beyond</span>
                            </div>

                            <ArrowUpRight
                                size={18}
                                className="footer-link-arrow"
                            />
                        </a>

                        <div className="footer-contact-item">
                            <div className="footer-contact-icon">
                                <MapPin size={21} />
                            </div>

                            <div className="footer-contact-text">
                                <small>LOCATION</small>
                                <span>
                                    6C Freetown Road, Lumley
                                </span>
                                <span>Sierra Leone</span>
                            </div>
                        </div>

                    </motion.div>

                </motion.div>

                <div className="footer-navigation">

                    <nav aria-label="Footer navigation">
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#products">Products</a>
                    </nav>

                    <button
                        type="button"
                        className="footer-back-top"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                    >
                        <ArrowUp size={22} />
                    </button>

                </div>

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} HDPPE and Beyond.
                        All rights reserved.
                    </p>

                    <div className="footer-country">
                        <span />
                        SIERRA LEONE
                    </div>

                </div>

            </div>
        </footer>
    );
}
