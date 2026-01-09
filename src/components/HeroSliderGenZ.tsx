'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const slides = [
    {
        image: '/img/hero-genz-1.png',
        title: 'FORGING EXCELLENCE',
        subtitle: 'OF THE FUTURE',
        description: 'Precision robotic engineering meets industrial-grade durability to create components that withstand the most demanding environments.',
        accent: '#ff4d4d'
    },
    {
        image: '/img/hero-genz-2.png',
        title: 'MASSIVE INDUSTRIAL',
        subtitle: 'GLOBAL SCALE',
        description: 'Serving global industries with high-performance alloys, delivering custom solutions for aerospace and heavy machinery sectors.',
        accent: '#f9cb28'
    },
    {
        image: '/img/hero-genz-3.png',
        title: 'UNRIVALED PRECISION',
        subtitle: 'PREMIUM QUALITY',
        description: 'Every spark represents our unyielding dedication to perfection, ensuring every forged piece meets the highest international standards.',
        accent: '#3b82f6'
    },
];

const HeroSliderGenZ = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative h-screen min-h-[700px] w-full overflow-hidden bg-black font-sans">
            {/* Background Slider */}
            <AnimatePresence>
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src={slides[current].image}
                        alt={slides[current].title}
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
                </motion.div>
            </AnimatePresence>

            {/* Content Layer */}
            <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center pt-24 md:pt-40">
                <div className="max-w-4xl">
                    <AnimatePresence mode='wait'>
                        <div key={current} className="flex flex-col justify-center h-full pb-10 md:pb-20">
                            {/* Main Title - Plain and Simple */}
                            <motion.h1
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: 50, opacity: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="text-3xl md:text-6xl font-black tracking-tight text-white mb-2 leading-none"
                            >
                                {slides[current].title}
                            </motion.h1>

                            {/* Subtitle - Unified Color */}
                            <motion.h2
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: 50, opacity: 0 }}
                                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                                className="text-xl md:text-4xl font-bold tracking-wide uppercase mb-6 md:mb-8 text-white"
                            >
                                {slides[current].subtitle}
                            </motion.h2>

                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                exit={{ x: 50, opacity: 0 }}
                                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                className="flex flex-col items-start gap-6 md:gap-8"
                            >
                                <p className="text-base font-medium text-gray-300 max-w-2xl leading-relaxed border-l-4 pl-4 md:pl-6" style={{ borderColor: '#ff4d4d' }}>
                                    {slides[current].description}
                                </p>

                                <Link
                                    href="#products"
                                    className="group flex items-center gap-3 px-6 py-3 md:px-10 md:py-4 rounded-sm font-medium uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:brightness-110 text-base"
                                    style={{ backgroundColor: '#ff4d4d', color: '#fff' }}
                                >
                                    Explore Products
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </motion.div>
                        </div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation & Progress */}
            <div className="absolute bottom-16 right-6 md:bottom-10 md:right-10 z-20 flex flex-col items-end gap-4 md:gap-6">
                <div className="flex items-center gap-2 md:gap-4">
                    <button onClick={prevSlide} className="p-3 md:p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all text-sm md:text-base">
                        <FaChevronLeft />
                    </button>
                    <button onClick={nextSlide} className="p-3 md:p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all text-sm md:text-base">
                        <FaChevronRight />
                    </button>
                </div>
            </div>

            {/* Loading Bar */}
            <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full">
                <motion.div
                    key={current}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="h-full"
                    style={{ backgroundColor: '#ff4d4d' }}
                />
            </div>

        </div>
    );
};

export default HeroSliderGenZ;
