const fs = require('fs');
let cnt = fs.readFileSync('translations.js', 'utf8');

const arAdds = {
    home_page_title: 'lharfa.ma | منصتك الموثوقة لخدمات الصيانة والمنزل بالمغرب',
    artisan_dashboard_page_title: 'لوحة التحكم للحرفي | lharfa.ma',
    artisan_profile_page_title: 'الملف الشخصي | lharfa.ma',
    artisans_page_title: 'تصفح الحرفيين | lharfa.ma',
    client_dashboard_page_title: 'لوحة تحكم الزبون | lharfa.ma',
    contact_page_title: 'تواصل معنا | lharfa.ma',
    faq_page_title: 'الأسئلة الشائعة | lharfa.ma',
    login_page_title: 'تسجيل الدخول | lharfa.ma',
    privacy_page_title: 'سياسة الخصوصية | lharfa.ma',
    product_detail_page_title: 'تفاصيل المنتج | lharfa.ma',
    register_page_title: 'إنشاء حساب | lharfa.ma',
    shop_page_title: 'متجر الأدوات الاحترافي | lharfa.ma',
    terms_page_title: 'الشروط والأحكام | lharfa.ma'
};

const frAdds = {
    home_page_title: 'lharfa.ma | Votre plateforme pour les services domestiques',
    artisan_dashboard_page_title: 'Tableau de bord Artisan | lharfa.ma',
    artisan_profile_page_title: 'Profil | lharfa.ma',
    artisans_page_title: 'Trouver un Artisan | lharfa.ma',
    client_dashboard_page_title: 'Tableau de bord Client | lharfa.ma',
    contact_page_title: 'Contactez-nous | lharfa.ma',
    faq_page_title: 'FAQ | lharfa.ma',
    login_page_title: 'Connexion | lharfa.ma',
    privacy_page_title: 'Confidentialité | lharfa.ma',
    product_detail_page_title: 'Détails du produit | lharfa.ma',
    register_page_title: 'S\'inscrire | lharfa.ma',
    shop_page_title: 'Boutique Pro | lharfa.ma',
    terms_page_title: 'Conditions d\'utilisation | lharfa.ma'
};

const enAdds = {
    home_page_title: 'lharfa.ma | Your Platform for Home Services',
    artisan_dashboard_page_title: 'Artisan Dashboard | lharfa.ma',
    artisan_profile_page_title: 'Profile | lharfa.ma',
    artisans_page_title: 'Find Artisans | lharfa.ma',
    client_dashboard_page_title: 'Client Dashboard | lharfa.ma',
    contact_page_title: 'Contact Us | lharfa.ma',
    faq_page_title: 'FAQ | lharfa.ma',
    login_page_title: 'Login | lharfa.ma',
    privacy_page_title: 'Privacy Policy | lharfa.ma',
    product_detail_page_title: 'Product Details | lharfa.ma',
    register_page_title: 'Sign Up | lharfa.ma',
    shop_page_title: 'Pro Shop | lharfa.ma',
    terms_page_title: 'Terms of Service | lharfa.ma'
};

function insertAttr(source, lang, obj) {
    let keyStr = lang + ': {';
    let idx = source.indexOf(keyStr);
    if(idx === -1) return source;
    let ins = Object.keys(obj).map(k => '        ' + k + ': "' + obj[k].replace(/"/g, '\\"') + '",').join('\n') + '\n';
    return source.slice(0, idx + keyStr.length) + '\n' + ins + source.slice(idx + keyStr.length);
}

cnt = insertAttr(cnt, 'ar', arAdds);
cnt = insertAttr(cnt, 'fr', frAdds);
cnt = insertAttr(cnt, 'en', enAdds);

fs.writeFileSync('translations.js', cnt);
console.log("Translations updated!");
