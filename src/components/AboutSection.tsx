import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const AboutSection = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Content */}
                    <div className="flex-1">
                        <span className="text-[#7f3939] font-bold uppercase tracking-widest text-sm mb-2 block">
                            Why we are the best
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-[#071c2e] mb-6 leading-tight">
                            We have <span className="text-[#7f3939]">25 years</span> experience & We provide best solution for growing your business
                        </h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Metal Ministry Inc. is a leading ISO 9001-2015 Manufacturer & Stockholder of Below products in grades of Stainless Steel, Duplex & Super duplex Steel, Nickel alloys, Copper Alloys, Titanium alloys, Aluminium alloys, Carbon & Alloy steels, Tool Steels & Other Aerospace and Marine grades such as PH series Steel, MO series Steel, Mumetal, Invar & Kovar, Maraging Steels etc.
                        </p>
                        <Link href="#" className="inline-block bg-[#071c2e] text-white px-8 py-3 font-semibold uppercase tracking-wider hover:bg-[#7f3939] transition-colors">
                            Read More
                        </Link>
                    </div>

                    {/* Image */}
                    <div className="flex-1">
                        <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-xl">
                            <Image
                                src="/img/111.jpg"
                                alt="About Us"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
