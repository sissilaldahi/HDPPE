
import { useState } from 'react';
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useSpring,
    useTransform,
    useReducedMotion
} from 'motion/react';

import { ArrowUpRight } from 'lucide-react';

const products = [
    {
        id: '01',
        name: 'Safety & Workwear',
        category: 'Safety',
        label: 'INDUSTRIAL PROTECTION',
        image: '/images/safety.webp',
        description: 'Protective equipment for demanding working environments.'
    },
    {
        id: '02',
        name: 'Automotive Spare Parts',
        category: 'Automotive',
        label: 'AUTOMOTIVE SOLUTIONS',
        image: '/images/spare-parts.webp',
        description: 'Reliable components for vehicle maintenance and performance.'
    },
    {
        id: '03',
        name: 'Performance Tires',
        category: 'Automotive',
        label: 'BUILT FOR THE ROAD',
        image: '/images/tires.webp',
        description: 'Tire solutions for everyday roads and challenging terrain.'
    },
    {
        id: '04',
        name: 'Batteries',
        category: 'Industrial',
        label: 'POWER SOLUTIONS',
        image: '/images/batteries.webp',
        description: 'Dependable power for automotive and industrial applications.'
    },
    {
        id: '05',
        name: 'Lubricants',
        category: 'Automotive',
        label: 'ENGINE PERFORMANCE',
        image: '/images/lubricants.webp',
        description: 'Lubrication solutions for engines and industrial equipment.'
    },
    {
        id: '06',
        name: 'Generator Filters',
        category: 'Industrial',
        label: 'INDUSTRIAL ESSENTIALS',
        image: '/images/filters.webp',
        description: 'Filtration solutions for generator maintenance.'
    }
];

const filters = [
    'All Products',
    'Safety',
    'Automotive',
    'Industrial'
];

function ProductCard({ product, index }) {
    const reducedMotion = useReducedMotion();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, {
        stiffness: 150,
        damping: 20
    });

    const smoothY = useSpring(mouseY, {
        stiffness: 150,
        damping: 20
    });

    const rotateX = useTransform(
        smoothY,
        [-0.5, 0.5],
        [7, -7]
    );

    const rotateY = useTransform(
        smoothX,
        [-0.5, 0.5],
        [-7, 7]
    );

    const imageX = useTransform(
        smoothX,
        [-0.5, 0.5],
        [-15, 15]
    );

    const imageY = useTransform(
        smoothY,
        [-0.5, 0.5],
        [-12, 12]
    );

    function handleMouseMove(event) {
        if (reducedMotion) return;

        const rect =
            event.currentTarget.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width;

        const y =
            (event.clientY - rect.top) / rect.height;

        mouseX.set(x - 0.5);
        mouseY.set(y - 0.5);

        event.currentTarget.style.setProperty(
            '--mouse-x',
            `${x * 100}%`
        );

        event.currentTarget.style.setProperty(
            '--mouse-y',
            `${y * 100}%`
        );
    }

    function handleMouseLeave() {
        mouseX.set(0);
        mouseY.set(0);
    }

    return (
        <motion.div
            layout={!reducedMotion}
            className="product-card-wrapper"
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 65 }
            }
            whileInView={{
                opacity: 1,
                y: 0
            }}
            exit={{
                opacity: 0,
                scale: reducedMotion ? 1 : 0.9
            }}
            viewport={{
                once: true,
                amount: 0.15
            }}
            transition={{
                duration: reducedMotion ? 0 : 0.65,
                delay: reducedMotion ? 0 : (index % 3) * 0.12
            }}
        >
            <motion.article
                className="premium-product-card"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX: reducedMotion ? 0 : rotateX,
                    rotateY: reducedMotion ? 0 : rotateY
                }}
            >
                <div className="product-spotlight" />

                <div className="premium-product-image">

                    <motion.img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        style={{
                            x: reducedMotion ? 0 : imageX,
                            y: reducedMotion ? 0 : imageY
                        }}
                    />

                    <span className="premium-product-number">
                        {product.id}
                    </span>

                    <div className="product-image-overlay" />

                    <span className="product-image-badge">
                        {product.category}
                    </span>
                </div>

                <div className="premium-product-info">

                    <span className="premium-product-label">
                        {product.label}
                    </span>

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <a
                        className="premium-product-link"
                        href={`mailto:hdppe.beyond@gmail.com?subject=${encodeURIComponent(
                            product.name + ' Inquiry'
                        )}`}
                    >
                        <span>Request a Quote</span>

                        <span className="premium-product-arrow">
                            <ArrowUpRight size={22} />
                        </span>
                    </a>
                </div>

                <div className="product-bottom-line" />

            </motion.article>
        </motion.div>
    );
}

export default function Products() {
    const [activeFilter, setActiveFilter] =
        useState('All Products');

    const reducedMotion = useReducedMotion();

    const filteredProducts =
        activeFilter === 'All Products'
            ? products
            : products.filter(
                product =>
                    product.category === activeFilter
            );

    return (
        <section
            className="premium-products"
            id="catalog"
        >
            <div className="products-background-grid" />

            <div className="products-watermark">
                HDPPE
            </div>

            <div className="premium-products-container">

                <motion.div
                    className="premium-section-eyebrow"
                    initial={
                        reducedMotion
                            ? false
                            : { opacity: 0, x: -40 }
                    }
                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.7 }}
                >
                    <span />
                    EXPLORE OUR COLLECTION
                </motion.div>

                <motion.div
    className="premium-products-heading"
    initial={reducedMotion ? false : "hidden"}
    whileInView="visible"
    viewport={{ once: true, amount: 0.15 }}
>
    <div className="products-title">

        <div className="heading-mask">
            <motion.h2
                variants={{
                    hidden: { y: "110%" },
                    visible: { y: 0 }
                }}
                transition={{
                    duration: reducedMotion ? 0 : 0.9,
                    ease: [0.22, 1, 0.36, 1]
                }}
            >
                BUILT FOR INDUSTRY.
            </motion.h2>
        </div>

        <div className="heading-mask">
            <motion.h2
                className="yellow-heading"
                variants={{
                    hidden: { y: "110%" },
                    visible: { y: 0 }
                }}
                transition={{
                    duration: reducedMotion ? 0 : 0.9,
                    delay: reducedMotion ? 0 : 0.15,
                    ease: [0.22, 1, 0.36, 1]
                }}
            >
                READY FOR ANYTHING.
            </motion.h2>
        </div>

    </div>

    <motion.p
        variants={{
            hidden: { opacity: 0, y: 25 },
            visible: { opacity: 1, y: 0 }
        }}
        transition={{
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.2
        }}
    >
        Discover our range of safety,
        automotive and industrial supplies.
        Quality and reliability in every
        category.
    </motion.p>

</motion.div>
                <div className="premium-product-filters">

                    {filters.map(filter => (
                        <button
                            key={filter}
                            type="button"
                            aria-pressed={activeFilter === filter}
                            className={
                                activeFilter === filter
                                    ? 'product-filter active'
                                    : 'product-filter'
                            }
                            onClick={() =>
                                setActiveFilter(filter)
                            }
                        >
                            {activeFilter === filter && (
                                <motion.span
                                    layoutId={
                                        reducedMotion
                                            ? undefined
                                            : 'active-filter'
                                    }
                                    className="filter-background"
                                    transition={{
                                        type: 'spring',
                                        stiffness: 350,
                                        damping: 30
                                    }}
                                />
                            )}

                            <span className="filter-text">
                                {filter}
                            </span>
                        </button>
                    ))}

                    <span className="product-result-count">
                        {String(filteredProducts.length)
                            .padStart(2, '0')} CATEGORIES
                    </span>
                </div>

                <motion.div
                    layout={!reducedMotion}
                    className="premium-products-grid"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map(
                            (product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    index={index}
                                />
                            )
                        )}
                    </AnimatePresence>
                </motion.div>

            </div>
        </section>
    );
}
