'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaFacebook, FaTwitter, FaGoogle, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

// ... imports ...

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/aboutus' },
    {
        name: 'Products',
        href: '#products',
        dropdown: [
            { name: 'Alloy Steel', href: '/products/alloy-steel-2515-forging-manufacturer' },
            { name: 'Aluminium Alloys', href: '/products/aluminium-alloys-1100-forging-manufacturer' },
            { name: 'Carbon Steel', href: '/products/carbon-steel-1005-forging-manufacturer' },
            { name: 'Copper Alloys', href: '/products/copper-alloys-c613-forging-manufacturer' },
            { name: 'Stainless Steel', href: '/products/stainless-steel-302-forging-manufacturer' },
            { name: 'Nickel Alloys', href: '/products/custom-450-forging-manufacturer' },
            { name: 'Tool Steel', href: '/products/tool-steel-a2-manufacturer' },
            { name: 'Titanium Alloys', href: '/products/titanium-alloys-4al-3mo-1v-forging-manufacturer' }
        ]
    },
    {
        name: 'Data Sheet',
        href: '#datasheet',
        dropdown: [
            { name: 'Alloy & Stainless Steels', href: '/datasheets/alloy-and-stainless-steel-forge-manufacturer' },
            { name: 'Aluminium Alloys', href: '/datasheets/aluminium-alloys-forging-manufacturer' },
            { name: 'Magnesium Alloys', href: '/datasheets/magnesium-alloys-forging-manufacturer' },
            { name: 'Copper Alloys', href: '/datasheets/copper-alloy-steel-forge-manufacturer' },
            { name: 'Electronic alloys', href: '/datasheets/electronic-alloys-forge-manufacturer' },
            { name: 'Nickel Alloys', href: '/datasheets/nickel-alloy-forge-manufacturer' },
            { name: 'Titanium Alloys', href: '/datasheets/titanium-alloy-manufacturer' },
            { name: 'AMS', href: '/datasheets/ams-spec' },
            { name: 'ASTM', href: '/datasheets/astm-spec' },
            { name: 'BMS', href: '/datasheets/bms-spec' },
            { name: 'MIL', href: '/datasheets/military-and-defense' },
            { name: 'MISC', href: '/datasheets/misc-spec' },
            { name: 'QQA', href: '/datasheets/qqa-spec' }
        ]
    },
    { name: 'Contact Us', href: '/contactus' },
];

const RevealLink = ({ text, scrolled }: { text: string; scrolled: boolean }) => {
    return (
        <span className="relative inline-block">
            {/* Base Text */}
            <span className={`block ${scrolled ? 'text-[#071c2e]' : 'text-white'} transition-colors duration-300`}>
                {text}
            </span>
            {/* Reveal Overlay */}
            <span className="absolute top-0 left-0 w-0 overflow-hidden whitespace-nowrap text-[#ff4d4d] transition-[width] duration-500 ease-out group-hover:w-full">
                {text}
            </span>
        </span>
    );
};

const HeaderGenZ = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed top-0 w-full z-50 font-sans transition-all duration-300">
            {/* Top Bar - Disappears on Scroll */}
            <AnimatePresence>
                {!scrolled && (
                    <motion.div
                        initial={{ height: 40, opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-black/20 backdrop-blur-sm border-b border-white/10 text-white text-xs overflow-hidden"
                    >
                        <div className="container mx-auto px-6 h-full flex flex-col md:flex-row justify-between items-center py-2 md:py-0">
                            <div className="flex space-x-6">
                                <a href="mailto:enquiry@metalministry.in" className="flex items-center space-x-2 hover:text-[#ff4d4d] transition-colors">
                                    <FaEnvelope /> <span>enquiry@metalministry.in</span>
                                </a>
                                <div className="flex items-center space-x-2">
                                    <FaPhone /> <span>+91-9892171042</span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4 hidden md:flex">
                                <span className="uppercase tracking-widest opacity-70 text-[10px]">Follow Us</span>
                                <div className="flex space-x-3">
                                    <a href="#" className="hover:text-[#ff4d4d] transition-transform hover:scale-110"><FaFacebook /></a>
                                    <a href="#" className="hover:text-[#ff4d4d] transition-transform hover:scale-110"><FaTwitter /></a>
                                    <a href="#" className="hover:text-[#ff4d4d] transition-transform hover:scale-110"><FaGoogle /></a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Navbar */}
            <div className={`transition-all duration-500 ease-in-out ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-2xl py-2' : 'bg-transparent py-4'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">

                    {/* Logo */}
                    <Link href="/" className="shrink-0 block relative z-50">
                        <div className="relative w-48 h-12 md:w-80 md:h-20 transition-all duration-300">
                            <Image
                                src="/img/header-logo.png"
                                alt="Metal Ministry Logo"
                                fill
                                className={`object-contain transition-all duration-300 ${!scrolled ? 'brightness-0 invert' : ''}`}
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <ul className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <li
                                    key={link.name}
                                    className="relative group h-full py-2"
                                    onMouseEnter={() => setHoveredLink(link.name)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                >
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-1 font-medium uppercase text-base"
                                    >
                                        <RevealLink text={link.name} scrolled={scrolled} />
                                        {link.dropdown && <FaChevronDown className={`text-[10px] ml-1 transition-transform duration-300 group-hover:rotate-180 ${scrolled ? 'group-hover:text-[#ff4d4d]' : 'group-hover:text-[#ff4d4d] text-white'}`} />}
                                    </Link>

                                    {/* Dropdown Menu */}
                                    {link.dropdown && (
                                        <AnimatePresence>
                                            {hoveredLink === link.name && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 15 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute top-full -left-4 bg-white border-t-2 border-[#ff4d4d] min-w-[240px] shadow-2xl rounded-b-lg overflow-hidden py-2"
                                                >
                                                    {link.dropdown.map((item) => {
                                                        const name = typeof item === 'string' ? item : item.name;
                                                        const href = typeof item === 'string' ? '#' : item.href;
                                                        return (
                                                            <Link
                                                                key={name}
                                                                href={href}
                                                                className="block px-6 py-3 text-base text-gray-600 hover:text-white hover:bg-[#ff4d4d] transition-colors uppercase border-b border-gray-50 last:border-0 font-medium"
                                                            >
                                                                {name}
                                                            </Link>
                                                        );
                                                    })}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {/* Action Button */}
                        <Link
                            href="#contact"
                            className="text-base font-medium uppercase px-8 py-3.5 rounded-sm transition-all shadow-lg hover:shadow-xl bg-[#ff4d4d] hover:bg-[#632c2c] text-white"
                        >
                            Enquiry
                        </Link>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsOpen(true)}
                        className={`lg:hidden text-2xl transition-colors ${scrolled ? 'text-[#071c2e]' : 'text-white'}`}
                    >
                        <FaBars />
                    </button>

                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed inset-0 bg-[#071c2e] z-[60] flex flex-col text-white"
                    >
                        <div className="p-6 flex justify-between items-center border-b border-white/10">
                            <div className="relative w-48 h-12">
                                <Image src="/img/header-logo.png" alt="Logo" fill className="object-contain brightness-0 invert" />
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-2xl text-white">
                                <FaTimes />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8">
                            <ul className="flex flex-col gap-6">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            onClick={() => !link.dropdown && setIsOpen(false)}
                                            className="text-xl font-bold uppercase block mb-3 text-white/90 hover:text-white"
                                        >
                                            {link.name}
                                        </Link>
                                        {link.dropdown && (
                                            <div className="pl-4 border-l-2 border-white/20 flex flex-col gap-3">
                                                {link.dropdown.map(item => {
                                                    const name = typeof item === 'string' ? item : item.name;
                                                    const href = typeof item === 'string' ? '#' : item.href;
                                                    return (
                                                        <Link
                                                            key={name}
                                                            href={href}
                                                            onClick={() => setIsOpen(false)}
                                                            className="text-base text-gray-400 hover:text-white font-medium"
                                                        >
                                                            {name}
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8">
                                <Link href="#contact" className="block w-full text-center bg-white text-[#071c2e] py-4 font-black uppercase rounded-sm tracking-widest">
                                    Get Quote
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default HeaderGenZ;
