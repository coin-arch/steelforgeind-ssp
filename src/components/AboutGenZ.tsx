'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const AboutGenZ = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-50px" });

    return (
        <section ref={containerRef} id="about" className="relative h-auto lg:min-h-screen flex items-center py-16 lg:py-20 bg-white text-[#071c2e] overflow-visible">
            {/* Background Texture/Gradient */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#f8f8f8] to-transparent opacity-100 z-0 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full z-10"
                    >
                        <div className="relative h-[250px] sm:h-[400px] md:h-[500px] w-full rounded-sm shadow-2xl overflow-hidden">
                            <Image
                                src="/img/111.jpg"
                                alt="About Us"
                                fill
                                priority
                                className="object-cover transition-transform duration-700 md:grayscale md:hover:grayscale-0 hover:scale-105"
                            />
                            {/* Overlay Accent */}
                            <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : {}}
                            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                            className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-[#ff4d4d] text-white p-6 md:p-10 rounded-sm shadow-xl hidden md:block"
                        >
                            <p className="text-3xl md:text-5xl font-black leading-none">25+</p>
                            <p className="text-[10px] md:text-base font-medium uppercase mt-1 md:mt-2">Years of<br />Legacy</p>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="flex flex-col gap-6 md:gap-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <span className="text-[#ff4d4d] font-black uppercase text-base mb-4 block">
                                Who We Are
                            </span>
                            <h2 className="text-4xl md:text-7xl font-black text-[#071c2e] leading-[0.9] mb-6 md:mb-8">
                                FORGING THE <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#071c2e] to-gray-400">IMPOSSIBLE</span>
                            </h2>
                            <p className="text-base text-gray-700 leading-relaxed border-l-2 border-[#ff4d4d] pl-4 md:pl-6 font-medium">
                                Metal Ministry Inc. is a leading <strong className="text-[#071c2e]">ISO 9001-2015</strong> Manufacturer & Stockholder, redefining industrial standards with precision-engineered alloys for the aerospace, marine, and defense sectors.
                            </p>
                        </motion.div>

                        {/* Features Grid */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.6 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
                        >
                            {['Aerospace Grade', 'Custom Forging', 'Global Export', 'ISO Certified'].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 md:gap-4 group cursor-pointer">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-black/5 rounded-full flex items-center justify-center text-[#ff4d4d] group-hover:bg-[#ff4d4d] group-hover:text-white transition-all duration-300">
                                        <FaCheckCircle className="text-base md:text-xl" />
                                    </div>
                                    <span className="font-medium uppercase text-base text-gray-700 group-hover:text-black transition-colors">{item}</span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.8 }}
                        >
                            <Link href="#contact" className="group inline-flex items-center gap-4 bg-[#071c2e] text-white px-8 py-4 md:px-12 md:py-5 font-black uppercase tracking-widest hover:bg-[#ff4d4d] hover:text-white transition-all duration-300 text-sm md:text-base">
                                Discover More
                                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutGenZ;
