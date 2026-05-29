const fs = require('fs');

let transStr = fs.readFileSync('translations.js', 'utf8');

const arPages = {
    faq_client_q1: 'هل الموقع مجاني للزبائن؟',
    faq_client_a1: 'نعم، استخدام الموقع للبحث عن الحرفيين والتواصل معهم مجاني تماماً للزبائن. أنت تدفع فقط ثمن الخدمة التي يقدمها الحرفي.',
    faq_client_q2: 'كيف أتأكد من جودة عمل الحرفي؟',
    faq_client_a2: 'يمكنك الاطلاع على تقييمات الزبائن السابقين في ملف الحرفي، كما يمكنك التحقق من علامة "موثق" التي تعني أننا تأكدنا من هوية الحرفي وأعماله السابقة.',
    faq_client_q3: 'كيف يتم الدفع؟',
    faq_client_a3: 'الدفع يتم مباشرة للحرفي عند انتهاء العمل وبناءً على ما يتم الاتفاق عليه بينكما. المنصة لا تتدخل حالياً في عمليات الدفع المالي.'
};

const frPages = {
    faq_client_q1: 'Le site est-il gratuit pour les clients ?',
    faq_client_a1: 'Oui, l\'utilisation du site pour rechercher et contacter des artisans est totalement gratuite pour les clients. Vous ne payez que le prix du service fourni par l\'artisan.',
    faq_client_q2: 'Comment s\'assurer de la qualité du travail de l\'artisan ?',
    faq_client_a2: 'Vous pouvez consulter les avis des anciens clients sur le profil de l\'artisan, et vous pouvez également vérifier le badge "Vérifié" qui signifie que nous avons confirmé l\'identité de l\'artisan et ses travaux précédents.',
    faq_client_q3: 'Comment s\'effectue le paiement ?',
    faq_client_a3: 'Le paiement est effectué directement à l\'artisan à la fin des travaux, selon ce qui a été convenu entre vous. La plateforme n\'intervient pas actuellement dans les transactions financières.'
};

const enPages = {
    faq_client_q1: 'Is the site free for customers?',
    faq_client_a1: 'Yes, using the site to search for and contact artisans is completely free for customers. You only pay for the service provided by the artisan.',
    faq_client_q2: 'How can I ensure the quality of the artisan\'s work?',
    faq_client_a2: 'You can check the reviews of previous customers on the artisan\'s profile, and you can also look for the "Verified" badge which means we have confirmed the artisan\'s identity and past work.',
    faq_client_q3: 'How is payment handled?',
    faq_client_a3: 'Payment is made directly to the artisan upon completion of the work, based on what is agreed between you. The platform is not currently involved in financial transactions.'
};

function insertAttr(source, lang, obj) {
    let keyStr = lang + ': {';
    let idx = source.indexOf(keyStr);
    if(idx === -1) return source;
    let ins = Object.keys(obj).map(k => '        ' + k + ': "' + obj[k].replace(/"/g, '\\"') + '",').join('\n') + '\n';
    return source.slice(0, idx + keyStr.length) + '\n' + ins + source.slice(idx + keyStr.length);
}

transStr = insertAttr(transStr, 'ar', arPages);
transStr = insertAttr(transStr, 'fr', frPages);
transStr = insertAttr(transStr, 'en', enPages);

fs.writeFileSync('translations.js', transStr);
console.log("faq_translations updated!");
