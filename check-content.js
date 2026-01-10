const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config();

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function check() {
    const { data, error } = await supabase
        .from('post')
        .select('slug, structured_content')
        .eq('slug', 'alloy-and-stainless-steel-forge-manufacturer')
        .single();

    if (error) {
        console.error(error);
        return;
    }

    console.log('Slug:', data.slug);
    console.log('Structured Content:', JSON.stringify(data.structured_content, null, 2));
}

check();
