import React from 'react';
import { GetStaticProps, GetStaticPaths } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';


interface Post {
    title: string;
    content: string;
    structured_content: any[];
    meta_title: string;
    meta_description: string;
    keywords: string[];
    slug: string;
}

interface DataSheetPageProps {
    post: Post;
}

const DataSheetPage: React.FC<DataSheetPageProps> = ({ post }) => {
    const router = useRouter();

    const displayTitle = post.title.split('|')[0].trim();
    const bannerImage = '/img/page_hd.jpg';

    return (
        <div className="font-sans antialiased text-[#333] bg-white">
            <Head>
                <title>{post.meta_title || post.title}</title>
                <meta name="description" content={post.meta_description} />
                <meta name="keywords" content={post.keywords?.join(', ')} />
            </Head>



            <main>
                {/* Banner Section */}
                <section className="relative h-[45vh] min-h-[350px] w-full mt-0 overflow-hidden flex items-center">
                    <Image
                        src={bannerImage}
                        alt="Data Sheet Banner"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-[#071c2e]/80"></div>

                    <div className="container mx-auto px-6 relative z-10 pt-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-center"
                        >
                            <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
                                {displayTitle}
                            </h1>

                            <nav className="flex items-center justify-center gap-3 text-white/80 text-xs md:text-sm font-bold uppercase tracking-[0.2em]">
                                <Link href="/" className="hover:text-[#ff4d4d] transition-colors">Home</Link>
                                <span className="text-[#ff4d4d]">--&gt;</span>
                                <span className="text-white">Data Sheets</span>
                                <span className="text-[#ff4d4d]">--&gt;</span>
                                <span className="text-white">{displayTitle}</span>
                            </nav>
                        </motion.div>
                    </div>
                </section>

                {/* Full Width Content Area (col-12) */}
                <section className="py-16 md:py-20 lg:py-24">
                    <div className="container mx-auto px-6">
                        <motion.div
                            className="max-w-6xl mx-auto"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="prose-datasheet"
                            >
                                {post.structured_content && post.structured_content.map((item, idx) => {
                                    if (item.type === 'heading') {
                                        const Tag = `h${item.level}` as keyof React.JSX.IntrinsicElements;
                                        return (
                                            <motion.div
                                                key={`h-${idx}`}
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                className="mt-12 mb-6"
                                            >
                                                <Tag
                                                    className="font-bold uppercase text-[#071c2e]"
                                                    style={{ fontSize: item.level === 1 ? '1.75rem' : '1.35rem' }}
                                                    dangerouslySetInnerHTML={{ __html: item.text }}
                                                />
                                                <div className="w-20 h-1 bg-[#ff4d4d] mt-2"></div>
                                            </motion.div>
                                        );
                                    } else if (item.type === 'paragraph') {
                                        return (
                                            <motion.p
                                                key={`p-${idx}`}
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: 1 }}
                                                viewport={{ once: true }}
                                                className="text-base leading-relaxed text-gray-700 mb-6 text-justify"
                                                dangerouslySetInnerHTML={{ __html: item.text }}
                                            />
                                        );
                                    } else if (item.type === 'image') {
                                        return (
                                            <motion.div
                                                key={`img-${idx}`}
                                                initial={{ opacity: 0, scale: 0.98 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                viewport={{ once: true }}
                                                className="my-10 overflow-hidden rounded-xl shadow-md border border-gray-100 max-w-2xl mx-auto"
                                            >
                                                <img
                                                    src={item.src}
                                                    alt={item.alt || displayTitle}
                                                    className="w-full h-auto object-cover"
                                                />
                                            </motion.div>
                                        );
                                    } else if (item.type === 'table') {
                                        return (
                                            <motion.div
                                                key={`tbl-${idx}`}
                                                initial={{ opacity: 0, y: 20 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                className="my-12 overflow-x-auto datasheet-table-content shadow-[0_10px_30px_rgba(7,28,46,0.05)] border border-gray-100"
                                                dangerouslySetInnerHTML={{ __html: item.html }}
                                            />
                                        );
                                    }
                                    return null;
                                })}
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            </main>



            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
                
                body {
                    font-family: 'Poppins', sans-serif;
                    color: #333;
                }

                /* Data Sheet Specific Table Styling - Full Width & Clean */
                .datasheet-table-content table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    background: white;
                    border: 1px solid #ff4d4d;
                }
                .datasheet-table-content thead, 
                .datasheet-table-content th,
                .datasheet-table-content thead td,
                .datasheet-table-content thead th,
                .datasheet-table-content tr:first-child:has(td:nth-child(3)) td {
                    background: #ff4d4d !important;
                    color: white !important;
                    text-align: left;
                    padding: 1.25rem 1rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border: 1px solid #ff4d4d;
                }
                .datasheet-table-content td {
                    padding: 1rem;
                    border: 1px solid #ff4d4d;
                    color: #444;
                    vertical-align: top;
                }
                .datasheet-table-content tr:nth-child(even) {
                    background-color: #fcfcfc;
                }
                .datasheet-table-content br {
                    display: block;
                    content: "";
                    margin-top: 5px;
                }

                /* Responsive adjustments for tables */
                @media (max-width: 768px) {
                    .datasheet-table table {
                        font-size: 0.8rem;
                    }
                    .datasheet-table th, .datasheet-table td {
                        padding: 0.75rem 0.5rem;
                    }
                }
            `}</style>
        </div>
    );
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const slug = params?.slug as string;
    const { data } = await supabase.from('post').select('*').eq('slug', slug).single();

    if (!data) {
        return { notFound: true };
    }

    return {
        props: {
            post: data
        },
        revalidate: 60
    };
};

export const getStaticPaths: GetStaticPaths = async () => {
    const { data } = await supabase.from('post').select('slug').limit(20);

    const paths = data?.map(post => ({
        params: { slug: post.slug }
    })) || [];

    return {
        paths,
        fallback: 'blocking'
    };
};

export default DataSheetPage;
