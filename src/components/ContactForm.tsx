'use client';

import React, { useState } from 'react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        securityCode: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Add real submission logic here
        alert('Form submitted! (This is a demo)');
    };

    return (
        <section id="contact" className="py-20 relative bg-cover bg-fixed" style={{ backgroundImage: "url('/img/slide3.jpg')" }}>
            {/* Note: slide3.jpg wasn't explicitly checked but assumed from context or I'll use a gray bg fallback if image missing */}
            <div className="absolute inset-0 bg-[#071c2e]/90"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto bg-white rounded-lg p-8 md:p-12 shadow-2xl">
                    <h2 className="text-3xl font-bold text-[#071c2e] mb-2 text-center">Get Quote</h2>
                    <p className="text-center text-gray-500 mb-8">Available 24/7 for your specific requirements</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#7f3939]"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#7f3939]"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#7f3939]"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Company</label>
                                <input
                                    type="text"
                                    name="company"
                                    required
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#7f3939]"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                            <textarea
                                name="message"
                                rows={4}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-[#7f3939]"
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#7f3939] text-white font-bold py-3 px-6 rounded hover:bg-[#632c2c] transition-colors uppercase tracking-widest"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
