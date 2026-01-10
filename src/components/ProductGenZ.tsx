'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const products = [
    { name: 'Alloy Steel', image: '/img/alloy-steel-forging.jpg', link: '/products/alloy-steel-2515-forging-manufacturer' },
    { name: 'Aluminium Alloys', image: '/img/aluminium-alloy-forging.jpg', link: '/products/aluminium-alloys-1100-forging-manufacturer' },
    { name: 'Carbon Steel', image: '/img/carbon-steel-forging.jpg', link: '/products/carbon-steel-1005-forging-manufacturer' },
    { name: 'Copper Alloys', image: '/img/copper-alloy-forging.jpg', link: '/products/copper-alloys-c613-forging-manufacturer' },
    { name: 'Stainless Steel', image: '/img/stainless-steel-forging.jpg', link: '/products/stainless-steel-302-forging-manufacturer' },
    { name: 'Nickel Alloys', image: '/img/nickel-alloy-forging.jpg', link: '/products/custom-450-forging-manufacturer' },
    { name: 'Tool Steel', image: '/img/tool-steel-forging.jpg', link: '/products/tool-steel-a2-manufacturer' },
    { name: 'Titanium Alloys', image: '/img/titanium-alloy-forging.jpg', link: '/products/titanium-alloys-4al-3mo-1v-forging-manufacturer' },
];

const ProductGenZ = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-50px" });

    return (
        <section ref={containerRef} id="products" className="py-32 bg-gray-50 text-[#071c2e] overflow-hidden">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="mb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-[#071c2e] uppercase mb-4">
                            OUR PRODUCTS
                        </h2>
                        <div className="w-24 h-1 bg-[#ff4d4d] mx-auto"></div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group text-center"
                        >
                            <Link href={product.link} className="flex flex-col items-center group">
                                {/* Circular Image Container */}
                                <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 group-hover:shadow-[0_20px_40px_rgba(255,77,77,0.2)] group-hover:scale-105">
                                    <div className="absolute inset-0 bg-gray-200">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-[#ff4d4d]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <FaArrowRight className="text-white text-3xl -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="mt-6 font-black uppercase text-base group-hover:text-[#ff4d4d] transition-colors duration-300">
                                    {product.name}
                                </h3>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-20 text-center"
                >
                    <Link href="#contact" className="inline-block border-b-2 border-[#071c2e] pb-1 text-[#071c2e] font-medium uppercase text-base hover:text-[#ff4d4d] hover:border-[#ff4d4d] transition-colors">
                        View Full Catalog
                    </Link>
                </motion.div>

            </div>
        </section>
    );
};

export default ProductGenZ;
