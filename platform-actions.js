/**
 * lharfa.ma - Shared button actions
 * Keeps common CTAs, placeholders, and small UI actions alive across pages.
 */
(function () {
    const messages = {
        ar: {
            soon: 'هذه الخاصية ستتوفر قريباً.',
            newsletterEmpty: 'الرجاء إدخال بريد إلكتروني صحيح.',
            newsletterDone: 'شكراً لك! تم تسجيل بريدك في القائمة البريدية.',
            forgotPrompt: 'أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور.',
            forgotDone: 'تم إرسال تعليمات استرجاع كلمة المرور إذا كان البريد مسجلاً لدينا.',
            copied: 'تم النسخ بنجاح.',
            notifications: 'لا توجد إشعارات جديدة حالياً.',
            currentPlan: 'هذه هي باقتك الحالية.',
            adminEdit: 'وضع التعديل التجريبي جاهز. اربطه بالـ API عند تفعيل الإدارة الحقيقية.',
            adminDetails: 'سيتم فتح تفاصيل هذا الملف عند ربط لوحة الإدارة بالبيانات الحية.'
        },
        fr: {
            soon: 'Cette fonctionnalité sera disponible bientôt.',
            newsletterEmpty: 'Veuillez saisir une adresse e-mail valide.',
            newsletterDone: 'Merci ! Votre e-mail a été ajouté à la newsletter.',
            forgotPrompt: 'Saisissez votre e-mail pour recevoir un lien de réinitialisation.',
            forgotDone: 'Les instructions ont été envoyées si cet e-mail existe dans notre système.',
            copied: 'Copié avec succès.',
            notifications: 'Aucune nouvelle notification pour le moment.',
            currentPlan: 'Ceci est votre offre actuelle.',
            adminEdit: "Le mode édition est prêt. Connectez-le à l'API quand l'administration réelle sera activée.",
            adminDetails: 'Les détails seront ouverts une fois le tableau de bord connecté aux données réelles.'
        },
        en: {
            soon: 'This feature will be available soon.',
            newsletterEmpty: 'Please enter a valid email address.',
            newsletterDone: 'Thank you! Your email has been added to the newsletter.',
            forgotPrompt: 'Enter your email and we will send a password reset link.',
            forgotDone: 'Reset instructions were sent if that email exists in our system.',
            copied: 'Copied successfully.',
            notifications: 'No new notifications right now.',
            currentPlan: 'This is your current plan.',
            adminEdit: 'Demo edit mode is ready. Connect it to the API when live admin is enabled.',
            adminDetails: 'Details will open once the admin dashboard is connected to live data.'
        }
    };

    function lang() {
        return ['ar', 'fr', 'en'].includes(localStorage.getItem('albane_lang')) ? localStorage.getItem('albane_lang') : 'ar';
    }

    function msg(key) {
        return (messages[lang()] && messages[lang()][key]) || messages.ar[key] || key;
    }

    function toast(text, type = 'info') {
        const existing = document.querySelector('.platform-toast');
        if (existing) existing.remove();

        const el = document.createElement('div');
        el.className = 'platform-toast';
        el.textContent = text;
        el.style.cssText = [
            'position:fixed',
            'left:50%',
            'bottom:calc(24px + env(safe-area-inset-bottom, 0px))',
            'transform:translateX(-50%)',
            'z-index:99999',
            'max-width:min(420px, calc(100vw - 28px))',
            'padding:14px 18px',
            'border-radius:16px',
            'background:' + (type === 'error' ? '#DC2626' : '#08111F'),
            'color:white',
            'box-shadow:0 18px 45px rgba(0,0,0,.28)',
            'font-family:Tajawal, Arial, sans-serif',
            'font-weight:800',
            'font-size:14px',
            'line-height:1.5',
            'text-align:center'
        ].join(';');
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3200);
    }

    function validEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
    }

    function subscribeNewsletter(input) {
        const field = input || document.querySelector('.footer-cta-banner input[type="email"], #newsletterEmail');
        const email = field ? field.value.trim() : '';
        if (!validEmail(email)) {
            toast(msg('newsletterEmpty'), 'error');
            if (field) field.focus();
            return false;
        }

        const subscribers = JSON.parse(localStorage.getItem('lharfa_newsletter') || '[]');
        if (!subscribers.includes(email)) subscribers.push(email);
        localStorage.setItem('lharfa_newsletter', JSON.stringify(subscribers));
        if (field) field.value = '';
        toast(msg('newsletterDone'));
        return true;
    }

    function forgotPassword() {
        const emailField = document.getElementById('loginEmail');
        const current = emailField ? emailField.value.trim() : '';
        const email = validEmail(current) ? current : prompt(msg('forgotPrompt'), current);
        if (!validEmail(email)) {
            toast(msg('newsletterEmpty'), 'error');
            return false;
        }
        localStorage.setItem('lharfa_password_reset_email', email);
        toast(msg('forgotDone'));
        return true;
    }

    function copyText(text) {
        if (navigator.clipboard && text) {
            navigator.clipboard.writeText(text).then(() => toast(msg('copied'))).catch(() => toast(text));
        } else if (text) {
            toast(text);
        }
    }

    window.PlatformActions = {
        toast,
        notify: (keyOrText) => toast(msg(keyOrText) === keyOrText ? keyOrText : msg(keyOrText)),
        subscribeNewsletter,
        forgotPassword,
        copyText,
        showNotifications: () => toast(msg('notifications')),
        currentPlan: () => toast(msg('currentPlan')),
        adminEdit: () => toast(msg('adminEdit')),
        adminDetails: () => toast(msg('adminDetails')),
        soon: () => toast(msg('soon'))
    };
})();
