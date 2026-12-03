
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function TireProductCard({ imageRef }) {
    return (
        <motion.article
            className="tire-product-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
        >
            <div className="tire-product-image" ref={imageRef}>
                <span className="product-tag">
                    FEATURED PRODUCT
                </span>
                <span className="product-image-caption">
                    360° PRODUCT VIEW
                </span>
            </div>

            <div className="tire-product-info">
                <span className="product-category">
                    AUTOMOTIVE / TIRES
                </span>

                <h3>All-Terrain Performance Tire</h3>

                <p>
                    Built for demanding roads and reliable
                    performance. Explore our automotive
                    tire solutions.
                </p>

                <div className="product-benefits">
                    <span>
                        <CheckCircle2 size={16} />
                        Rugged tread design
                    </span>
                    <span>
                        <CheckCircle2 size={16} />
                        Off-road styling
                    </span>
                </div>

                <a
                    className="product-quote-button"
                    href="mailto:hdppe.beyond@gmail.com?subject=Tire%20Product%20Inquiry"
                >
                    Request a Quote
                    <ArrowUpRight size={18} />
                </a>
            </div>
        </motion.article>
    );
}
