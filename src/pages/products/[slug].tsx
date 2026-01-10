import React from 'react';
import { GetStaticProps, GetStaticPaths } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import ProductSidebar from '@/components/ProductSidebar';
import { getProductSidebarData, SiblingPost } from '@/lib/productHelpers';

interface Post {
    title: string;
    content: string;
    structured_content: any[];
    meta_title: string;
    meta_description: string;
    keywords: string[];
    slug: string;
}

interface SidebarData {
    catName: string;
    siblings: SiblingPost[];
}

interface ProductPageProps {
    post: Post;
    sidebarData: SidebarData;
}

const ProductPage: React.FC<ProductPageProps> = ({ post, sidebarData }) => {
    const router = useRouter();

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

                            {/* Left Column: Content (9) */}
                            <motion.div
                                className="lg:col-span-9"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            >
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="prose-plain"
                                >
                                    {(() => {
                                        if (!post.structured_content) {
                                            return (
                                                <div
                                                    className="text-base leading-relaxed text-gray-700 text-justify"
                                                    dangerouslySetInnerHTML={{ __html: post.content }}
                                                />
                                            );
                                        }

                                        // Extract images to be used in the featured section
                                        const contentImages = post.structured_content.filter(item => item.type === 'image');
                                        const featuredImages = contentImages.slice(0, 2);
                                        const featuredImgSrcs = featuredImages.map(img => img.src);

                                        return post.structured_content.map((item, idx) => {
                                            // Insert dynamic product images in the "middle" (after 3rd item)
                                            // We'll show the "Featured" section here
                                            const showFeaturedSectionHere = idx === 2;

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
                                                        <Tag
                                                            className="font-bold uppercase text-[#071c2e]"
                                                            style={{ fontSize: item.level === 1 ? '1.5rem' : item.level === 2 ? '1.35rem' : '1.15rem' }}
                                                            dangerouslySetInnerHTML={{ __html: item.text }}
                                                        />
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
                                                        dangerouslySetInnerHTML={{ __html: item.text }}
                                                    />
                                                );
                                            } else if (item.type === 'image') {
                                                // Only render images in the content flow if they aren't already in the featured section
                                                if (!featuredImgSrcs.includes(item.src)) {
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
                                                }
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
                                            if (showFeaturedSectionHere) {
                                                elements.push(
                                                    <motion.div
                                                        key="featured-images"
                                                        initial={{ opacity: 0, y: 20 }}
                                                        whileInView={{ opacity: 1, y: 0 }}
                                                        viewport={{ once: true }}
                                                        className="my-12 grid grid-cols-1 md:grid-cols-2 gap-6"
                                                    >
                                                        {featuredImages.length > 0 ? (
                                                            featuredImages.map((img, fIdx) => (
                                                                <div key={`featured-${fIdx}`} className="relative aspect-[4/3] group overflow-hidden rounded-2xl border-2 border-[#ff4d4d]/10 shadow-sm">
                                                                    <Image
                                                                        src={img.src}
                                                                        alt={img.alt || displayTitle}
                                                                        fill
                                                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                                        onError={(e) => {
                                                                            const target = e.target as HTMLImageElement;
                                                                            target.style.display = 'none';
                                                                        }}
                                                                    />
                                                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            // Fallback to slug-based images if no images found in content
                                                            <>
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
                                                            </>
                                                        )}
                                                    </motion.div>
                                                );
                                            }

                                            return elements;
                                        });
                                    })()}
                                </motion.div>
                            </motion.div>

                            {/* Right Column: Sidebar (3) */}
                            <motion.div
                                className="lg:col-span-3"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <ProductSidebar
                                    currentSlug={post.slug}
                                    initialSiblings={sidebarData.siblings}
                                    initialCategoryName={sidebarData.catName}
                                />
                            </motion.div>

                        </div>
                    </div>
                </section>
            </main>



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
                .table-container thead, 
                .table-container th,
                .table-container thead td,
                .table-container thead th,
                .table-container tr:first-child:has(td:nth-child(3)) td {
                    background: #ff4d4d !important;
                    color: white !important;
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
                .table-container br {
                    display: block;
                    content: "";
                    margin-top: 5px;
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


export const getStaticProps: GetStaticProps = async ({ params }) => {
    const slug = params?.slug as string;

    // Fetch post and sidebar data in parallel for ultimate speed
    const [postRes, sidebarRes] = await Promise.all([
        supabase.from('post').select('*').eq('slug', slug).single(),
        getProductSidebarData(slug)
    ]);

    if (!postRes.data) {
        return { notFound: true };
    }

    return {
        props: {
            post: postRes.data,
            sidebarData: sidebarRes
        },
        // Revalidate every 60 seconds (Incremental Static Regeneration)
        revalidate: 60
    };
};

export const getStaticPaths: GetStaticPaths = async () => {
    // We can pre-render the top 20 pages, and use fallback: 'blocking' for the rest
    // to ensure even the first visit is fast for popular items.
    const { data } = await supabase
        .from('post')
        .select('slug')
        .limit(20);

    const paths = data?.map(post => ({
        params: { slug: post.slug }
    })) || [];

    return {
        paths,
        fallback: 'blocking'
    };
};

export default ProductPage;
