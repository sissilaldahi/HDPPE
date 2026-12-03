
import { useRef } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion
} from 'motion/react';

import { ArrowUpRight, ArrowDown } from 'lucide-react';

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: 'easeOut'
        }
    }
};

export default function Hero() {
    const sectionRef = useRef(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end end']
    });

    // Fade the hero text gradually during scrolling
    const textOpacity = useTransform(
        scrollYProgress,
        [0, 0.65, 0.95],
        [1, 1, 0.25]
    );

    // Move text slightly to the left
    const textX = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -100]
    );

    return (
        <section
            className="hero-scroll-section"
            ref={sectionRef}
            id="home"
        >
            <div className="hero hero-sticky">

                <div className="hero-grid" />
                <div className="hero-glow" />

                <motion.div
                    className="hero-content"
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    style={{
                        opacity: reducedMotion ? 1 : textOpacity,
                        x: reducedMotion ? 0 : textX
                    }}
                >
                    <motion.div
                        className="hero-eyebrow"
                        variants={item}
                    >
                        <span className="eyebrow-line" />
                        YOUR PARTNER IN INDUSTRIAL EXCELLENCE
                    </motion.div>

                    <motion.h1 variants={item}>
                        BUILT FOR
                        <br />
                        <span>SAFETY.</span>
                        <br />
                        DRIVEN BY
                        <br />
                        <span>QUALITY.</span>
                    </motion.h1>

                    <motion.p variants={item}>
                        Reliable safety equipment, automotive
                        supplies, tires, batteries and industrial
                        essentials — serving businesses across
                        Sierra Leone.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        variants={item}
                    >
                        <a
                            href="#products"
                            className="primary-button"
                        >
                            Explore Products
                            <ArrowUpRight size={19} />
                        </a>

                        <a
                            href="#about"
                            className="secondary-button"
                        >
                            Discover Our Company
                        </a>
                    </motion.div>
                </motion.div>

              <div className="hero-visual">
             <div className="tire-glow" />
             </div>

                <a className="hero-scroll" href="#products">
                    <ArrowDown size={17} />
                    SCROLL TO EXPLORE
                </a>

            </div>
        </section>
    );
}
