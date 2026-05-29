/**
 * lharfa.ma - Shared Dashboard Logic
 * Handles common tasks for both Artisan and Client dashboards.
 */

const DashboardManager = {
    user: JSON.parse(localStorage.getItem('albane_user') || localStorage.getItem('albane_user') || '{}'),
    token: localStorage.getItem('albane_token') || localStorage.getItem('albane_token'),

    init() {
        if (!this.token) {
            window.location.href = 'login.html';
            return;
        }
        this.updateHeader();
        this.updateLangLabel();
        this.setupEventListeners();
        window.I18nManager.updateDOM();
        if (window.lucide) window.lucide.createIcons();
    },

    updateLangLabel() {
        const lang = localStorage.getItem('albane_lang') || localStorage.getItem('albane_lang') || 'ar';
        const label = document.getElementById('currentLangLabel');
        if (label) {
            label.textContent = lang.toUpperCase();
        }
    },

    updateHeader() {
        const nameHeader = document.getElementById('userNameHeader');
        const initialHeader = document.getElementById('userInitialHeader');
        if (nameHeader && this.user.name) {
            nameHeader.textContent = this.user.name.split(' ')[0];
        }
        if (initialHeader && this.user.name) {
            initialHeader.textContent = this.user.name.charAt(0).toUpperCase();
        }
    },

    switchTab(tabId, el) {
        document.querySelectorAll('.tab-section').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(l => l.classList.remove('active'));
        
        const targetTab = document.getElementById(tabId);
        if (targetTab) targetTab.classList.add('active');

        if (el) {
            el.classList.add('active');
        } else {
            const link = document.querySelector(`.nav-item[data-tab="${tabId}"]`) || 
                         document.querySelector(`.nav-item[onclick*="${tabId}"]`);
            if (link) link.classList.add('active');
        }

        if (window.lucide) window.lucide.createIcons();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Mobile Sidebar Auto-Close
        const sidebar = document.querySelector('.sidebar');
        if (sidebar && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    },

    showToast(msgKey, type = 'info') {
        const msg = window.I18nManager.getString(msgKey) || msgKey;
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type} show`;
        const icon = type === 'success' ? 'check-circle' : (type === 'error' ? 'alert-circle' : 'info');
        
        toast.innerHTML = `<i data-lucide="${icon}"></i><span>${msg}</span>`;
        container.appendChild(toast);
        
        if (window.lucide) window.lucide.createIcons();

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    },

    logout() {
        localStorage.removeItem('albane_token');
        localStorage.removeItem('albane_user');
        localStorage.removeItem('albane_token');
        localStorage.removeItem('albane_user');
        window.location.href = 'index.html';
    },

    setupEventListeners() {
        // Toggle Sidebar for mobile
        const toggleBtn = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');
        if (toggleBtn && sidebar) {
            toggleBtn.onclick = () => sidebar.classList.toggle('active');
        }

        // Close Modals on overlay click
        window.onclick = (event) => {
            if (event.target.classList.contains('modal-overlay')) {
                event.target.classList.remove('open');
            }
        };
    }
};

// Initialize Dashboard Manager
document.addEventListener('DOMContentLoaded', () => DashboardManager.init());
