'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import HeaderGenZ from '@/components/HeaderGenZ';
import FooterGenZ from '@/components/FooterGenZ';
import { FaChevronRight, FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const ContactUsPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        company: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for contacting Metal Ministry Inc. We will get back to you soon!');
        // In a real app, you'd send this to an API
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.3 }
        }
    } as const;

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    } as const;

    return (
        <div className="min-h-screen bg-white font-sans text-[#071c2e]">
            <HeaderGenZ />

            <main>
                {/* Cinematic Banner */}
                <section className="relative h-[50vh] flex items-center justify-center bg-[#071c2e] overflow-hidden">
                    <div className="absolute inset-0">
                        <Image
                            src="/img/hero-genz-1.png"
                            alt="Contact Banner"
                            fill
                            className="object-cover opacity-50 transition-transform duration-[10s] hover:scale-110"
                            priority
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#071c2e]/60 via-transparent to-[#071c2e]"></div>

                    <div className="container mx-auto px-10 md:px-24 pt-20 relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-4">
                                Contact <span className="text-[#ff4d4d]">Us</span>
                            </h1>
                            <div className="flex items-center justify-center gap-4 text-white/80 font-medium uppercase text-base">
                                <Link href="/" className="hover:text-[#ff4d4d] transition-colors">Home</Link>
                                <FaChevronRight className="text-[10px] text-[#ff4d4d]" />
                                <span className="text-[#ff4d4d]">Connect</span>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="py-24 bg-white relative overflow-hidden">
                    {/* Decorative Background Element */}
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#ff4d4d]/5 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#071c2e]/5 rounded-full blur-3xl"></div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

                            {/* Left Side: Contact Information */}
                            <motion.div
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex flex-col justify-center"
                            >
                                <motion.div variants={itemVariants} className="mb-12">
                                    <span className="text-[#ff4d4d] font-black uppercase tracking-[0.2em] text-sm mb-4 block">
                                        Get In Touch
                                    </span>
                                    <h2 className="text-4xl md:text-6xl font-black leading-[0.9] mb-8">
                                        READY TO <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#071c2e] to-gray-400">FORGE AHEAD?</span>
                                    </h2>
                                    <p className="text-base font-medium text-gray-700 leading-relaxed border-l-4 border-[#ff4d4d] pl-6 max-w-lg">
                                        Whether you have a specific project in mind or just want to learn more about our forging capabilities, our expert engineering team is here to help.
                                    </p>
                                </motion.div>

                                <div className="grid grid-cols-1 gap-8">
                                    {/* Office */}
                                    <motion.div variants={itemVariants} className="flex gap-6 group">
                                        <div className="w-14 h-14 bg-[#071c2e] text-[#ff4d4d] rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#ff4d4d] group-hover:text-white transition-all duration-300">
                                            <FaMapMarkerAlt className="text-2xl" />
                                        </div>
                                        <div>
                                            <h4 className="font-black uppercase text-sm mb-2 tracking-widest text-gray-400">Our Office</h4>
                                            <p className="text-base font-medium text-gray-700">
                                                517, Prasad Chambers, Tata Road No. 2, <br />
                                                Opera House, Mumbai - 400004.
                                            </p>
                                        </div>
                                    </motion.div>

                                    {/* Phone */}
                                    <motion.div variants={itemVariants} className="flex gap-6 group">
                                        <div className="w-14 h-14 bg-[#071c2e] text-[#ff4d4d] rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#ff4d4d] group-hover:text-white transition-all duration-300">
                                            <FaPhone className="text-2xl" />
                                        </div>
                                        <div>
                                            <h4 className="font-black uppercase text-sm mb-2 tracking-widest text-gray-400">Call Us</h4>
                                            <p className="text-base font-medium text-gray-700">+91-9892171042</p>
                                        </div>
                                    </motion.div>

                                    {/* Emails */}
                                    <motion.div variants={itemVariants} className="flex gap-6 group">
                                        <div className="w-14 h-14 bg-[#071c2e] text-[#ff4d4d] rounded-sm flex items-center justify-center shrink-0 group-hover:bg-[#ff4d4d] group-hover:text-white transition-all duration-300">
                                            <FaEnvelope className="text-2xl" />
                                        </div>
                                        <div>
                                            <h4 className="font-black uppercase text-sm mb-2 tracking-widest text-gray-400">Email Us</h4>
                                            <p className="text-base font-medium text-gray-700">
                                                enquiry@metalministry.in <br />
                                                info@metalministry.in
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Right Side: Modern Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="bg-[#071c2e] p-10 md:p-16 rounded-sm text-white relative flex flex-col justify-center overflow-hidden shadow-2xl"
                            >
                                {/* Carbon fiber texture overlay */}
                                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

                                <h3 className="text-2xl md:text-3xl font-black uppercase mb-10 flex items-center gap-6 relative z-10">
                                    <span className="w-12 h-1 bg-[#ff4d4d]"></span>
                                    Get a Quote
                                </h3>

                                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="mobile"
                                                required
                                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Company</label>
                                            <input
                                                type="text"
                                                name="company"
                                                required
                                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                                        <textarea
                                            name="message"
                                            rows={4}
                                            required
                                            className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base resize-none"
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-[#ff4d4d] text-white py-5 font-black uppercase tracking-widest hover:bg-white hover:text-[#071c2e] transition-all duration-300 flex items-center justify-center gap-4 group"
                                    >
                                        Send Request
                                        <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Map Section */}
                <section className="h-[500px] w-full bg-gray-100 grayscale hover:grayscale-0 transition-all duration-1000 grayscale-[0.8]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.4803296727428!2d72.81508401454053!3d18.954382860710325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xed55a33c6bbf15f9!2sShreeji+Chambers!5e0!3m2!1sen!2sin!4v1543224015240"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </section>
            </main>

            <FooterGenZ />
        </div>
    );
};

export default ContactUsPage;
