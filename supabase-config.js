// ============================================================
// BoardingHow — Supabase Configuration
// ============================================================
// Replace these with your actual Supabase project credentials.
// Find them at: https://app.supabase.com → Project Settings → API

const SUPABASE_URL  = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON = 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client (loaded via CDN in app.js)
// We'll lazy-init after the CDN script loads.
let supabase = null;

function initSupabase() {
    if (window.supabase && window.supabase.createClient) {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);
        return true;
    }
    return false;
}
