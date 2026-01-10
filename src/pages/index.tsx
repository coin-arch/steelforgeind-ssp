import React from 'react';
import HeroSlider from '@/components/HeroSlider';
import About from '@/components/About';
import Product from '@/components/Product';
import Contact from '@/components/Contact';

/**
 * Main Home Page (Pages Router)
 * This is the primary entry point for the steel forge industrial website.
 */
export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            <HeroSlider />
            <About />
            <Product />
            <Contact />
        </main>
    );
}
