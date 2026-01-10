const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const companyId = process.env.COMPANY_ID;

if (!supabaseUrl || !supabaseKey || !companyId) {
    console.error('Missing environment variables. Check .env file.');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const publicHtmlDir = path.join('D:', 'COMPANY WORK', 'public_html');

// Helper to normalize image paths
function normalizeImageSrc(src, slug) {
    let cleanSrc = src.trim();
    if (!cleanSrc.startsWith('http')) {
        if (!cleanSrc.startsWith('/')) {
            cleanSrc = '/' + cleanSrc;
        }
        // If it starts with /img/, keep it, otherwise prepend /img/ if it's just a filename
        if (!cleanSrc.startsWith('/img/')) {
            cleanSrc = '/img' + cleanSrc;
        }
    }

    // Special mapping for aluminium alloys to match our new plural naming
    if (cleanSrc.includes('aluminium-alloy-1100-forging-manufacturer.jpg')) {
        return '/img/aluminium-alloys-1100-forging-manufacturer.jpg';
    }
    if (cleanSrc.includes('aluminium-alloy-1100-forged-bars-manufacturer.jpg')) {
        return '/img/aluminium-alloys-1100-forged-fittings-manufacturer.jpg';
    }

    return cleanSrc;
}

function parseStructuredContent(html, slug) {
    const structured = [];
    // Extract main content from media body - more robust regex
    const mainContentMatch = html.match(/<div class="media">([\s\S]*?)<\/div>\s*(?:<div class="col-md-3">|<!-- Blog Section End -->)/i);
    if (!mainContentMatch) return [];

    const content = mainContentMatch[1].trim();

    // Splitting by major elements
    const elements = content.split(/(<h\d>.*?<\/h\d>|<p.*?>.*?<\/p>|<div class="table-responsive">.*?<\/div>|<div class="image">.*?<\/div>|<img.*?>)/gs);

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
            const text = pMatch[1].replace(/<.*?>/g, '').trim();
            if (text) {
                structured.push({
                    type: 'paragraph',
                    text: text
                });
            }
            return;
        }

        if (el.includes('<img')) {
            const imgMatches = el.matchAll(/<img.*?src="(.*?)".*?alt="(.*?)".*?>/gs);
            for (const match of imgMatches) {
                structured.push({
                    type: 'image',
                    src: normalizeImageSrc(match[1], slug),
                    alt: match[2].trim()
                });
            }
            return;
        }

        if (el.includes('table')) {
            structured.push({
                type: 'table',
                html: el.trim()
            });
        }
    });

    return structured;
}

async function migrateFile(filename) {
    const filePath = path.join(publicHtmlDir, filename);
    const htmlContent = fs.readFileSync(filePath, 'utf-8');

    const titleMatch = htmlContent.match(/<title>(.*?)<\/title>/);
    const title = titleMatch ? titleMatch[1].split('|')[0].trim() : '';

    const descMatch = htmlContent.match(/<meta name="description" content="(.*?)"/);
    const description = descMatch ? descMatch[1] : '';

    const slug = filename.replace('.html', '');

    // Determine type: product or datasheet
    let type = 'product';
    if (filename.endsWith('-spec.html') ||
        filename === 'military-and-defense.html' ||
        filename.includes('-alloy-forge-manufacturer') ||
        filename.includes('-steel-forge-manufacturer') ||
        filename.includes('-alloys-forging-manufacturer')) {
        type = 'datasheet';
    }

    const structured_content = parseStructuredContent(htmlContent, slug);

    if (structured_content.length === 0) {
        console.log(`Skipping ${filename} (no content found)`);
        return;
    }

    // Check if record exists first
    const { data: existing, error: fetchError } = await supabase
        .from('post')
        .select('id')
        .eq('slug', slug)
        .eq('company_id', companyId)
        .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "no rows found"
        console.error(`Error checking ${filename}:`, fetchError.message);
        return;
    }

    let result;
    if (existing) {
        result = await supabase
            .from('post')
            .update({
                type: type, // Ensure type is updated
                title: title,
                content: '',
                structured_content: structured_content,
                meta_title: title,
                meta_description: description,
                published_at: new Date().toISOString()
            })
            .eq('id', existing.id);
    } else {
        result = await supabase
            .from('post')
            .insert([
                {
                    company_id: companyId,
                    type: type,
                    slug: slug,
                    title: title,
                    content: '',
                    structured_content: structured_content,
                    meta_title: title,
                    meta_description: description,
                    published_at: new Date().toISOString()
                }
            ]);
    }

    if (result.error) {
        console.error(`Error migrating ${filename}:`, result.error.message);
    } else {
        console.log(`Successfully migrated ${filename}`);
    }
}

async function runMigration() {
    const files = fs.readdirSync(publicHtmlDir).filter(f =>
        f.endsWith('-forging-manufacturer.html') ||
        f.endsWith('-manufacturer.html') ||
        f.endsWith('-spec.html') ||
        f === 'military-and-defense.html' ||
        f.includes('-alloy-forge-manufacturer') ||
        f.includes('-steel-forge-manufacturer') ||
        f.includes('-alloys-forging-manufacturer')
    );

    console.log(`Found ${files.length} candidate files for migration.`);

    for (const file of files) {
        await migrateFile(file);
    }

    console.log('Migration completed.');
}

runMigration();
