const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const companyId = process.env.COMPANY_ID;

const supabase = createClient(supabaseUrl, supabaseKey);

const htmlPath = path.join('D:', 'COMPANY WORK', 'public_html', 'aluminium-alloys-1100-forging-manufacturer.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf-8');

// Basic extraction using regex (since it's a simple HTML structure)
const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/);
const title = titleMatch ? titleMatch[1] : '';

const descMatch = htmlContent.match(/<meta name="description" content="(.*?)"/);
const description = descMatch ? descMatch[1] : '';

const slug = 'aluminium-alloys-1100-forging-manufacturer';

// Extract the main content section properly from the media-body or equivalent
// In the original HTML, the content starts from the <h2> at line 164
const mainContentMatch = htmlContent.match(/<div class="media">([\s\S]*?)<\/div>\s*<div class="col-md-3">/);
let content = mainContentMatch ? mainContentMatch[1].trim() : '';

// Function to parse HTML into structured_content (simplified for this task)
function parseStructuredContent(html) {
    const structured = [];

    // Extract H2, H3, H4
    // Extract Paragraphs
    // Extract Tables

    // Note: A real parser like JSDOM or cheerio would be better, 
    // but for this script we'll do some basic split/regex logic.

    // Let's use a very simple approach for this demonstration
    // In a production environment, I'd use a robust HTML parser.

    // For now, I'll push the whole content as a custom section or split by tags
    // To match the user's example, I'll create a few entries.

    const elements = html.split(/(<h\d>.*?<\/h\d>|<p.*?>.*?<\/p>|<div class="table-responsive">.*?<\/div>|<div class="image">.*?<\/div>|<img.*?>)/gs);

    elements.forEach(el => {
        if (!el || !el.trim()) return;

        const hMatch = el.match(/<h(\d)>(.*?)<\/h(\d)>/);
        if (hMatch) {
            structured.push({
                type: 'heading',
                level: parseInt(hMatch[1]),
                text: hMatch[2].replace(/<.*?>/g, '').trim()
            });
            return;
        }

        const pMatch = el.match(/<p.*?>(.*?)<\/p>/s);
        if (pMatch) {
            structured.push({
                type: 'paragraph',
                text: pMatch[1].replace(/<.*?>/g, '').trim()
            });
            return;
        }

        if (el.includes('<img')) {
            // Find all images in the element
            const imgMatches = el.matchAll(/<img.*?src="(.*?)".*?alt="(.*?)".*?>/gs);
            for (const match of imgMatches) {
                let src = match[1].trim();
                src = src.startsWith('http') ? src : (src.startsWith('/') ? src : '/' + src);

                // Normalize aluminium alloy images to match the new plural naming convention if they are the main product images
                if (src.includes('aluminium-alloy-1100-forging-manufacturer.jpg')) {
                    src = '/img/aluminium-alloys-1100-forging-manufacturer.jpg';
                } else if (src.includes('aluminium-alloy-1100-forged-bars-manufacturer.jpg')) {
                    src = '/img/aluminium-alloys-1100-forged-fittings-manufacturer.jpg';
                }

                structured.push({
                    type: 'image',
                    src: src,
                    alt: match[2].trim()
                });
            }
            return;
        }

        if (el.includes('table')) {
            // Simplified table parsing
            structured.push({
                type: 'table',
                html: el.trim()
            });
        }
    });

    return structured;
}

const structured_content = parseStructuredContent(content);

async function migrate() {
    const { data, error } = await supabase
        .from('post')
        .upsert([
            {
                company_id: companyId,
                type: 'product',
                slug: slug,
                title: title,
                content: content,
                structured_content: structured_content,
                meta_title: title,
                meta_description: description,
                keywords: ["Aluminium Alloy 1100", "Forging", "Manufacturer", "UNS J91100", "Forged Bars"],
                published_at: new Date().toISOString()
            }
        ], { onConflict: 'slug' });

    if (error) {
        console.error('Migration error:', error);
    } else {
        console.log('Migration successful:', data);
    }
}

migrate();
