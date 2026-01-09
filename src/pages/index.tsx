import React from 'react';
import HeaderGenZ from '@/components/HeaderGenZ';
import HeroSliderGenZ from '@/components/HeroSliderGenZ';
import AboutGenZ from '@/components/AboutGenZ';
import ProductGenZ from '@/components/ProductGenZ';
import ContactGenZ from '@/components/ContactGenZ';
import FooterGenZ from '@/components/FooterGenZ';

/**
 * Main Home Page (Pages Router)
 * This is the primary entry point for the steel forge industrial website.
 */
export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            <HeaderGenZ />
            <HeroSliderGenZ />
            <AboutGenZ />
            <ProductGenZ />
            <ContactGenZ />
            <FooterGenZ />
        </main>
    );
}
