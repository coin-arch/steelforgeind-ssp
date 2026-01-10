import React from 'react';
import HeroSliderGenZ from '@/components/HeroSliderGenZ';
import AboutGenZ from '@/components/AboutGenZ';
import ProductGenZ from '@/components/ProductGenZ';
import ContactGenZ from '@/components/ContactGenZ';

/**
 * Main Home Page (Pages Router)
 * This is the primary entry point for the steel forge industrial website.
 */
export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            <HeroSliderGenZ />
            <AboutGenZ />
            <ProductGenZ />
            <ContactGenZ />
        </main>
    );
}
