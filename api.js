class APIClient {
    constructor() {
        this.initStorage();
    }

    initStorage() {
        // Force refresh if old cities exist
        const currentArtisans = localStorage.getItem('albane_artisans');
        if (currentArtisans && (currentArtisans.includes('casablanca') || currentArtisans.includes('rabat'))) {
            localStorage.removeItem('albane_artisans');
        }

        if (!localStorage.getItem('albane_artisans')) {
            const defaultArtisans = [
                { id: 1, name: "إسماعيل بناني", city: "taroudant", category: "electricity", spec: "electricity", rating: 4.9, reviews: 142, exp: 12, verified: true, isElite: true, bio: "مختص في الأنظمة الكهربائية الذكية وحلول الطاقة للمنازل والشركات.", status: "نشط" },
                { id: 2, name: "سعد العلمي", city: "agadir", category: "plumbing", spec: "plumbing", rating: 4.8, reviews: 96, exp: 8, verified: true, isElite: false, bio: "خبير في السباكة الحديثة وكشف تسربات المياه بأحدث الأجهزة الإلكترونية.", status: "نشط" },
                { id: 3, name: "يوسف الصادق", city: "marrakech", category: "carpentry", spec: "carpentry", rating: 4.7, reviews: 58, exp: 15, verified: false, isElite: false, bio: "صناعة وتركيب جميع أنواع الأثاث الخشبي والديكورات العصرية بجودة عالية.", status: "نشط" }
            ];
            localStorage.setItem('albane_artisans', JSON.stringify(defaultArtisans));
        }

        if (!localStorage.getItem('albane_clients')) {
            const defaultClients = [
                { name: "محمد جلال", email: "jalal@mail.com", city: "taroudant", count: 12 },
                { name: "ليلى الناصري", email: "layla@mail.com", city: "marrakech", count: 5 }
            ];
            localStorage.setItem('albane_clients', JSON.stringify(defaultClients));
        }

        if (!localStorage.getItem('albane_bookings')) {
            const defaultBookings = [
                { id: "HRF-201", artisan: "إسماعيل بناني", client: "محمد جلال", date: "2026-04-10", status: "accepted" },
                { id: "HRF-202", artisan: "سعد العلمي", client: "أمين طه", date: "2026-04-12", status: "pending" }
            ];
            localStorage.setItem('albane_bookings', JSON.stringify(defaultBookings));
        }

        if (!localStorage.getItem('albane_activities')) {
            const defaultActivities = [
                { icon: "user-plus", text: "تم تسجيل حرفي جديد: كمال الصباغ", time: "منذ 5 دقائق", color: "#10B981" },
                { icon: "calendar-check", text: "حجز جديد #HRF-205 في تارودانت", time: "منذ 15 دقيقة", color: "#6366F1" },
                { icon: "alert-circle", text: "بلاغ من زبون عن تأخر حرفي", time: "منذ ساعة", color: "#EF4444" },
                { icon: "shield-check", text: "تم توثيق حساب: يوسف الكهربائي", time: "منذ ساعتين", color: "#F59E0B" }
            ];
            localStorage.setItem('albane_activities', JSON.stringify(defaultActivities));
        }

        // Initialize Tools if not exists or EMPTY
        const tools = localStorage.getItem('albane_tools');
        if (!tools || JSON.parse(tools).length === 0) {
            const mockTools = [
                { id: 1, name: "Bosch Professional GSR 18V-55", brand: "Bosch", category: "power", categoryLabel: "أدوات كهربائية", description: "مثقاب لاسلكي احترافي 18 فولت، محرك بدون فرش، عزم دوران 55 نيوتن متر.", price: 1850, spec: "18V Lithium-Ion", image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80", badge: "Pro Choice", stock: 10 },
                { id: 2, name: "Makita HR2470 Rotary Hammer", brand: "Makita", category: "power", categoryLabel: "أدوات كهربائية", description: "مطرقة دوارة 780 واط، 3 أوضاع تشغيل (حفر، حفر بالدوران، هدم).", price: 2100, spec: "780W / 24mm", image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80", badge: "Hot", stock: 5 },
                { id: 3, name: "Stanley Hand Tool Set (42pcs)", brand: "Stanley", category: "hand", categoryLabel: "أدوات يدوية", description: "مجموعة أدوات يدوية فاخرة تتضمن مفكات، كماشات، ومطرقة، ومفتاح ربط.", price: 750, spec: "High Carbon Steel", image: "https://images.unsplash.com/photo-1530124560676-470659cb517b?auto=format&fit=crop&q=80", badge: "", stock: 15 },
                { id: 4, name: "Ingco Digital Multimeter", brand: "Ingco", category: "measurement", categoryLabel: "أدوات القياس", description: "جهاز قياس رقمي دقيق مع شاشة LCD وإضاءة خلفية.", price: 280, spec: "Cat III 600V", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80", badge: "New", stock: 20 },
                { id: 5, name: "Safety Helmet & Vest Set", brand: "SafetyPro", category: "safety", categoryLabel: "السلامة", description: "طقم حماية كامل يتضمن خوذة صلبة بفتحات تهوية وسترة عاكسة للضوء.", price: 190, spec: "ANSI Certified", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80", badge: "", stock: 30 },
                { id: 6, name: "Makita 18V LXT Circular Saw", brand: "Makita", category: "power", categoryLabel: "أدوات كهربائية", description: "منشار دائري لاسلكي متطور، يتميز بدقة عالية في القطع.", price: 2450, spec: "5000 RPM", image: "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&q=80", badge: "Pro Choice", stock: 8 },
                { id: 7, name: "Dewalt DWD112 Drill", brand: "Dewalt", category: "power", categoryLabel: "أدوات كهربائية", description: "مثقاب منزلي احترافي عالي الجودة يدعم السرعة المتغيرة للتحكم الكامل.", price: 1200, spec: "700W Power", image: "https://images.unsplash.com/photo-1581147036324-c17da42ef31e?auto=format&fit=crop&q=80", badge: "Sale", stock: 12 },
                { id: 8, name: "Ingco Laser Level", brand: "Ingco", category: "measurement", categoryLabel: "أدوات القياس", description: "ميزان ليزر احترافي بمدى 20 متر، يسهل ضبط الاستقامة في أعمال النجارة والصباغة.", price: 850, spec: "Green Laser / 360", image: "https://images.unsplash.com/photo-1534398079244-67c8ad98f3c7?auto=format&fit=crop&q=80", badge: "New", stock: 18 }
            ];
            localStorage.setItem('albane_tools', JSON.stringify(mockTools));
        }
    }

    _get(key) { return JSON.parse(localStorage.getItem(key) || '[]'); }
    _set(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

    async login(email, password) {
        return new Promise(resolve => {
            setTimeout(() => {
                let role = 'client';
                if (email.includes('admin')) role = 'admin';
                else if (email.includes('artisan')) role = 'artisan';

                const userData = {
                    id: Date.now(),
                    name: email.split('@')[0],
                    email: email,
                    role: role
                };

                localStorage.setItem('albane_token', 'mock-token-123');
                localStorage.setItem('albane_user', JSON.stringify(userData));
                
                resolve({ 
                    success: true, 
                    token: 'mock-token-123',
                    user: userData
                });
            }, 500);
        });
    }

    async register(data) {
        return new Promise(resolve => {
            setTimeout(() => resolve({ success: true }), 500);
        });
    }

    // --- ARTISANS ---
    async getArtisans(params = {}) {
        await new Promise(r => setTimeout(r, 400));
        let artisans = this._get('albane_artisans');
        
        if (params.category) artisans = artisans.filter(a => a.category === params.category || a.spec === params.category);
        if (params.city) artisans = artisans.filter(a => a.city === params.city);
        if (params.q) {
            const q = params.q.toLowerCase();
            artisans = artisans.filter(a => a.name.toLowerCase().includes(q) || (a.bio && a.bio.toLowerCase().includes(q)));
        }
        
        return { success: true, data: artisans };
    }

    async getArtisanById(id) {
        const artisans = this._get('albane_artisans');
        const artisan = artisans.find(a => a.id == id);
        return { success: !!artisan, data: artisan };
    }

    async addArtisan(data) {
        const artisans = this._get('albane_artisans');
        const newArtisan = { 
            id: Date.now(), 
            rating: 5.0,
            reviews: 0,
            exp: 1,
            verified: false,
            isElite: false,
            bio: "حرفي جديد على المنصة.",
            ...data 
        };
        artisans.unshift(newArtisan);
        this._set('albane_artisans', artisans);
        this.addActivity("user-plus", `تم تسجيل حرفي جديد: ${data.name}`, "الآن", "#10B981");
        return { success: true, data: newArtisan };
    }

    // --- TOOLS ---
    async getTools(params = {}) {
        await new Promise(r => setTimeout(r, 400));
        let tools = this._get('albane_tools');
        
        if (params.category) tools = tools.filter(t => t.category === params.category);
        if (params.brand) tools = tools.filter(t => t.brand && t.brand.toLowerCase() === params.brand.toLowerCase());
        if (params.q) tools = tools.filter(t => t.name.toLowerCase().includes(params.q.toLowerCase()));

        return { success: true, data: tools };
    }
    async getToolById(id) {
        await new Promise(r => setTimeout(r, 250));
        const tools = this._get('albane_tools');
        const tool = tools.find(t => String(t.id) === String(id));
        return { success: !!tool, data: tool || null };
    }

    async addTool(data) {
        const tools = this._get('albane_tools');
        const newTool = { id: Date.now(), ...data };
        tools.unshift(newTool);
        this._set('albane_tools', tools);
        this.addActivity("package", `منتج جديد في المتجر: ${data.name}`, "الآن", "#FF3F00");
        return { success: true, data: newTool };
    }

    async deleteTool(id) {
        let tools = this._get('albane_tools');
        tools = tools.filter(t => t.id != id);
        this._set('albane_tools', tools);
        return { success: true };
    }

    // --- CLIENTS / BOOKINGS ---
    async getClients() { return { success: true, data: this._get('albane_clients') }; }
    async getBookings() { return { success: true, data: this._get('albane_bookings') }; }
    
    // --- ACTIVITIES ---
    async getActivities() { return { success: true, data: this._get('albane_activities') }; }
    async addActivity(icon, text, time, color) {
        const acts = this._get('albane_activities');
        acts.unshift({ icon, text, time, color });
        if(acts.length > 20) acts.pop();
        this._set('albane_activities', acts);
    }
}
const api = new APIClient();
