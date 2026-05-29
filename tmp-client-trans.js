const fs = require('fs');
let s = fs.readFileSync('translations.js', 'utf8');

const arKeys = {
    completed: "مكتمل",
    price_label: "السعر",
    message_btn: "مراسلة",
    rate_btn: "تقييم",
    booking_details: "تفاصيل الحجز",
    years_exp: "سنة خبرة",
    changes_saved_success: "تم حفظ التغييرات بنجاح",
    availability_updated: "تم تحديث التوفر",
    avatar_updated: "تم تحديث الصورة الشخصية",
    thanks_review: "شكراً على تقييمك!",
};
const frKeys = {
    completed: "Terminée",
    price_label: "Prix",
    message_btn: "Contacter",
    rate_btn: "Évaluer",
    booking_details: "Détails de la réservation",
    years_exp: "ans d'expérience",
    changes_saved_success: "Modifications enregistrées avec succès",
    availability_updated: "Disponibilité mise à jour",
    avatar_updated: "Photo de profil mise à jour",
    thanks_review: "Merci pour votre avis !",
};
const enKeys = {
    completed: "Completed",
    price_label: "Price",
    message_btn: "Message",
    rate_btn: "Rate",
    booking_details: "Booking Details",
    years_exp: "years of experience",
    changes_saved_success: "Changes saved successfully",
    availability_updated: "Availability updated",
    avatar_updated: "Profile picture updated",
    thanks_review: "Thank you for your review!",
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
