
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaWhatsapp, FaEnvelope, FaChevronRight } from 'react-icons/fa';

import { getProductSidebarData, SiblingPost } from '@/lib/productHelpers';

interface ProductSidebarProps {
    currentSlug: string;
    initialSiblings?: SiblingPost[];
    initialCategoryName?: string;
}

const ProductSidebar: React.FC<ProductSidebarProps> = ({ currentSlug, initialSiblings, initialCategoryName }) => {
    const router = useRouter();
    const [siblings, setSiblings] = useState<SiblingPost[]>(initialSiblings || []);
    const [categoryName, setCategoryName] = useState(initialCategoryName || '');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    });

    useEffect(() => {
        // If we have initial data, skip the first fetch to stay fast
        if (initialSiblings && initialCategoryName) {
            setSiblings(initialSiblings);
            setCategoryName(initialCategoryName);
            return;
        }

        const fetchSiblings = async () => {
            const { catName, siblings: fetchedSiblings } = await getProductSidebarData(currentSlug);
            setCategoryName(catName);
            setSiblings(fetchedSiblings);
        };

        fetchSiblings();
    }, [currentSlug, initialSiblings, initialCategoryName]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your enquiry! Our team will contact you shortly.');
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    };

    return (
        <aside className="space-y-10">
            {/* Category Links Widget */}
            <div className="bg-white border-2 border-gray-50 shadow-sm overflow-hidden">
                <div className="bg-[#071c2e] p-6">
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-[#ff4d4d]"></span>
                        {categoryName}
                    </h3>
                </div>
                <div>
                    <ul className="divide-y divide-gray-50">
                        {siblings.length > 0 ? siblings.map((item) => (
                            <li key={item.slug}>
                                <Link
                                    href={`/products/${item.slug}`}
                                    className="group flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-sm font-bold text-gray-600 group-hover:text-[#ff4d4d] uppercase tracking-tight transition-colors">
                                        {item.title
                                            .replace(new RegExp(`${categoryName}`, 'i'), '')
                                            .replace(/Forging/gi, '')
                                            .replace(/Manufacturer/gi, '')
                                            .replace(/UNS [A-Z0-9]+/gi, '')
                                            .replace(/\|/g, '')
                                            .trim()
                                            || item.title.split('|')[0]}
                                    </span>
                                    <FaChevronRight className="text-gray-300 group-hover:text-[#ff4d4d] group-hover:translate-x-1 transition-all text-xs" />
                                </Link>
                            </li>
                        )) : (
                            <li className="p-4 text-xs text-gray-400 italic">No other grades found</li>
                        )}
                    </ul>
                </div>
            </div>

            {/* Quote Form Widget */}
            <div className="bg-[#071c2e] p-8 text-white relative overflow-hidden group rounded-3xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff4d4d] opacity-5 -translate-y-16 translate-x-16 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

                <h3 className="text-2xl font-black uppercase mb-8 relative z-10 leading-none">
                    Get Quick <br />
                    <span className="text-[#ff4d4d]">Quote</span>
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <div>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            required
                            value={formData.name}
                            className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-sm focus:border-[#ff4d4d] focus:outline-none transition-colors placeholder:text-white/30"
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            value={formData.email}
                            className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-sm focus:border-[#ff4d4d] focus:outline-none transition-colors placeholder:text-white/30"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone"
                            required
                            value={formData.phone}
                            className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-sm focus:border-[#ff4d4d] focus:outline-none transition-colors placeholder:text-white/30"
                            onChange={handleChange}
                        />
                        <input
                            type="text"
                            name="company"
                            placeholder="Company"
                            required
                            value={formData.company}
                            className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-sm focus:border-[#ff4d4d] focus:outline-none transition-colors placeholder:text-white/30"
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <textarea
                            name="message"
                            placeholder="Message"
                            rows={3}
                            required
                            value={formData.message}
                            className="w-full bg-white/5 border-b border-white/20 px-0 py-3 text-sm focus:border-[#ff4d4d] focus:outline-none transition-colors placeholder:text-white/30 resize-none"
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-4 group bg-[#ff4d4d] hover:bg-white text-white hover:text-[#071c2e] font-black uppercase text-xs tracking-[0.2em] py-5 transition-all flex items-center justify-center gap-3"
                    >
                        Send enquiry
                        <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </button>
                </form>

                <div className="mt-10 pt-10 border-t border-white/10 space-y-4">
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#ff4d4d] group-hover:border-[#ff4d4d] transition-all">
                            <FaWhatsapp className="text-sm" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Call Us</p>
                            <p className="text-sm font-bold">+91-9892171042</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#ff4d4d] group-hover:border-[#ff4d4d] transition-all">
                            <FaEnvelope className="text-sm" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Email Us</p>
                            <p className="text-sm font-bold">enquiry@metalministry.in</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default ProductSidebar;
