import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import HeaderGenZ from '@/components/HeaderGenZ';
import FooterGenZ from '@/components/FooterGenZ';

interface Post {
    title: string;
    content: string;
    structured_content: any[];
    meta_title: string;
    meta_description: string;
    keywords: string[];
    slug: string;
}

const ProductPage = () => {
    const router = useRouter();
    const { slug } = router.query;
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;

        const fetchPost = async () => {
            const { data, error } = await supabase
                .from('post')
                .select('*')
                .eq('slug', slug)
                .single();

            if (data) {
                setPost(data);
            }
            setLoading(false);
        };

        fetchPost();
    }, [slug]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-12 h-12 border-4 border-[#ff4d4d] border-t-transparent rounded-full"
                />
            </div>
        );
    }

    if (!post) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-white text-[#071c2e]">
                <h1 className="text-4xl font-bold uppercase mb-4">Product Not Found</h1>
                <p className="mb-8 opacity-70">The product you are looking for does not exist or has been moved.</p>
                <button
                    onClick={() => router.push('/')}
                    className="px-8 py-3 bg-[#ff4d4d] text-white font-bold uppercase tracking-widest hover:bg-[#632c2c] transition-colors"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    const displayTitle = post.title.split('|')[0].trim();
    // Using page_hd.jpg as the primary banner background as seen in original templates
    const bannerImage = '/img/page_hd.jpg';

    return (
        <div className="font-sans antialiased text-[#333] bg-white">
            <Head>
                <title>{post.meta_title || post.title}</title>
                <meta name="description" content={post.meta_description} />
                <meta name="keywords" content={post.keywords?.join(', ')} />
            </Head>

            <HeaderGenZ />

            <main>
                {/* Refined Banner Section with Breadcrumbs */}
                <section className="relative h-[55vh] min-h-[400px] w-full mt-0 overflow-hidden flex items-center">
                    <Image
                        src={bannerImage}
                        alt="Product Banner"
                        fill
                        className="object-cover"
                        priority
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/img/hero-forge-1.png';
                        }}
                    />
                    <div className="absolute inset-0 bg-[#071c2e]/70"></div>

                    <div className="container mx-auto px-6 relative z-10 pt-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center md:text-left"
                        >
                            <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
                                {displayTitle}
                            </h1>

                            {/* Breadcrumbs: Home --> Product --> ProductName */}
                            <nav className="flex items-center justify-center md:justify-start gap-3 text-white/80 text-xs md:text-sm font-bold uppercase tracking-[0.2em]">
                                <Link href="/" className="hover:text-[#ff4d4d] transition-colors">Home</Link>
                                <span className="text-[#ff4d4d]">--&gt;</span>
                                <Link href="/#products" className="hover:text-[#ff4d4d] transition-colors">Product</Link>
                                <span className="text-[#ff4d4d]">--&gt;</span>
                                <span className="text-white">{displayTitle}</span>
                            </nav>
                        </motion.div>
                    </div>
                </section>

                {/* Main Content Area */}
                <section className="py-16 md:py-20 lg:py-24">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                            {/* Left Column: Content (8) */}
                            <div className="lg:col-span-8">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="prose-plain"
                                >
                                    {post.structured_content ? (
                                        post.structured_content.map((item, idx) => {
                                            // Insert dynamic product images in the "middle" (after 3rd item or first few paragraphs)
                                            const showImagesHere = idx === 2;

                                            const elements = [];

                                            if (item.type === 'heading') {
                                                const Tag = `h${item.level}` as keyof React.JSX.IntrinsicElements;
                                                elements.push(
                                                    <motion.div
                                                        key={`h-${idx}`}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        viewport={{ once: true }}
                                                        className="mt-12 mb-6"
                                                    >
                                                        <Tag className="font-bold uppercase text-[#071c2e]" style={{ fontSize: item.level === 1 ? '1.5rem' : item.level === 2 ? '1.35rem' : '1.15rem' }}>
                                                            {item.text}
                                                        </Tag>
                                                        <div className="w-12 h-1 bg-[#ff4d4d] mt-2"></div>
                                                    </motion.div>
                                                );
                                            } else if (item.type === 'paragraph') {
                                                elements.push(
                                                    <motion.p
                                                        key={`p-${idx}`}
                                                        initial={{ opacity: 0 }}
                                                        whileInView={{ opacity: 1 }}
                                                        viewport={{ once: true }}
                                                        className="text-base leading-relaxed text-gray-700 mb-6 text-justify last:mb-0"
                                                    >
                                                        {item.text}
                                                    </motion.p>
                                                );
                                            } else if (item.type === 'image') {
                                                elements.push(
                                                    <motion.div
                                                        key={`img-${idx}`}
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        viewport={{ once: true }}
                                                        className="my-10 overflow-hidden rounded-2xl shadow-sm border border-orange-100"
                                                    >
                                                        <img
                                                            src={item.src}
                                                            alt={item.alt || displayTitle}
                                                            className="w-full h-auto object-cover"
                                                            onError={(e) => {
                                                                const target = e.target as HTMLImageElement;
                                                                target.style.display = 'none';
                                                            }}
                                                        />
                                                    </motion.div>
                                                );
                                            } else if (item.type === 'table') {
                                                elements.push(
                                                    <motion.div
                                                        key={`tbl-${idx}`}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        whileInView={{ opacity: 1, y: 0 }}
                                                        viewport={{ once: true }}
                                                        className="my-10 overflow-x-auto table-container shadow-[0_5px_20px_rgba(255,77,77,0.05)]"
                                                        dangerouslySetInnerHTML={{ __html: item.html }}
                                                    />
                                                );
                                            }

                                            // If this is the middle point, insert the featured product images
                                            if (showImagesHere) {
                                                elements.push(
                                                    <motion.div
                                                        key="featured-images"
                                                        initial={{ opacity: 0, y: 20 }}
                                                        whileInView={{ opacity: 1, y: 0 }}
                                                        viewport={{ once: true }}
                                                        className="my-12 grid grid-cols-1 md:grid-cols-2 gap-6"
                                                    >
                                                        <div className="relative aspect-[4/3] group overflow-hidden rounded-2xl border-2 border-[#ff4d4d]/10 shadow-sm">
                                                            <Image
                                                                src={`/img/${post.slug}.jpg`}
                                                                alt={displayTitle}
                                                                fill
                                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                                onError={(e) => {
                                                                    const target = e.target as HTMLImageElement;
                                                                    target.style.display = 'none';
                                                                }}
                                                            />
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                                                        </div>
                                                        <div className="relative aspect-[4/3] group overflow-hidden rounded-2xl border-2 border-[#ff4d4d]/10 shadow-sm">
                                                            <Image
                                                                src={`/img/${post.slug.replace('-forging-manufacturer', '-forged-fittings-manufacturer')}.jpg`}
                                                                alt={`${displayTitle} Fittings`}
                                                                fill
                                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                                onError={(e) => {
                                                                    const target = e.target as HTMLImageElement;
                                                                    target.style.display = 'none';
                                                                }}
                                                            />
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                                                        </div>
                                                    </motion.div>
                                                );
                                            }

                                            return elements;
                                        })
                                    ) : (
                                        <div
                                            className="text-base leading-relaxed text-gray-700 text-justify"
                                            dangerouslySetInnerHTML={{ __html: post.content }}
                                        />
                                    )}
                                </motion.div>
                            </div>

                            {/* Right Column: Sidebar (4) */}
                            <div className="lg:col-span-4">
                                <aside className="sticky top-32 space-y-10">
                                    {/* Sidebar Box 1 */}
                                    <div className="bg-[#071c2e] p-8 text-white relative overflow-hidden group">
                                        <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#ff4d4d] opacity-10 translate-x-8 translate-y-8 rotate-45 transform group-hover:scale-150 transition-transform duration-500"></div>
                                        <h3 className="text-xl font-bold uppercase mb-6 relative z-10">Get a Quote</h3>
                                        <div className="space-y-6 relative z-10">
                                            <div className="flex items-center gap-4 transition-transform hover:translate-x-1">
                                                <i className="fa fa-envelope text-[#ff4d4d]" />
                                                <span className="text-sm font-medium">enquiry@metalministry.in</span>
                                            </div>
                                            <div className="flex items-center gap-4 transition-transform hover:translate-x-1">
                                                <i className="fa fa-phone text-[#ff4d4d]" />
                                                <span className="text-sm font-medium">+91-9892171042</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => router.push('/contactus')}
                                            className="w-full mt-8 py-4 bg-[#ff4d4d] hover:bg-white hover:text-[#071c2e] text-white font-black uppercase text-xs tracking-widest transition-all shadow-lg"
                                        >
                                            Send Enquiry
                                        </button>
                                    </div>

                                    {/* Sidebar Box 2 */}
                                    <div className="p-8 border-2 border-gray-50 bg-white">
                                        <h4 className="text-sm font-bold uppercase mb-6 text-[#071c2e] flex items-center gap-2">
                                            <span className="w-1 h-4 bg-[#ff4d4d]"></span> Quality Standards
                                        </h4>
                                        <p className="text-xs text-gray-500 leading-relaxed font-medium uppercase tracking-widest">
                                            Our products meet ASTM / ASME / DIN / EN specifications. We are an ISO 9001:2015 Registered Company.
                                        </p>
                                    </div>
                                </aside>
                            </div>

                        </div>
                    </div>
                </section>
            </main>

            <FooterGenZ />

            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
                
                body {
                    font-family: 'Poppins', sans-serif;
                    color: #333;
                }

                /* Table Styling - Sharp and Clear with Orange Theme */
                .table-container table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    border: 1px solid #ff4d4d;
                }
                .table-container thead, .table-container th {
                    background: #ff4d4d;
                    color: white;
                    text-align: left;
                    padding: 1rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border: 1px solid #ff4d4d;
                }
                .table-container td {
                    padding: 0.85rem 1rem;
                    border: 1px solid #ff4d4d;
                    color: #444;
                    font-weight: 400;
                }
                .table-container tr:nth-child(even) {
                    background-color: #f9fafb;
                }
                .table-container tr:hover td {
                    background: #fdfdfd;
                    color: #000;
                }

                /* Custom Typography adjustments */
                .prose-plain {
                    font-size: 1rem;
                }
                
                /* Animation for smooth page entrance */
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default ProductPage;
