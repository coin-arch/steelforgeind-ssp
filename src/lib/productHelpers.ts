
import { supabase } from './supabase';

export interface SiblingPost {
    title: string;
    slug: string;
}

export async function getProductSidebarData(currentSlug: string) {
    let catName = "";
    let queryFilter = "";
    let siblings: SiblingPost[] = [];

    if (currentSlug.startsWith('alloy-steel-')) {
        catName = 'Alloy Steel';
        queryFilter = 'alloy-steel-%';
    } else if (currentSlug.startsWith('aluminium-alloys-') || currentSlug.startsWith('aluminium-alloy-')) {
        catName = 'Aluminium Alloys';
        queryFilter = 'aluminium-%';
    } else if (currentSlug.startsWith('carbon-steel-')) {
        catName = 'Carbon Steel';
        queryFilter = 'carbon-steel-%';
    } else if (currentSlug.startsWith('copper-alloys-') || currentSlug.startsWith('copper-alloy-')) {
        catName = 'Copper Alloys';
        queryFilter = 'copper-%';
    } else if (currentSlug.startsWith('stainless-steel-') || currentSlug.startsWith('super-duplex-')) {
        catName = 'Stainless Steel';
        const { data } = await supabase
            .from('post')
            .select('title, slug')
            .or('slug.ilike.stainless-steel-%forging-manufacturer,slug.ilike.super-duplex-%forging-manufacturer')
            .limit(100);

        if (data) {
            const sorted = data.sort((a, b) => {
                const numA = parseInt(a.slug.match(/\d+/)?.[0] || "0");
                const numB = parseInt(b.slug.match(/\d+/)?.[0] || "0");
                return numA - numB;
            });
            siblings = sorted.map(d => ({ title: d.title.split('|')[0].trim(), slug: d.slug }));
        }
        return { catName, siblings };
    } else if (currentSlug.startsWith('tool-steel-')) {
        catName = 'Tool Steel';
        queryFilter = 'tool-steel-%';
    } else if (currentSlug.startsWith('titanium-alloys-') || currentSlug.startsWith('titanium-alloy-') || currentSlug.startsWith('commercially-pure-titanium-')) {
        catName = 'Titanium Alloys';
        const { data } = await supabase
            .from('post')
            .select('title, slug')
            .or('slug.ilike.titanium-%forging-manufacturer,slug.ilike.commercially-pure-%forging-manufacturer')
            .limit(100);
        if (data) {
            const sorted = data.sort((a, b) => {
                const isCPA = a.slug.includes('commercially-pure');
                const isCPB = b.slug.includes('commercially-pure');
                if (isCPA !== isCPB) return isCPA ? 1 : -1;
                const numA = parseInt(a.slug.match(/\d+/)?.[0] || "0");
                const numB = parseInt(b.slug.match(/\d+/)?.[0] || "0");
                return numA - numB;
            });
            siblings = sorted.map(d => ({ title: d.title.split('|')[0].trim(), slug: d.slug }));
        }
        return { catName, siblings };
    } else {
        catName = 'Nickel Alloys';
        const tradeNames = ['hastelloy', 'incoloy', 'inconel', 'monel', 'nickel', 'nimonic', 'haynes', 'custom-45', 'ferralium', 'nitronic', 'zirconium'];
        const orFilter = tradeNames.map(t => `slug.ilike.${t}-%forging-manufacturer`).join(',');

        const { data } = await supabase
            .from('post')
            .select('title, slug')
            .or(orFilter)
            .limit(100);

        if (data) {
            const sorted = data.sort((a, b) => {
                const familyA = a.slug.split('-')[0];
                const familyB = b.slug.split('-')[0];
                if (familyA === 'nitronic' && familyB === 'nimonic') return -1;
                if (familyA === 'nimonic' && familyB === 'nitronic') return 1;
                if (familyA === 'zirconium') return 1;
                if (familyB === 'zirconium') return -1;
                if (familyA !== familyB) return familyA.localeCompare(familyB);
                const numA = parseInt(a.slug.match(/\d+/)?.[0] || "0");
                const numB = parseInt(b.slug.match(/\d+/)?.[0] || "0");
                return numA - numB;
            });
            siblings = sorted.map(d => ({ title: d.title.split('|')[0].trim(), slug: d.slug }));
        }
        return { catName, siblings };
    }

    const { data } = await supabase
        .from('post')
        .select('title, slug')
        .ilike('slug', `${queryFilter}forging-manufacturer`)
        .limit(100);

    if (data) {
        const sortedData = [...data].sort((a, b) => {
            const numA = parseInt(a.slug.match(/\d+/)?.[0] || "0");
            const numB = parseInt(b.slug.match(/\d+/)?.[0] || "0");
            return numA - numB;
        });
        siblings = sortedData.map(d => ({
            title: d.title.split('|')[0].trim(),
            slug: d.slug
        }));
    }

    return { catName, siblings };
}
