
import { useRef } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion
} from 'motion/react';

import {
    Target,
    Eye,
    ArrowUpRight,
    MapPin,
    ShieldCheck
} from 'lucide-react';

import '../../css/about.css';

export default function About() {

    const sectionRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start']
    });

    const imageY = useTransform(
        scrollYProgress,
        [0, 1],
        [-40, 40]
    );

    const reveal = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: 'easeOut'
            }
        }
    };

    const values = [
        {
            number: '01',
            icon: Target,
            title: 'Our Mission',
            description:
                'To deliver quality products providing safety, performance and value our customers can trust.'
        },
        {
            number: '02',
            icon: Eye,
            title: 'Our Vision',
            description:
                'To be the trusted leader known for quality, reliability and exceptional service to our clients.'
        }
    ];

    return (
        <section
            className="about-section"
            id="about"
            ref={sectionRef}
        >
            <div className="about-container">

                <div className="about-main">

                    <motion.div
    className="about-visual"
    initial={reducedMotion ? false : {
        opacity: 0.6,
        x: -40
    }}
    whileInView={{
        opacity: 1,
        x: 0
    }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{
        duration: 0.9,
        ease: 'easeOut'
    }}
>
                        <div className="about-image-frame">
                            <motion.img
                                src="/images/about-industrial.png"
                                alt="Illustration of industrial and automotive supplies"
                                style={{
                                    y: reducedMotion ? 0 : imageY
                                }}
                                loading="lazy"
                            />
                        </div>

                        <div className="about-image-caption">
                            <ShieldCheck size={24} />
                            <span>COMMITTED TO QUALITY</span>
                        </div>

                        <span className="about-image-index">
                            HDPPE / 01
                        </span>
                    </motion.div>

                    <motion.div
                        className="about-content"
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
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.div
                            className="about-eyebrow"
                            variants={reveal}
                        >
                            <span />
                            WHO WE ARE
                        </motion.div>

                        <motion.h2 variants={reveal}>
                            MORE THAN
                            <br />
                            A SUPPLIER.
                            <br />
                            <span>A PARTNER.</span>
                        </motion.h2>

                        <motion.p variants={reveal}>
                            HDPPE and Beyond is a trusted
                            supplier of high-quality safety
                            workwear, automotive spare parts,
                            tires, batteries, lubricants,
                            generator filters and much more.
                        </motion.p>

                        <motion.p variants={reveal}>
                            We are committed to delivering
                            reliable products that support
                            businesses and industries across
                            Sierra Leone.
                        </motion.p>

                        <motion.div
                            className="about-location"
                            variants={reveal}
                        >
                            <MapPin size={24} />

                            <div>
                                <strong>Based in Sierra Leone</strong>
                                <span>
                                    6C Freetown Road, Lumley
                                </span>
                            </div>
                        </motion.div>

                        <motion.a
                            href="#contact"
                            className="about-contact-button"
                            variants={reveal}
                        >
                            Connect With Us
                            <ArrowUpRight size={20} />
                        </motion.a>

                    </motion.div>
                </div>

                <div className="about-values">

                    {values.map((value, index) => {

                        const Icon = value.icon;

                        return (
                            <motion.article
                                key={value.number}
                                className="about-value-card"
                                initial={reducedMotion ? false : {
                                    opacity: 0,
                                    y: 50
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2
                                }}
                                transition={{
                                    duration: 0.7,
                                    delay: reducedMotion ? 0 : index * 0.2
                                }}
                            >
                                <span className="about-value-number">
                                    {value.number}
                                </span>

                                <div className="about-value-icon">
                                    <Icon size={32} strokeWidth={1.6} />
                                </div>

                                <h3>{value.title}</h3>

                                <p>{value.description}</p>

                                <div className="about-value-line" />

                            </motion.article>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
