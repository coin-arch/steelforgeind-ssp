import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-[#0f2438] text-gray-300">
            {/* Main Footer */}
            <div className="py-16 border-b border-gray-700">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* About Widget */}
                        <div>
                            <Link href="/" className="block mb-6">
                                <Image
                                    src="/img/metal-ministry-logo-footer.png"
                                    alt="Metal Ministry Inc."
                                    width={200}
                                    height={60}
                                    className="h-auto w-auto brightness-0 invert"
                                />
                            </Link>
                            <p className="leading-relaxed text-sm">
                                Metal Ministry Inc., Mumbai, Is constantly engaged in the manufacturing and supply along with ready stock of Ferrous & Non Ferrous metal in Pipes, Pipe Fittings.
                            </p>
                        </div>

                        {/* Products Widget */}
                        <div>
                            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-lg border-b-2 border-[#7f3939] inline-block pb-1">Our Products</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <ul className="space-y-2">
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Alloy Steel</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Aluminium Alloys</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Carbon Steel</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Copper Alloys</Link></li>
                                </ul>
                                <ul className="space-y-2">
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Stainless Steel</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Nickel Alloys</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Tool Steel</Link></li>
                                    <li><Link href="#" className="hover:text-[#7f3939] transition-colors">Titanium Alloys</Link></li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact Widget */}
                        <div>
                            <h3 className="text-white font-bold uppercase tracking-wider mb-6 text-lg border-b-2 border-[#7f3939] inline-block pb-1">Contact Us</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start space-x-4">
                                    <div className="mt-1 text-[#7f3939]"><FaMapMarkerAlt /></div>
                                    <span className="text-sm">517, Prasad Chambers, Tata Road No. 2, Opera House, Mumbai - 400004.</span>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <div className="text-[#7f3939]"><FaEnvelope /></div>
                                    <a href="mailto:enquiry@metalministry.in" className="text-sm hover:text-white transition-colors">enquiry@metalministry.in</a>
                                </li>
                                <li className="flex items-center space-x-4">
                                    <div className="text-[#7f3939]"><FaPhone /></div>
                                    <span className="text-sm">+91-9892171042</span>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="bg-[#071c2e] py-6">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs">
                    <p>2019 © Copyright Metal Ministry Inc. | All rights Reserved</p>
                    <div className="mt-2 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>

            {/* WhatsApp Float */}
            <div className="fixed bottom-6 right-6 z-50">
                <a href="https://wa.link/opxi2l" target="_blank" rel="noopener noreferrer" className="block w-14 h-14 relative hover:scale-110 transition-transform">
                    <Image src="/img/wp.png" alt="WhatsApp" fill className="object-contain" />
                </a>
            </div>
        </footer>
    );
};

export default Footer;
