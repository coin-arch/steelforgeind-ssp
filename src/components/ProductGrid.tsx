import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaLink } from 'react-icons/fa';

const products = [
    { name: 'Alloy Steel', image: '/img/alloy-steel-forging.jpg', link: '#' },
    { name: 'Aluminium Alloys', image: '/img/aluminium-alloy-forging.jpg', link: '#' },
    { name: 'Carbon Steel', image: '/img/carbon-steel-forging.jpg', link: '#' },
    { name: 'Copper Alloys', image: '/img/copper-alloy-forging.jpg', link: '#' },
    { name: 'Stainless Steel', image: '/img/stainless-steel-forging.jpg', link: '#' },
    { name: 'Nickel Alloys', image: '/img/nickel-alloy-forging.jpg', link: '#' },
    { name: 'Tool Steel', image: '/img/tool-steel-forging.jpg', link: '#' },
    { name: 'Titanium Alloys', image: '/img/titanium-alloy-forging.jpg', link: '#' },
];

const ProductGrid = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-[#071c2e]">Our Products</h2>
                    <div className="w-16 h-1 bg-[#7f3939] mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <div key={index} className="group">
                            <div className="relative overflow-hidden rounded-lg shadow-lg aspect-[4/3]">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-[#7f3939]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Link href={product.link} className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#7f3939] hover:bg-[#071c2e] hover:text-white transition-colors">
                                        <FaLink />
                                    </Link>
                                </div>
                            </div>
                            <h3 className="text-center mt-4 font-bold text-lg text-[#071c2e] group-hover:text-[#7f3939] transition-colors">
                                <Link href={product.link}>{product.name}</Link>
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
