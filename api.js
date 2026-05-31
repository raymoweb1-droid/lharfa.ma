class APIClient {
    constructor() {
        this.storagePrefix = 'albane_';
        this.supabase = this.createSupabaseClient();
        this.isSupabaseEnabled = Boolean(this.supabase);
        this.initStorage();
        console.info(this.isSupabaseEnabled ? 'lharfa.ma API: Supabase enabled' : 'lharfa.ma API: mock localStorage enabled');
    }

    createSupabaseClient() {
        const cfg = window.SUPABASE_CONFIG || {};
        const canUseSupabase = Boolean(
            window.LHARFA_USE_SUPABASE &&
            window.supabase &&
            cfg.url &&
            cfg.anonKey
        );

        if (!canUseSupabase) return null;
        return window.supabase.createClient(cfg.url, cfg.anonKey, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true
            }
        });
    }

    initStorage() {
        if (this.isSupabaseEnabled) return;

        if (!localStorage.getItem('albane_artisans')) {
            localStorage.setItem('albane_artisans', JSON.stringify([
                { id: 1, name: 'إسماعيل بناني', city: 'taroudant', category: 'electricity', spec: 'electricity', rating: 4.9, reviews: 142, exp: 12, verified: true, isElite: true, bio: 'مختص في الأنظمة الكهربائية الذكية وحلول الطاقة للمنازل والشركات.', status: 'نشط' },
                { id: 2, name: 'سعد العلمي', city: 'agadir', category: 'plumbing', spec: 'plumbing', rating: 4.8, reviews: 96, exp: 8, verified: true, isElite: false, bio: 'خبير في السباكة الحديثة وكشف تسربات المياه.', status: 'نشط' },
                { id: 3, name: 'يوسف الصادق', city: 'marrakech', category: 'carpentry', spec: 'carpentry', rating: 4.7, reviews: 58, exp: 15, verified: false, isElite: false, bio: 'صناعة وتركيب الأثاث الخشبي والديكورات العصرية.', status: 'نشط' }
            ]));
        }

        if (!localStorage.getItem('albane_clients')) {
            localStorage.setItem('albane_clients', JSON.stringify([
                { id: 1, name: 'محمد جلال', email: 'jalal@mail.com', city: 'taroudant', count: 12 },
                { id: 2, name: 'ليلى الناصري', email: 'layla@mail.com', city: 'marrakech', count: 5 }
            ]));
        }

        if (!localStorage.getItem('albane_bookings')) {
            localStorage.setItem('albane_bookings', JSON.stringify([
                { id: 'HRF-201', artisan: 'إسماعيل بناني', client: 'محمد جلال', date: '2026-04-10', status: 'accepted' },
                { id: 'HRF-202', artisan: 'سعد العلمي', client: 'أمين طه', date: '2026-04-12', status: 'pending' }
            ]));
        }

        if (!localStorage.getItem('albane_activities')) {
            localStorage.setItem('albane_activities', JSON.stringify([
                { icon: 'user-plus', text: 'تم تسجيل حرفي جديد', time: 'منذ 5 دقائق', color: '#10B981' },
                { icon: 'calendar-check', text: 'حجز جديد في تارودانت', time: 'منذ 15 دقيقة', color: '#6366F1' },
                { icon: 'shield-check', text: 'تم توثيق حساب حرفي', time: 'منذ ساعتين', color: '#F59E0B' }
            ]));
        }

        if (!localStorage.getItem('albane_tools')) {
            localStorage.setItem('albane_tools', JSON.stringify([
                { id: 1, name: 'Bosch Professional GSR 18V-55', brand: 'Bosch', category: 'power', categoryLabel: 'أدوات كهربائية', description: 'مثقاب لاسلكي احترافي 18 فولت.', price: 1850, spec: '18V Lithium-Ion', image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80', badge: 'Pro Choice', stock: 10 },
                { id: 2, name: 'Makita HR2470 Rotary Hammer', brand: 'Makita', category: 'power', categoryLabel: 'أدوات كهربائية', description: 'مطرقة دوارة 780 واط بثلاث أوضاع.', price: 2100, spec: '780W / 24mm', image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80', badge: 'Hot', stock: 5 },
                { id: 3, name: 'Stanley Hand Tool Set (42pcs)', brand: 'Stanley', category: 'hand', categoryLabel: 'أدوات يدوية', description: 'مجموعة أدوات يدوية فاخرة.', price: 750, spec: 'High Carbon Steel', image: 'https://images.unsplash.com/photo-1530124560676-470659cb517b?auto=format&fit=crop&q=80', badge: '', stock: 15 }
            ]));
        }
    }

    _get(key) {
        return JSON.parse(localStorage.getItem(key) || '[]');
    }

    _set(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    normalizeProfile(profile, fallback = {}) {
        const data = profile || fallback || {};
        return {
            id: data.id || fallback.id || Date.now(),
            name: data.name || fallback.name || data.email?.split('@')[0] || 'User',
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
            isElite: row.isElite ?? row.is_elite ?? false,
            exp: row.exp ?? row.experience_years ?? 0,
            spec: row.spec || row.category || row.specialty || ''
        };
    }

    normalizeTool(row) {
        if (!row) return row;
        return {
            ...row,
            categoryLabel: (row.categoryLabel ?? row.category_label ?? row.category) || ''
        };
    }

    async login(email, password) {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
            if (error) return { success: false, message: error.message };

            let profile = null;
            if (data.user) {
                const profileRes = await this.supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', data.user.id)
                    .maybeSingle();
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

        let role = 'client';
        if (email.includes('admin')) role = 'admin';
        else if (email.includes('artisan')) role = 'artisan';
        const user = { id: Date.now(), name: email.split('@')[0], email, role };
        localStorage.setItem('albane_token', 'mock-token-123');
        localStorage.setItem('albane_user', JSON.stringify(user));
        return { success: true, token: 'mock-token-123', user };
    }

    async register(form) {
        if (this.isSupabaseEnabled) {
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

            const user = this.normalizeProfile({
                id: data.user?.id,
                email: form.email,
                ...metadata
            });

            if (data.session) {
                await this.supabase.from('profiles').upsert({
                    id: data.user.id,
                    email: form.email,
                    ...metadata
                });
                localStorage.setItem('albane_token', data.session.access_token);
            } else {
                localStorage.setItem('albane_token', 'supabase-email-confirmation-pending');
            }

            localStorage.setItem('albane_user', JSON.stringify(user));
            return { success: true, token: data.session?.access_token || 'pending', user };
        }

        const user = {
            id: Date.now(),
            name: form.name,
            email: form.email,
            phone: form.phone,
            role: form.role || 'client',
            specialty: form.specialty || '',
            city: form.city || '',
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name || 'User')}`
        };
        localStorage.setItem('albane_user', JSON.stringify(user));
        localStorage.setItem('albane_token', 'demo');
        return { success: true, token: 'demo', user };
    }

    async getArtisans(params = {}) {
        if (this.isSupabaseEnabled) {
            let query = this.supabase.from('artisans').select('*').order('rating', { ascending: false });
            if (params.category) query = query.or(`category.eq.${params.category},spec.eq.${params.category}`);
            if (params.city) query = query.eq('city', params.city);
            if (params.q) query = query.ilike('name', `%${params.q}%`);
            const { data, error } = await query;
            return error ? { success: false, message: error.message, data: [] } : { success: true, data: (data || []).map((row) => this.normalizeArtisan(row)) };
        }

        let artisans = this._get('albane_artisans');
        if (params.category) artisans = artisans.filter((a) => a.category === params.category || a.spec === params.category);
        if (params.city) artisans = artisans.filter((a) => a.city === params.city);
        if (params.q) {
            const q = params.q.toLowerCase();
            artisans = artisans.filter((a) => a.name.toLowerCase().includes(q) || (a.bio && a.bio.toLowerCase().includes(q)));
        }
        return { success: true, data: artisans };
    }

    async getArtisanById(id) {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.from('artisans').select('*').eq('id', id).maybeSingle();
            return { success: !error && Boolean(data), data: this.normalizeArtisan(data), message: error?.message };
        }

        const artisan = this._get('albane_artisans').find((a) => String(a.id) === String(id));
        return { success: Boolean(artisan), data: artisan || null };
    }

    async addArtisan(data) {
        if (this.isSupabaseEnabled) {
            const payload = {
                name: data.name,
                city: data.city,
                category: data.category || data.specialty,
                spec: data.spec || data.specialty || data.category,
                bio: data.bio || 'حرفي جديد على المنصة.',
                verified: false,
                is_elite: false
            };
            const { data: row, error } = await this.supabase.from('artisans').insert(payload).select('*').single();
            return error ? { success: false, message: error.message } : { success: true, data: this.normalizeArtisan(row) };
        }

        const artisans = this._get('albane_artisans');
        const newArtisan = { id: Date.now(), rating: 5, reviews: 0, exp: 1, verified: false, isElite: false, bio: 'حرفي جديد على المنصة.', ...data };
        artisans.unshift(newArtisan);
        this._set('albane_artisans', artisans);
        await this.addActivity('user-plus', `تم تسجيل حرفي جديد: ${data.name}`, 'الآن', '#10B981');
        return { success: true, data: newArtisan };
    }

    async getTools(params = {}) {
        if (this.isSupabaseEnabled) {
            let query = this.supabase.from('tools').select('*').order('created_at', { ascending: false });
            if (params.category) query = query.eq('category', params.category);
            if (params.brand) query = query.ilike('brand', params.brand);
            if (params.q) query = query.ilike('name', `%${params.q}%`);
            const { data, error } = await query;
            return error ? { success: false, message: error.message, data: [] } : { success: true, data: (data || []).map((row) => this.normalizeTool(row)) };
        }

        let tools = this._get('albane_tools');
        if (params.category) tools = tools.filter((t) => t.category === params.category);
        if (params.brand) tools = tools.filter((t) => t.brand && t.brand.toLowerCase() === params.brand.toLowerCase());
        if (params.q) tools = tools.filter((t) => t.name.toLowerCase().includes(params.q.toLowerCase()));
        return { success: true, data: tools };
    }

    async getToolById(id) {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.from('tools').select('*').eq('id', id).maybeSingle();
            return { success: !error && Boolean(data), data: this.normalizeTool(data), message: error?.message };
        }

        const tool = this._get('albane_tools').find((t) => String(t.id) === String(id));
        return { success: Boolean(tool), data: tool || null };
    }

    async addTool(data) {
        if (this.isSupabaseEnabled) {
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

        const tools = this._get('albane_tools');
        const newTool = { id: Date.now(), ...data };
        tools.unshift(newTool);
        this._set('albane_tools', tools);
        await this.addActivity('package', `منتج جديد في المتجر: ${data.name}`, 'الآن', '#FF3F00');
        return { success: true, data: newTool };
    }

    async deleteTool(id) {
        if (this.isSupabaseEnabled) {
            const { error } = await this.supabase.from('tools').delete().eq('id', id);
            return { success: !error, message: error?.message };
        }

        this._set('albane_tools', this._get('albane_tools').filter((t) => t.id != id));
        return { success: true };
    }

    async getClients() {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.from('profiles').select('*').eq('role', 'client').order('created_at', { ascending: false });
            return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
        }
        return { success: true, data: this._get('albane_clients') };
    }

    async getBookings() {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.from('bookings').select('*').order('created_at', { ascending: false });
            return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
        }
        return { success: true, data: this._get('albane_bookings') };
    }

    async getActivities() {
        if (this.isSupabaseEnabled) {
            const { data, error } = await this.supabase.from('activities').select('*').order('created_at', { ascending: false }).limit(20);
            return error ? { success: false, message: error.message, data: [] } : { success: true, data: data || [] };
        }
        return { success: true, data: this._get('albane_activities') };
    }

    async addActivity(icon, text, time = 'الآن', color = '#FF3F00') {
        if (this.isSupabaseEnabled) {
            await this.supabase.from('activities').insert({ icon, text, time, color });
            return { success: true };
        }

        const acts = this._get('albane_activities');
        acts.unshift({ icon, text, time, color });
        if (acts.length > 20) acts.pop();
        this._set('albane_activities', acts);
        return { success: true };
    }
}

const api = new APIClient();
window.api = api;
