'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

const ContactGenZ = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Form submitted! (This is a demo)');
    };

    return (
        <section id="contact" className="py-20 bg-black text-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row bg-[#111] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] mx-2 md:mx-0">

                    {/* Image Side (Left) */}
                    <div className="lg:w-1/2 relative min-h-[300px] md:min-h-[400px] lg:min-h-full">
                        <Image
                            src="/img/hero-genz-1.png" // Using one of the generated hero images
                            alt="Contact Us"
                            fill
                            className="object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-8 md:p-12">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <h2 className="text-3xl md:text-6xl font-black uppercase mb-4 md:mb-6 leading-none">
                                    Let's <br />
                                    <span className="text-[#ff4d4d]">Forge</span> <br />
                                    Ahead
                                </h2>
                                <p className="text-gray-400 text-base max-w-md border-l-4 border-[#ff4d4d] pl-4 md:pl-6 font-medium">
                                    Ready to elevate your industrial capabilities? Reach out to our engineering team today.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Form Side (Right) */}
                    <div className="lg:w-1/2 p-8 md:p-12 lg:p-20 bg-[#0a0a0a]">
                        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-widest mb-8 md:mb-10 flex items-center gap-4">
                            <span className="w-8 h-1 md:w-12 md:h-1 bg-[#ff4d4d]"></span>
                            Get a Quote
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                <div className="group">
                                    <label className="block text-base font-medium uppercase text-gray-500 mb-2 group-focus-within:text-[#ff4d4d] transition-colors">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-800 text-white pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-base font-medium uppercase text-gray-500 mb-2 group-focus-within:text-[#ff4d4d] transition-colors">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-800 text-white pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                <div className="group">
                                    <label className="block text-base font-medium uppercase text-gray-500 mb-2 group-focus-within:text-[#ff4d4d] transition-colors">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-800 text-white pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base"
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="group">
                                    <label className="block text-base font-medium uppercase text-gray-500 mb-2 group-focus-within:text-[#ff4d4d] transition-colors">Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        required
                                        className="w-full bg-transparent border-b-2 border-gray-800 text-white pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-bold text-base md:text-lg"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label className="block text-base font-medium uppercase text-gray-500 mb-2 group-focus-within:text-[#ff4d4d] transition-colors">Message</label>
                                <textarea
                                    name="message"
                                    rows={4}
                                    required
                                    className="w-full bg-transparent border-b-2 border-gray-800 text-white pb-2 focus:outline-none focus:border-[#ff4d4d] transition-colors font-medium text-base resize-none"
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#ff4d4d] text-white font-medium uppercase py-4 md:py-5 hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(255,77,77,0.5)] flex items-center justify-center gap-4 group text-base"
                            >
                                Send Request
                                <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactGenZ;
