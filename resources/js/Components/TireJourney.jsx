
import { useEffect, useRef, useState } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useReducedMotion
} from 'motion/react';

import Tire3D from './Tire3D';
import TireProductCard from './TireProductCard';

export default function TireJourney({ children }) {
    const heroTarget = useRef(null);
    const cardTarget = useRef(null);
    const journeyRef = useRef(null);
    const progressRef = useRef(0);

    const [positions, setPositions] = useState(null);
    const reducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: journeyRef,
        offset: ['start start', 'end end']
    });

    useEffect(() => {
        const updatePositions = () => {
            if (!heroTarget.current || !cardTarget.current) {
                return;
            }

            const hero = heroTarget.current.getBoundingClientRect();
            const card = cardTarget.current.getBoundingClientRect();

            setPositions({
                hero: {
                    x: hero.left,
                    y: hero.top + window.scrollY,
                    width: hero.width,
                    height: hero.height
                },
                card: {
                    x: card.left,
                    y: card.top + window.scrollY,
                    width: card.width,
                    height: card.height
                }
            });
        };

        updatePositions();

        const observer = new ResizeObserver(updatePositions);
        if (heroTarget.current) observer.observe(heroTarget.current);
        if (cardTarget.current) observer.observe(cardTarget.current);

        window.addEventListener('resize', updatePositions);

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updatePositions);
        };
    }, []);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', value => {
            progressRef.current = value;
        });

        return unsubscribe;
    }, [scrollYProgress]);

    const transition = useTransform(
        scrollYProgress,
        [0.15, 0.75],
        [0, 1],
        { clamp: true }
    );

    const interpolate = (from, to) =>
        useTransform(transition, [0, 1], [from, to]);

    // Measurements are calculated in page coordinates
    const start = positions?.hero;
    const end = positions?.card;

    const x = interpolate(start?.x ?? 0, end?.x ?? 0);
    const y = interpolate(start?.y ?? 0, end?.y ?? 0);
    const width = interpolate(start?.width ?? 450, end?.width ?? 450);
    const height = interpolate(start?.height ?? 450, end?.height ?? 450);

    return (
        <div ref={journeyRef} className="tire-journey">
            <div className="tire-journey-hero">
                {children}
                <div
                    ref={heroTarget}
                    className="tire-journey-start"
                />
            </div>

            <section className="products-preview" id="products">
                <div className="products-preview-inner">
                    <span className="section-eyebrow">
                        HDPPE AND BEYOND
                    </span>
                    <h2>
                        ENGINEERED FOR
                        <br />
                        <span>EVERY CHALLENGE.</span>
                    </h2>
                    <p>
                        Discover our selection of automotive
                        and industrial products.
                    </p>
                </div>

                <TireProductCard imageRef={cardTarget} />
            </section>

            {positions && (
                <motion.div
                    className="journey-tire-overlay"
                    style={{
                        x: reducedMotion ? start.x : x,
                        y: reducedMotion ? start.y : y,
                        width: reducedMotion ? start.width : width,
                        height: reducedMotion ? start.height : height
                    }}
                >
                    <Tire3D
                        progress={progressRef}
                        reducedMotion={reducedMotion}
                    />
                </motion.div>
            )}
        </div>
    );
}
