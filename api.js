class APIClient {
    constructor() {
        this.storagePrefix = 'albane_';
        this.supabase = this.createSupabaseClient();
        this.isSupabaseEnabled = Boolean(this.supabase);
        this.clearLegacyMockData();
        console.info(this.isSupabaseEnabled ? 'lharfa.ma API: Supabase enabled' : 'lharfa.ma API: Supabase is not configured');
    }

    createSupabaseClient() {
        const cfg = window.SUPABASE_CONFIG || {};
        const canUseSupabase = Boolean(window.LHARFA_USE_SUPABASE && window.supabase && cfg.url && cfg.anonKey);
        if (!canUseSupabase) return null;
        return window.supabase.createClient(cfg.url, cfg.anonKey, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
    }

    clearLegacyMockData() {
        ['albane_artisans', 'albane_clients', 'albane_bookings', 'albane_activities', 'albane_tools', 'albane_messages']
            .forEach((key) => localStorage.removeItem(key));
    }

    notConfigured(data = []) {
        return { success: false, message: 'Supabase is not configured. Fill supabase-config.js first.', data };
    }

    getLocalUser() {
        try { return JSON.parse(localStorage.getItem('albane_user') || '{}'); }
        catch (e) { return {}; }
    }

    async getCurrentUser() {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { data: authData, error: authError } = await this.supabase.auth.getUser();
        if (authError || !authData.user) {
            localStorage.removeItem('albane_token');
            localStorage.removeItem('albane_user');
            return { success: false, message: authError?.message || 'No active Supabase session.', user: null };
        }

        const fallback = {
            id: authData.user.id,
            email: authData.user.email,
            name: authData.user.user_metadata?.name,
            role: authData.user.user_metadata?.role || 'client',
            phone: authData.user.user_metadata?.phone || '',
            city: authData.user.user_metadata?.city || '',
            specialty: authData.user.user_metadata?.specialty || ''
        };

        let { data: profile, error } = await this.supabase
            .from('profiles')
            .select('*')
            .eq('id', authData.user.id)
            .maybeSingle();

        if (!profile && !error) {
            const upsert = await this.supabase.from('profiles').upsert(fallback).select('*').single();
            profile = upsert.data;
            error = upsert.error;
        }

        if (error) return { success: false, message: error.message, user: this.normalizeProfile(null, fallback) };
        const user = this.normalizeProfile(profile, fallback);
        if (user.role === 'artisan') await this.ensureArtisanProfile(user);
        localStorage.setItem('albane_user', JSON.stringify(user));
        return { success: true, user, data: user };
    }

    normalizeProfile(profile, fallback = {}) {
        const data = profile || fallback || {};
        return {
            id: data.id || fallback.id || '',
            name: data.name || fallback.name || (data.email ? data.email.split('@')[0] : 'User'),
            email: data.email || fallback.email || '',
            phone: data.phone || fallback.phone || '',
            role: data.role || fallback.role || 'client',
            city: data.city || fallback.city || '',
            specialty: data.specialty || data.spec || fallback.specialty || '',
            avatar: data.avatar || fallback.avatar || ''
        };
    }

    normalizeArtisan(row) {
        if (!row) return row;
        return {
            ...row,
            avatar: row.avatar || row.image || '',
            isElite: row.isElite ?? row.is_elite ?? false,
            exp: row.exp ?? row.experience_years ?? row.experience ?? 0,
            experience: row.experience ?? row.experience_years ?? row.exp ?? 0,
            spec: row.spec || row.category || row.specialty || '',
            portfolio: row.portfolio || row.gallery || []
        };
    }

    normalizeArtisanPayload(data = {}) {
        const specialty = data.specialty || data.category || data.spec || 'general';
        return {
            user_id: data.id || data.user_id || data.userId || null,
            name: data.name || data.email?.split('@')[0] || 'Artisan',
            city: data.city || 'marrakech',
            category: specialty,
            spec: specialty,
            bio: data.bio || '',
            experience_years: Number(data.experience || data.experience_years || 1),
            image: data.avatar || data.image || '',
            verified: Boolean(data.verified),
            is_elite: Boolean(data.isElite || data.is_elite),
            status: data.status || 'active'
        };
    }

    async ensureArtisanProfile(user) {
        if (!this.isSupabaseEnabled || !user || user.role !== 'artisan') return { success: true, data: null };
        const payload = this.normalizeArtisanPayload(user);
        const { data, error } = await this.supabase
            .from('artisans')
            .upsert(payload, { onConflict: 'user_id' })
            .select('*')
            .single();
        return error ? { success: false, message: error.message } : { success: true, data: this.normalizeArtisan(data) };
    }

    normalizeTool(row) {
        if (!row) return row;
        return { ...row, categoryLabel: (row.categoryLabel ?? row.category_label ?? row.category) || '' };
    }

    normalizeBooking(row) {
        if (!row) return row;
        const displayName = row.client || row.artisan || 'U';
        return {
            ...row,
            artisan: row.artisan || row.artisan_name || row.artisanName || 'حرفي',
            client: row.client || row.client_name || row.clientName || 'زبون',
            service: row.service || row.category || 'خدمة',
            location: row.location || row.city || '',
            date: row.date || (row.created_at ? row.created_at.slice(0, 10) : ''),
            status: row.status || 'pending',
            avatar: row.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=FF4500&color=fff`
        };
    }

    async login(email, password) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
        if (error) return { success: false, message: error.message };

        let profile = null;
        if (data.user) {
            const profileRes = await this.supabase.from('profiles').select('*').eq('id', data.user.id).maybeSingle();
            profile = profileRes.data;
        }

        const user = this.normalizeProfile(profile, {
            id: data.user?.id,
            email,
            name: data.user?.user_metadata?.name,
            role: data.user?.user_metadata?.role || 'client'
        });
        localStorage.setItem('albane_token', data.session?.access_token || 'supabase-session');
        localStorage.setItem('albane_user', JSON.stringify(user));
        return { success: true, token: data.session?.access_token || 'supabase-session', user };
    }

    async register(form) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const metadata = {
            name: form.name,
            phone: form.phone,
            role: form.role || 'client',
            city: form.city || '',
            specialty: form.specialty || ''
        };
        const { data, error } = await this.supabase.auth.signUp({
            email: form.email,
            password: form.password,
            options: { data: metadata }
        });
        if (error) return { success: false, message: error.message };

        const user = this.normalizeProfile({ id: data.user?.id, email: form.email, ...metadata });
        if (data.user) {
            await this.supabase.from('profiles').upsert({ id: data.user.id, email: form.email, ...metadata });
            if (metadata.role === 'artisan') {
                await this.ensureArtisanProfile({ id: data.user.id, email: form.email, ...metadata });
            }
        }

        if (data.session) localStorage.setItem('albane_token', data.session.access_token);
        else localStorage.setItem('albane_token', 'supabase-email-confirmation-pending');
        localStorage.setItem('albane_user', JSON.stringify(user));
        return { success: true, token: data.session?.access_token || 'pending', user };
    }

    async updateProfile(data) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const user = this.getLocalUser();
        if (!user.id) return { success: false, message: 'No logged in user.' };
        const payload = {
            id: user.id,
            email: data.email || user.email || '',
            name: data.name || user.name || '',
            phone: data.phone || '',
            city: data.city || '',
            specialty: data.specialty || data.category || '',
            avatar: data.avatar || user.avatar || '',
            role: data.role || user.role || 'client'
        };
        const { data: profile, error } = await this.supabase.from('profiles').upsert(payload).select('*').single();
        if (error) return { success: false, message: error.message };

        if (payload.role === 'artisan') {
            await this.ensureArtisanProfile({ ...user, ...payload, bio: data.bio || '', experience: data.experience || data.experience_years || 1 });
        }

        const normalized = this.normalizeProfile(profile, payload);
        localStorage.setItem('albane_user', JSON.stringify(normalized));
        return { success: true, data: normalized, user: normalized };
    }

    async getArtisans(params = {}) {
        if (!this.isSupabaseEnabled) return this.notConfigured([]);
        let query = this.supabase.from('artisans').select('*').order('rating', { ascending: false });
        if (params.category) query = query.or(`category.eq.${params.category},spec.eq.${params.category}`);
        if (params.city) query = query.eq('city', params.city);
        if (params.q) query = query.ilike('name', `%${params.q}%`);
        const { data, error } = await query;
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: (data || []).map((row) => this.normalizeArtisan(row)) };
    }

    async getArtisanById(id) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        let query = this.supabase.from('artisans').select('*');
        if (id === 'me') query = query.eq('user_id', this.getLocalUser().id);
        else query = query.eq('id', id);
        const { data, error } = await query.maybeSingle();
        return { success: !error && Boolean(data), data: this.normalizeArtisan(data), message: error?.message };
    }

    async addArtisan(data) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const payload = {
            user_id: data.user_id || data.userId || null,
            name: data.name,
            city: data.city,
            category: data.category || data.specialty,
            spec: data.spec || data.specialty || data.category,
            bio: data.bio || '',
            verified: Boolean(data.verified),
            is_elite: Boolean(data.isElite || data.is_elite),
            status: data.status || 'pending'
        };
        const { data: row, error } = await this.supabase.from('artisans').insert(payload).select('*').single();
        if (!error) await this.addActivity('user-plus', `تسجيل حرفي جديد: ${payload.name}`, 'الآن', '#10B981');
        return error ? { success: false, message: error.message } : { success: true, data: this.normalizeArtisan(row) };
    }

    async getTools(params = {}) {
        if (!this.isSupabaseEnabled) return this.notConfigured([]);
        let query = this.supabase.from('tools').select('*').order('created_at', { ascending: false });
        if (params.category) query = query.eq('category', params.category);
        if (params.brand) query = query.ilike('brand', params.brand);
        if (params.q) query = query.ilike('name', `%${params.q}%`);
        const { data, error } = await query;
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: (data || []).map((row) => this.normalizeTool(row)) };
    }

    async getToolById(id) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { data, error } = await this.supabase.from('tools').select('*').eq('id', id).maybeSingle();
        return { success: !error && Boolean(data), data: this.normalizeTool(data), message: error?.message };
    }

    async addTool(data) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const payload = {
            name: data.name,
            brand: data.brand,
            category: data.category,
            category_label: data.categoryLabel || data.category_label || data.category,
            description: data.description,
            price: Number(data.price || 0),
            spec: data.spec || '',
            image: data.image,
            badge: data.badge || '',
            stock: Number(data.stock || 0)
        };
        const { data: row, error } = await this.supabase.from('tools').insert(payload).select('*').single();
        if (!error) await this.addActivity('package', `منتج جديد في المتجر: ${payload.name}`, 'الآن', '#FF3F00');
        return error ? { success: false, message: error.message } : { success: true, data: this.normalizeTool(row) };
    }

    async deleteTool(id) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { error } = await this.supabase.from('tools').delete().eq('id', id);
        return { success: !error, message: error?.message };
    }

    async getClients() {
        if (!this.isSupabaseEnabled) return this.notConfigured([]);
        const { data, error } = await this.supabase.from('profiles').select('*').eq('role', 'client').order('created_at', { ascending: false });
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
    }

    async getBookings(params = {}) {
        if (!this.isSupabaseEnabled) return this.notConfigured([]);
        let query = this.supabase.from('bookings').select('*').order('created_at', { ascending: false });
        if (params.status && params.status !== 'all') query = query.eq('status', params.status);
        if (params.client_id) query = query.eq('client_id', params.client_id);
        if (params.artisan_id) query = query.eq('artisan_id', params.artisan_id);
        const { data, error } = await query;
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: (data || []).map((row) => this.normalizeBooking(row)) };
    }

    async addBooking(data) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const user = this.getLocalUser();
        const payload = {
            artisan_id: data.artisan_id || data.artisanId,
            client_id: data.client_id || user.id || null,
            artisan: data.artisan || data.artisanName || '',
            client: data.client || data.clientName || user.name || '',
            service: data.service || '',
            city: data.city || user.city || '',
            date: data.date || null,
            notes: data.notes || data.message || '',
            status: data.status || 'pending'
        };
        const { data: row, error } = await this.supabase.from('bookings').insert(payload).select('*').single();
        if (!error) await this.addActivity('calendar-check', `حجز جديد: ${payload.service || payload.artisan}`, 'الآن', '#6366F1');
        return error ? { success: false, message: error.message } : { success: true, data: this.normalizeBooking(row) };
    }

    async updateBookingStatus(id, status) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { data, error } = await this.supabase.from('bookings').update({ status }).eq('id', id).select('*').single();
        return error ? { success: false, message: error.message } : { success: true, data: this.normalizeBooking(data) };
    }

    async cancelBooking(id) {
        return this.updateBookingStatus(id, 'cancelled');
    }

    async getActivities() {
        if (!this.isSupabaseEnabled) return this.notConfigured([]);
        const { data, error } = await this.supabase.from('activities').select('*').order('created_at', { ascending: false }).limit(20);
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
    }

    async addActivity(icon, text, time = 'الآن', color = '#FF3F00') {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        await this.supabase.from('activities').insert({ icon, text, time, color });
        return { success: true };
    }

    async getMessages() {
        if (!this.isSupabaseEnabled) return { success: true, data: [] };
        const { data, error } = await this.supabase.from('messages').select('*').order('created_at', { ascending: true });
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
    }

    async addMessage(message) {
        if (!this.isSupabaseEnabled) return this.notConfigured(null);
        const { data, error } = await this.supabase.from('messages').insert(message).select('*').single();
        return error ? { success: false, message: error.message } : { success: true, data };
    }

    async getReviews(artisanId) {
        if (!this.isSupabaseEnabled) return { success: true, data: [] };
        let query = this.supabase.from('reviews').select('*').order('created_at', { ascending: false });
        if (artisanId) query = query.eq('artisan_id', artisanId);
        const { data, error } = await query;
        return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
    }
}

const api = new APIClient();
window.api = api;
