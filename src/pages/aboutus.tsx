'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import HeaderGenZ from '@/components/HeaderGenZ';
import FooterGenZ from '@/components/FooterGenZ';
import Link from 'next/link';
import { FaChevronRight } from 'react-icons/fa';

const AboutUsPage = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-white font-sans">
            <HeaderGenZ />

            <main>
                <div className="bg-white overflow-hidden pb-20">
                    {/* Simple but Aesthetic Hero */}
                    <section className="relative h-[50vh] flex flex-col justify-center bg-[#071c2e]">
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="/img/hero-genz-1.png"
                                alt="Industrial Banner"
                                fill
                                className="object-cover opacity-30"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                        <div className="container mx-auto px-10 md:px-24 pt-20 relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="max-w-4xl mx-auto text-center"
                            >
                                <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">
                                    About <span className="text-[#ff4d4d]">Us</span>
                                </h1>
                                <div className="flex items-center justify-center gap-4 mt-4 text-gray-400 font-medium uppercase text-base">
                                    <Link href="/" className="text-white hover:text-[#ff4d4d] cursor-pointer">Home</Link>
                                    <FaChevronRight className="text-[10px] text-[#ff4d4d]" />
                                    <span className="text-white">About Us</span>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Core Ported Content */}
                    {/* Core Ported Content with Premium Aesthetic */}
                    <section className="py-24 relative overflow-hidden">
                        {/* Background Decor */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff4d4d]/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#071c2e]/5 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>

                        <div className="container mx-auto px-6">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-100px" }}
                                >
                                    <motion.p
                                        variants={itemVariants}
                                        className="text-base text-gray-700 leading-relaxed text-justify mb-10 font-medium border-l-4 border-[#ff4d4d] pl-6"
                                    >
                                        Metal Ministry Inc. is a leading ISO 9001-2015 Manufacturer & Stockholder of Aerospace and Marine grade alloys. We specialize in Stainless Steel, Duplex & Super duplex Steel, Nickel alloys, Copper Alloys, Titanium alloys, Aluminium alloys, Carbon & Alloy steels, Tool Steels & Other Aerospace and Marine grades.
                                    </motion.p>

                                    <motion.h3 variants={itemVariants} className="text-3xl font-black uppercase mb-8 tracking-tight text-[#071c2e] flex items-center gap-4">
                                        What We Manufacture?
                                        <div className="h-1 flex-1 bg-gray-100"></div>
                                    </motion.h3>
                                    <motion.ul variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                                        {[
                                            'Pipe Fittings', 'Instrumentation Fittings', 'Flanges & Fasteners',
                                            'Valves', 'Gaskets', 'Refractory Anchors', 'Pharma Fittings',
                                            'SS Railing & Accessories', 'Forged & Precision CNC components'
                                        ].map((item) => (
                                            <motion.li
                                                key={item}
                                                variants={itemVariants}
                                                whileHover={{ x: 5 }}
                                                className="flex items-center gap-3 text-gray-700 font-medium text-base uppercase group"
                                            >
                                                <div className="w-2 h-2 rounded-sm bg-[#ff4d4d] group-hover:rotate-45 transition-transform"></div>
                                                {item}
                                            </motion.li>
                                        ))}
                                    </motion.ul>

                                    <motion.h3 variants={itemVariants} className="text-3xl font-black uppercase mb-8 tracking-tight text-[#071c2e] flex items-center gap-4">
                                        What We Stock?
                                        <div className="h-1 flex-1 bg-gray-100"></div>
                                    </motion.h3>
                                    <motion.ul variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {[
                                            'Strips, Sheets, Plates & Coils', 'Seamless & Welded Pipes',
                                            'Capillary pipes & Tubing\'s', 'Round, Hex, Square Bars',
                                            'Angles & Channels'
                                        ].map((item) => (
                                            <motion.li
                                                key={item}
                                                variants={itemVariants}
                                                whileHover={{ x: 5 }}
                                                className="flex items-center gap-3 text-gray-700 font-medium text-base uppercase group"
                                            >
                                                <div className="w-2 h-2 rounded-sm bg-[#ff4d4d] group-hover:rotate-45 transition-transform"></div>
                                                {item}
                                            </motion.li>
                                        ))}
                                    </motion.ul>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="relative"
                                >
                                    {/* Abstract background shapes */}
                                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ff4d4d] rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse"></div>

                                    <motion.div
                                        animate={{ y: [0, -15, 0] }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                        className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(7,28,46,0.25)] border-[12px] border-white group"
                                    >
                                        <Image
                                            src="/img/hero-genz-3.png"
                                            alt="Cinematic Industrial Forging"
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#071c2e]/60 via-transparent to-transparent opacity-60"></div>
                                        <div className="absolute bottom-10 left-10 text-white">
                                            <div className="h-1 w-12 bg-[#ff4d4d] mb-4"></div>
                                            <p className="text-2xl font-black uppercase tracking-tighter leading-none">Unrivaled <br />Precision</p>
                                        </div>
                                    </motion.div>

                                    {/* Stats overlay */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: 0.5, type: 'spring' }}
                                        className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl hidden md:block"
                                    >
                                        <p className="text-5xl font-black text-[#071c2e] mb-1">25+</p>
                                        <p className="text-base font-medium text-gray-700 uppercase leading-none">Years of <br />Experience</p>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </section>

                    {/* Grades Section Refined */}
                    <section className="py-24 bg-[#071c2e] text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                        <div className="container mx-auto px-6 relative z-10">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-5xl font-black uppercase mb-16 text-center leading-tight tracking-tighter"
                            >
                                Industrial <span className="text-[#ff4d4d]">Grade</span> <br />Specialization
                            </motion.h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[
                                    { title: 'Nickel Alloys', content: '200 & 201, 400, k500, 600, 601, 625, 617, 718, 738, x750, 800/800HT, 825, 945' },
                                    { title: 'Hastelloy', content: 'C 276, C 22, C 2000, B 2, B 3, G 30 & X' },
                                    { title: 'Titanium', content: 'Grades 1, 2, 3, 5 & 7' },
                                    { title: 'Marine Aluminium', content: '2024, 2017, 5083, 5086, 5052, 5754, 6061, 6082, 6063, 7050, 7075' },
                                    { title: 'Stainless Steel', content: '304, 310, 316, 316 L, 317L, 321, 347, 17-7PH, 17-4PH, 15-5PH, Nimonic 75 & 80' },
                                    { title: 'Exotics & Special', content: 'Maraging 250/300/350, Tantalum, Niobium, Invar, Kovar, MuMetal, Nickel silver' }
                                ].map((grade, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        whileHover={{ y: -10 }}
                                        className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-[#ff4d4d]/50 transition-all hover:bg-white/10"
                                    >
                                        <h4 className="text-[#ff4d4d] font-black uppercase text-base mb-4">{grade.title}</h4>
                                        <p className="text-gray-200 font-medium leading-relaxed">{grade.content}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Fabricated Manufacturing Jobs Port */}
                    <section className="py-12">
                        <div className="container mx-auto px-6">
                            <h3 className="text-3xl font-black uppercase mb-8">Fabricated Manufacturing Jobs</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="grid grid-cols-1 gap-2">
                                    {[
                                        'Piping components / Instrumentation fittings',
                                        'Aerospace & Defence Forged Components',
                                        'Precision Discs / Tubes / Rivets / springs',
                                        'Manifold valves / Ball valves',
                                        'Sheet metal components',
                                        'Metal / Jacketed / Spiral wound Gaskets',
                                        'High-Performance Spray Nozzles',
                                        'CNC, VMC or Lathe machined components',
                                        'Stainless Steel Tanks as per Drawings',
                                        'SS Utensils like Bowls, Thali as per requirements'
                                    ].map((job, idx) => (
                                        <motion.div
                                            key={job}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-[#071c2e] group transition-colors text-gray-700"
                                        >
                                            <span className="text-gray-300 font-medium group-hover:text-[#ff4d4d]">{idx + 1}</span>
                                            <span className="font-medium uppercase text-base group-hover:text-white transition-colors">{job}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="bg-[#071c2e] p-8 rounded-[40px] text-white flex flex-col justify-center">
                                    <h4 className="text-3xl font-black uppercase mb-6 leading-tight">One Stop Solution for <br /> <span className="text-[#ff4d4d]">Metal Needs</span></h4>
                                    <p className="opacity-70 leading-relaxed mb-8 text-base font-medium">We deliver your organizational requirements to your doorstep with our best products and after-sales services.</p>
                                    <div className="w-12 h-1 bg-[#ff4d4d]"></div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <FooterGenZ />
        </div>
    );
};

export default AboutUsPage;
