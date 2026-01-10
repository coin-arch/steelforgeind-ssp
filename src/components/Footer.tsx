'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaPhone } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-20">

                    {/* Brand Section */}
                    <div className="flex flex-col gap-6 md:gap-8">
                        <Link href="/" className="inline-block">
                            <Image
                                src="/img/header-logo.png"
                                alt="Metal Ministry Inc."
                                width={180}
                                height={50}
                                className="brightness-0 invert object-contain"
                            />
                        </Link>
                        <p className="text-gray-400 text-base leading-relaxed max-w-xs font-medium">
                            Leading industrial excellence for over 25 years. We forge the components that power global aerospace, marine, and defense sectors with unrivaled precision.
                        </p>
                        <div className="flex gap-4">
                            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, idx) => (
                                <Link
                                    key={idx}
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#ff4d4d] hover:text-white hover:border-[#ff4d4d] transition-all duration-300"
                                >
                                    <Icon size={14} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest mb-6 md:mb-10 flex items-center gap-4">
                            <span className="w-8 md:w-10 h-1 bg-[#ff4d4d]"></span>
                            Quick Links
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                            {['About Us', 'Our Products', 'Data Sheets', 'Contact'].map((item, idx) => (
                                <li key={idx}>
                                    <Link
                                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                                        className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 font-medium uppercase text-base"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products Grid */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest mb-6 md:mb-10 flex items-center gap-4">
                            <span className="w-8 md:w-10 h-1 bg-[#ff4d4d]"></span>
                            Materials
                        </h3>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3 md:gap-y-4 text-sm font-bold uppercase tracking-widest text-gray-400">
                            {['Alloy Steel', 'Aluminium', 'Carbon Steel', 'Copper', 'Stainless', 'Nickel', 'Tool Steel', 'Titanium'].map((item, idx) => (
                                <Link key={idx} href="#" className="hover:text-white transition-colors">{item}</Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest mb-6 md:mb-10 flex items-center gap-4">
                            <span className="w-8 md:w-10 h-1 bg-[#ff4d4d]"></span>
                            Connect
                        </h3>
                        <ul className="space-y-4 md:space-y-6">
                            <li className="flex gap-4 group">
                                <FaMapMarkerAlt className="text-[#ff4d4d] shrink-0 mt-1" />
                                <span className="text-base text-gray-400 group-hover:text-white transition-colors font-medium">517, Prasad Chambers, Opera House, Mumbai - 400004.</span>
                            </li>
                            <li className="flex gap-4 group">
                                <FaEnvelope className="text-[#ff4d4d] shrink-0 mt-1" />
                                <a href="mailto:enquiry@metalministry.in" className="text-base text-gray-400 group-hover:text-white transition-colors font-medium">enquiry@metalministry.in</a>
                            </li>
                            <li className="flex gap-4 group">
                                <FaWhatsapp className="text-[#ff4d4d] shrink-0 mt-1" />
                                <span className="text-base text-gray-400 group-hover:text-white transition-colors font-medium">+91-9892171042</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-center md:text-left">
                    <p className="text-base font-medium uppercase text-gray-600">
                        © 2026 METAL MINISTRY INC. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-4 md:gap-8 text-base font-medium uppercase text-gray-600">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>

            {/* WhatsApp Float - Modernized */}
            <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 group">
                <a
                    href="https://wa.link/opxi2l"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block w-12 h-12 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 text-white"
                >
                    <FaWhatsapp className="text-xl md:text-2xl" />
                    {/* Pulsing Effect */}
                    <span className="absolute inset-0 rounded-full border-4 border-[#25D366] animate-ping opacity-20 scale-125"></span>
                </a>
            </div>
        </footer>
    );
};

export default Footer;
