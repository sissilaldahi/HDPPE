
import { Head } from '@inertiajs/react';

import Navbar from '../Components/Navbar';
import Hero from '../Components/Hero';
import TireJourney from '../Components/TireJourney';
import Products from '../Components/Products';

import '../../css/home.css';
import '../../css/products.css';
import About from '../Components/About';
import Footer from '../Components/Footer';

export default function Home() {
    return (
        <>
            <Head title="Home | HDPPE and Beyond" />

            <Navbar />

            <main>
                <TireJourney>
                    <Hero />
                </TireJourney>

                <Products />
            </main>

            <About />
            <Footer />
        </>
    );
}
