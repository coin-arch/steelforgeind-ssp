const fs = require('fs');
const path = require('path');

const publicHtmlDir = path.join(__dirname, '..', 'public_html');
const outputDir = path.join(__dirname, 'src', 'pages', 'datasheets');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const dataSheetFiles = [
    'alloy-and-stainless-steel-forge-manufacturer.html',
    'aluminium-alloys-forging-manufacturer.html',
    'magnesium-alloys-forging-manufacturer.html',
    'copper-alloy-steel-forge-manufacturer.html',
    'electronic-alloys-forge-manufacturer.html',
    'nickel-alloy-forge-manufacturer.html',
    'titanium-alloy-manufacturer.html',
    'ams-spec.html',
    'astm-spec.html',
    'bms-spec.html',
    'military-and-defense.html',
    'misc-spec.html',
    'qqa-spec.html'
];

function parseContent(html) {
    // Extract main content from media body - same logic as before but keeping all tables
    const mainContentMatch = html.match(/<div class="media">([\s\S]*?)<\/div>\s*(?:<div class="col-md-3">|<!-- Blog Section End -->)/i);
    if (!mainContentMatch) return '';

    let content = mainContentMatch[1].trim();

    // Remove unwanted H1 if it's just repeating the title
    content = content.replace(/<h1>.*?<\/h1>/i, '');

    // Transform tables, headings, paragraphs into localized React elements
    // This is a bit tricky, but since we are writing .tsx files, we can just inject the HTML 
    // into a wrapper that uses dangerouslySetInnerHTML or better, clean it up a bit.

    // For static pages, we'll keep it simple and clean.
    return content;
}

function generateComponent(filename) {
    const filePath = path.join(publicHtmlDir, filename);
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filename}`);
        return;
    }

    const html = fs.readFileSync(filePath, 'utf-8');
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    const title = titleMatch ? titleMatch[1].split('|')[0].trim() : filename;

    const descMatch = html.match(/<meta name="description" content="(.*?)"/);
    const description = descMatch ? descMatch[1] : '';

    const rawContent = parseContent(html);
    const slug = filename.replace('.html', '');
    const componentName = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('') + 'Page';

    const template = `import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import HeaderGenZ from '@/components/HeaderGenZ';
import FooterGenZ from '@/components/FooterGenZ';

const ${componentName} = () => {
    const displayTitle = "${title}";
    const bannerImage = '/img/page_hd.jpg';

    return (
        <div className="font-sans antialiased text-[#333] bg-white">
            <Head>
                <title>${title}</title>
                <meta name="description" content="${description}" />
            </Head>

            <HeaderGenZ />

            <main>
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

                <section className="py-16 md:py-20 lg:py-24">
                    <div className="container mx-auto px-6">
                        <div className="max-w-7xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="static-datasheet-content"
                            >
                                <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: \`${rawContent.replace(/`/g, '\\`').replace(/\$/g, '\\$').replace(/\u00a0/g, ' ')}\` }} />
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterGenZ />

            <style jsx global>{\`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
                
                body {
                    font-family: 'Poppins', sans-serif;
                    color: #333;
                }

                .static-datasheet-content h1, .static-datasheet-content h2, .static-datasheet-content h3, .static-datasheet-content h4 {
                    font-weight: 700;
                    text-transform: uppercase;
                    color: #071c2e;
                    margin-top: 2.5rem;
                    margin-bottom: 1.5rem;
                    position: relative;
                }
                .static-datasheet-content h1 { font-size: 2rem; }
                .static-datasheet-content h2 { font-size: 1.75rem; }
                .static-datasheet-content h3 { font-size: 1.5rem; }
                .static-datasheet-content h4 { font-size: 1.25rem; }

                .static-datasheet-content p {
                    margin-bottom: 1.5rem;
                    line-height: 1.8;
                    color: #555;
                }

                .static-datasheet-content table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    background: white;
                    margin: 2rem 0;
                    box-shadow: 0 10px 30px rgba(255, 77, 77, 0.05);
                    border: 1px solid #ff4d4d;
                }
                .static-datasheet-content th {
                    background: #ff4d4d;
                    color: white;
                    text-align: left;
                    padding: 1.25rem 1rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border: 1px solid #ff4d4d;
                }
                .static-datasheet-content td {
                    padding: 1rem;
                    border: 1px solid #ff4d4d;
                    color: #444;
                    vertical-align: top;
                }
                .static-datasheet-content tr:nth-child(even) {
                    background-color: #fcfcfc;
                }
                .static-datasheet-content tr:hover td {
                    background: #f8f8f8;
                    color: #000;
                }
                .static-datasheet-content br {
                    display: block;
                    content: "";
                    margin-top: 4px;
                }

                @media (max-width: 768px) {
                    .static-datasheet-content table {
                        font-size: 0.8rem;
                    }
                    .static-datasheet-content th, .static-datasheet-content td {
                        padding: 0.75rem 0.5rem;
                    }
                }
            \`}</style>
        </div>
    );
};

export default ${componentName};
`;

    fs.writeFileSync(path.join(outputDir, `${slug}.tsx`), template);
    console.log(`Generated: ${slug}.tsx`);
}

dataSheetFiles.forEach(generateComponent);
console.log('Static Data Sheet generation completed.');
