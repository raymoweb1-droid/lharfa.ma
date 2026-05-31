/**
 * Supabase configuration for lharfa.ma.
 *
 * 1. Create a project in Supabase.
 * 2. Copy Project URL and anon public key here.
 * 3. Keep the anon key public only. Never put a service_role key in frontend code.
 */
window.SUPABASE_CONFIG = {
    url: 'https://gzklntlmktqzqknmgerf.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6a2xudGxta3RxenFrbm1nZXJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAxNjA1MTcsImV4cCI6MjA5NTczNjUxN30.iFevBqz-le_IkuFs_v8t4gdwr8ZDyCuPR85dn63LSDE'
};

window.LHARFA_USE_SUPABASE = Boolean(
    window.SUPABASE_CONFIG.url &&
    window.SUPABASE_CONFIG.anonKey &&
    !window.SUPABASE_CONFIG.url.includes('YOUR_') &&
    !window.SUPABASE_CONFIG.anonKey.includes('YOUR_')
);
