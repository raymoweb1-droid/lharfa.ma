const fs = require('fs');
let s = fs.readFileSync('translations.js', 'utf8');

const arKeys = {
    new_order: "طلب جديد",
    accepted: "مقبول",
    date_label: "التاريخ",
    location_label: "الموقع",
    taroudant_area: "تارودانت، حي السلام",
    estimated_price: "السعر المقدر",
    reject: "رفض",
    accept_now: "قبول الآن",
    available_for_orders: "متاح لاستقبال الطلبات",
    press_to_change: "اضغط لتغيير حالة التوفر",
    available: "متاح",
    recent_orders: "آخر الطلبات",
    all_orders: "الكل",
    pending: "قيد الانتظار",
    upgrade_account: "طور حسابك الاحترافي",
    subscription_desc: "احصل على المزيد من الطلبات وميزات حصرية لتنمية عملك.",
    basic_plan: "الباقة العادية",
    premium_plan: "الباقة الاحترافية",
    feature_1: "ظهور في نتائج البحث",
    feature_2: "استقبال طلبات محدودة",
    feature_3: "أولوية الظهور للزبائن",
    feature_4: "طلبات غير محدودة",
    feature_5: "دعم فني مخصص",
    current_plan: "باقتك الحالية",
    upgrade_now: "اشترك الآن",
    view_public_profile: "مشاهدة البروفايل",
    edit_profile: "تعديل المعلومات",
    daily_overview: "إليك نظرة سريعة على نشاطك اليوم.",
    daily_overview_client: "إدارة حجوزاتك وطلباتك بكل سهولة.",
};

const frKeys = {
    new_order: "Nouvelle commande",
    accepted: "Acceptée",
    date_label: "Date",
    location_label: "Lieu",
    taroudant_area: "Taroudant, Quartier Salam",
    estimated_price: "Prix estimé",
    reject: "Refuser",
    accept_now: "Accepter maintenant",
    available_for_orders: "Disponible pour les commandes",
    press_to_change: "Cliquez pour changer votre statut",
    available: "Disponible",
    recent_orders: "Dernières commandes",
    all_orders: "Tout",
    pending: "En attente",
    upgrade_account: "Améliorez votre compte professionnel",
    subscription_desc: "Obtenez plus de commandes et des fonctionnalités exclusives pour développer votre activité.",
    basic_plan: "Forfait Standard",
    premium_plan: "Forfait Professionnel",
    feature_1: "Apparaître dans les résultats de recherche",
    feature_2: "Recevoir des commandes limitées",
    feature_3: "Priorité d'affichage aux clients",
    feature_4: "Commandes illimitées",
    feature_5: "Support technique dédié",
    current_plan: "Votre forfait actuel",
    upgrade_now: "S'abonner maintenant",
    view_public_profile: "Voir le profil",
    edit_profile: "Modifier les informations",
    daily_overview: "Voici un aperçu rapide de votre activité aujourd'hui.",
    daily_overview_client: "Gérez vos réservations et commandes facilement.",
};

const enKeys = {
    new_order: "New Order",
    accepted: "Accepted",
    date_label: "Date",
    location_label: "Location",
    taroudant_area: "Taroudant, Hay Salam",
    estimated_price: "Estimated Price",
    reject: "Reject",
    accept_now: "Accept Now",
    available_for_orders: "Available for orders",
    press_to_change: "Click to change your availability",
    available: "Available",
    recent_orders: "Recent Orders",
    all_orders: "All",
    pending: "Pending",
    upgrade_account: "Upgrade Your Professional Account",
    subscription_desc: "Get more orders and exclusive features to grow your business.",
    basic_plan: "Standard Plan",
    premium_plan: "Professional Plan",
    feature_1: "Appear in search results",
    feature_2: "Receive limited orders",
    feature_3: "Priority display for customers",
    feature_4: "Unlimited orders",
    feature_5: "Dedicated technical support",
    current_plan: "Your current plan",
    upgrade_now: "Subscribe Now",
    view_public_profile: "View Profile",
    edit_profile: "Edit Information",
    daily_overview: "Here is a quick overview of your activity today.",
    daily_overview_client: "Manage your bookings and orders easily.",
};

function insertKeys(src, lang, obj) {
    let keyStr = lang + ': {';
    let idx = src.indexOf(keyStr);
    if (idx === -1) return src;
    let ins = Object.keys(obj).map(k => '        ' + k + ': "' + obj[k].replace(/"/g, '\\"') + '",').join('\n') + '\n';
    return src.slice(0, idx + keyStr.length) + '\n' + ins + src.slice(idx + keyStr.length);
}

s = insertKeys(s, 'ar', arKeys);
s = insertKeys(s, 'fr', frKeys);
s = insertKeys(s, 'en', enKeys);

fs.writeFileSync('translations.js', s);
console.log('Done!');
