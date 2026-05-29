const fs = require('fs');

// 1. Update translations.js
let transStr = fs.readFileSync('translations.js', 'utf8');

const arPages = {
    terms_title_main: 'الشروط والأحكام',
    terms_subtitle: 'يرجى القراءة بعناية لضمان أفضل تجربة في منصة حرفة',
    terms_sec1: '1. مقدمة',
    terms_sec1_desc: 'مرحباً بكم في lharfa.ma، المنصة التي تربط بين أصحاب المنازل والحرفيين المهرة. باستخدامك لمنصتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية.',
    terms_sec2: '2. دور المنصة',
    terms_sec2_desc: 'lharfa.ma هي منصة وسيطة فقط. نحن نوفر الأدوات اللازمة للبحث والتواصل والحجز، ولكننا لسنا طرفاً في العقد المباشر بين الزبون والحرفي.',
    terms_sec2_li1: 'المنصة لا تتحمل مسؤولية جودة العمل النهائية.',
    terms_sec2_li2: 'المناقشات المادية تتم مباشرة بين الطرفين.',
    terms_sec2_li3: 'نحن نقوم بتوثيق الحسابات بناءً على بيانات الهوية، لكننا لا نضمن السلوك الشخصي.',
    terms_sec3: '3. التزامات الحرفي',
    terms_sec3_li1: 'الالتزام بتقديم معلومات حقيقية وصور واقعية للأعمال السابقة.',
    terms_sec3_li2: 'الاحترام التام للمواعيد المتفق عليها مع الزبناء.',
    terms_sec3_li3: 'تقديم الخدمة بكل أمانة واحترافية.',
    terms_sec4: '4. التزامات الزبون',
    terms_sec4_li1: 'تقديم وصف دقيق للخدمة المطلوبة.',
    terms_sec4_li2: 'توفير بيئة عمل آمنة ومناسبة للحرفي.',
    terms_sec4_li3: 'دفع المبلغ المتفق عليه فور انتهاء الخدمة.',
    terms_sec5: '5. فض النزاعات',
    terms_sec5_desc: 'في حالة وقوع خلاف، نشجع الطرفين على الحل الودي. في الحالات المستعصية، يمكن التواصل مع إدارة المنصة للوساطة أو تجميد حساب الطرف المخل بالقوانين.',
    btn_back_home: 'العودة للرئيسية',

    privacy_title_main: 'سياسة الخصوصية',
    privacy_subtitle: 'خصوصية بياناتكم هي أولويتنا القصوى في lharfa.ma',
    privacy_sec1: '1. البيانات التي نجمعها',
    privacy_sec1_desc: 'نقوم بجمع البيانات الضرورية فقط لضمان تواصل فعال بين الزبناء والحرفيين، وتشمل:',
    privacy_sec1_li1: 'الاسم الكامل ومعلومات الاتصال (الهاتف والبريد الإلكتروني).',
    privacy_sec1_li2: 'الموقع الجغرافي (على مستوى المدينة) لتوجيه الخدمة.',
    privacy_sec1_li3: 'صور الأعمال (بالنسبة للحرفيين) ومعلومات التخصص.',
    privacy_sec2: '2. كيف نستخدم بياناتكم',
    privacy_sec2_desc: 'تستخدم البيانات للأغراض التالية:',
    privacy_sec2_li1: 'تسهيل عملية الحجز والتواصل المباشر.',
    privacy_sec2_li2: 'تحسين جودة الخدمات المقدمة وبناء الثقة عبر التقييمات.',
    privacy_sec2_li3: 'إرسال تنبيهات بخصوص الطلبات الجديدة أو الرسائل.',
    privacy_sec3: '3. حماية البيانات',
    privacy_sec3_desc: 'نحن نستخدم تقنيات متطورة لتشفير وحماية بياناتكم من أي وصول غير مصرح به. لا نقوم إطلاقاً ببيع بياناتكم الشخصية لأطراف ثالثة لأغراض تسويقية.',
    privacy_sec4: '4. مشاركة المعلومات',
    privacy_sec4_desc: 'يتم مشاركة رقم هاتفك واسمك فقط مع الطرف الآخر عند تأكيد حجز الخدمة، وذلك لتمكين التواصل لإتمام العمل.',
    privacy_sec5: '5. اتصل بنا',
    privacy_sec5_desc: 'إذا كان لديك أي سؤال بخصوص خصوصية بياناتك، يمكنك التواصل معنا عبر صفحة الاتصال أو البريد الإلكتروني المخصص.'
};

const frPages = {
    terms_title_main: 'Conditions Générales',
    terms_subtitle: 'Veuillez lire attentivement pour garantir la meilleure expérience sur lharfa.ma',
    terms_sec1: '1. Introduction',
    terms_sec1_desc: 'Bienvenue sur lharfa.ma, la plateforme qui connecte les propriétaires et les artisans qualifiés. En utilisant notre plateforme, vous acceptez de respecter les conditions générales suivantes.',
    terms_sec2: '2. Rôle de la plateforme',
    terms_sec2_desc: 'lharfa.ma est uniquement une plateforme d\'intermédiation. Nous fournissons les outils nécessaires pour rechercher, communiquer et réserver, mais nous ne sommes pas partie au contrat direct entre le client et l\'artisan.',
    terms_sec2_li1: 'La plateforme n\'est pas responsable de la qualité finale du travail.',
    terms_sec2_li2: 'Les discussions financières ont lieu directement entre les deux parties.',
    terms_sec2_li3: 'Nous vérifions les comptes sur la base des données d\'identité, mais nous ne garantissons pas le comportement personnel.',
    terms_sec3: '3. Obligations de l\'artisan',
    terms_sec3_li1: 'Engagement à fournir des informations véridiques et des photos réelles des travaux précédents.',
    terms_sec3_li2: 'Respect total des rendez-vous convenus avec les clients.',
    terms_sec3_li3: 'Fournir le service avec honnêteté et professionnalisme.',
    terms_sec4: '4. Obligations du client',
    terms_sec4_li1: 'Fournir une description précise du service requis.',
    terms_sec4_li2: 'Fournir un environnement de travail sûr et adapté à l\'artisan.',
    terms_sec4_li3: 'Payer le montant convenu dès la fin de la prestation.',
    terms_sec5: '5. Résolution des litiges',
    terms_sec5_desc: 'En cas de litige, nous encourageons les deux parties à trouver une solution à l\'amiable. Dans les cas difficiles, vous pouvez contacter l\'administration de la plateforme pour médiation ou suspension du compte.',
    btn_back_home: 'Retour à l\'accueil',

    privacy_title_main: 'Politique de Confidentialité',
    privacy_subtitle: 'La confidentialité de vos données est notre priorité absolue chez lharfa.ma',
    privacy_sec1: '1. Données que nous collectons',
    privacy_sec1_desc: 'Nous collectons uniquement les données nécessaires pour assurer une communication efficace entre clients et artisans, y compris :',
    privacy_sec1_li1: 'Nom complet et coordonnées (téléphone et e-mail).',
    privacy_sec1_li2: 'Localisation géographique (au niveau de la ville) pour orienter le service.',
    privacy_sec1_li3: 'Photos des réalisations (pour les artisans) et détails de spécialité.',
    privacy_sec2: '2. Comment nous utilisons vos données',
    privacy_sec2_desc: 'Les données sont utilisées aux fins suivantes :',
    privacy_sec2_li1: 'Faciliter le processus de réservation et de communication directe.',
    privacy_sec2_li2: 'Améliorer la qualité des services et instaurer la confiance via les avis.',
    privacy_sec2_li3: 'Envoyer des notifications concernant les nouvelles commandes ou messages.',
    privacy_sec3: '3. Protection des données',
    privacy_sec3_desc: 'Nous utilisons des technologies avancées pour crypter et protéger vos données contre tout accès non autorisé. Nous ne vendons jamais vos données personnelles à des tiers à des fins marketing.',
    privacy_sec4: '4. Partage des informations',
    privacy_sec4_desc: 'Votre numéro de téléphone et votre nom ne sont partagés avec l\'autre partie que lors de la confirmation du service, pour permettre la communication.',
    privacy_sec5: '5. Contactez-nous',
    privacy_sec5_desc: 'Si vous avez des questions concernant la confidentialité de vos données, vous pouvez nous contacter via la page de contact ou par e-mail.'
};

const enPages = {
    terms_title_main: 'Terms & Conditions',
    terms_subtitle: 'Please read carefully to ensure the best experience on lharfa.ma',
    terms_sec1: '1. Introduction',
    terms_sec1_desc: 'Welcome to lharfa.ma, the platform that connects homeowners and skilled artisans. By using our platform, you agree to abide by the following terms and conditions.',
    terms_sec2: '2. Role of the Platform',
    terms_sec2_desc: 'lharfa.ma is purely an intermediary platform. We provide the tools needed to search, communicate, and book, but we are not a party to the direct contract between the customer and the artisan.',
    terms_sec2_li1: 'The platform is not responsible for the final quality of work.',
    terms_sec2_li2: 'Financial discussions take place directly between both parties.',
    terms_sec2_li3: 'We verify accounts based on identity data, but we do not guarantee personal behavior.',
    terms_sec3: '3. Artisan Obligations',
    terms_sec3_li1: 'Commitment to providing truthful information and real photos of past work.',
    terms_sec3_li2: 'Strict adherence to appointments agreed with customers.',
    terms_sec3_li3: 'Providing the service with honesty and professionalism.',
    terms_sec4: '4. Customer Obligations',
    terms_sec4_li1: 'Provide an accurate description of the required service.',
    terms_sec4_li2: 'Provide a safe and suitable working environment for the artisan.',
    terms_sec4_li3: 'Pay the agreed amount immediately upon completion of the service.',
    terms_sec5: '5. Dispute Resolution',
    terms_sec5_desc: 'In the event of a dispute, we encourage both parties to reach an amicable solution. In difficult cases, you can contact platform management for mediation or account suspension.',
    btn_back_home: 'Back to Home',

    privacy_title_main: 'Privacy Policy',
    privacy_subtitle: 'Your data privacy is our top priority at lharfa.ma',
    privacy_sec1: '1. Data we collect',
    privacy_sec1_desc: 'We collect only the data necessary to ensure effective communication between clients and artisans, including:',
    privacy_sec1_li1: 'Full name and contact information (phone and email).',
    privacy_sec1_li2: 'Geographic location (at city level) to direct the service.',
    privacy_sec1_li3: 'Photos of previous work (for artisans) and specialty info.',
    privacy_sec2: '2. How we use your data',
    privacy_sec2_desc: 'Data is used for the following purposes:',
    privacy_sec2_li1: 'Facilitating the booking process and direct communication.',
    privacy_sec2_li2: 'Improving service quality and building trust through reviews.',
    privacy_sec2_li3: 'Sending alerts regarding new requests or messages.',
    privacy_sec3: '3. Data Protection',
    privacy_sec3_desc: 'We use advanced technologies to encrypt and protect your data from unauthorized access. We never sell your personal data to third parties for marketing purposes.',
    privacy_sec4: '4. Information Sharing',
    privacy_sec4_desc: 'Your phone number and name are only shared with the other party when the service is confirmed, to enable communication.',
    privacy_sec5: '5. Contact Us',
    privacy_sec5_desc: 'If you have any questions regarding your data privacy, you can contact us via the contact page or email.'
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

// 2. Update terms.html
let termsHtml = fs.readFileSync('terms.html', 'utf8');

const termsReplacements = {
    '<h1 style="font-size: 42px; font-weight: 900;">الشروط والأحكام</h1>': '<h1 data-i18n="terms_title_main" style="font-size: 42px; font-weight: 900;">الشروط والأحكام</h1>',
    '<p style="opacity: 0.7; font-size: 18px; margin-top: 10px;">يرجى القراءة بعناية لضمان أفضل تجربة في منصة\\s*حرفة</p>': '<p data-i18n="terms_subtitle" style="opacity: 0.7; font-size: 18px; margin-top: 10px;">يرجى القراءة بعناية لضمان أفضل تجربة في منصة حرفة</p>',
    '<h2><i data-lucide="info"></i> 1\\. مقدمة</h2>': '<h2><i data-lucide="info"></i> <span data-i18n="terms_sec1">1. مقدمة</span></h2>',
    '<p>مرحباً بكم في lharfa\\.ma، المنصة التي تربط بين أصحاب المنازل والحرفيين المهرة\\. باستخدامك لمنصتنا، فإنك\\s*توافق على الالتزام بالشروط والأحكام التالية\\.</p>': '<p data-i18n="terms_sec1_desc">مرحباً بكم في lharfa.ma، المنصة التي تربط بين أصحاب المنازل والحرفيين المهرة. باستخدامك لمنصتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية.</p>',
    '<h2><i data-lucide="star"></i> 2\\. دور المنصة</h2>': '<h2><i data-lucide="star"></i> <span data-i18n="terms_sec2">2. دور المنصة</span></h2>',
    '<p>lharfa\\.ma هي منصة وسيطة فقط\\. نحن نوفر الأدوات اللازمة للبحث والتواصل والحجز، ولكننا لسنا طرفاً في العقد\\s*المباشر بين الزبون والحرفي\\.</p>': '<p data-i18n="terms_sec2_desc">lharfa.ma هي منصة وسيطة فقط. نحن نوفر الأدوات اللازمة للبحث والتواصل والحجز، ولكننا لسنا طرفاً في العقد المباشر بين الزبون والحرفي.</p>',
    '<li>المنصة لا تتحمل مسؤولية جودة العمل النهائية\\.</li>': '<li data-i18n="terms_sec2_li1">المنصة لا تتحمل مسؤولية جودة العمل النهائية.</li>',
    '<li>المناقشات المادية تتم مباشرة بين الطرفين\\.</li>': '<li data-i18n="terms_sec2_li2">المناقشات المادية تتم مباشرة بين الطرفين.</li>',
    '<li>نحن نقوم بتوثيق الحسابات بناءً على بيانات الهوية، لكننا لا نضمن السلوك الشخصي\\.</li>': '<li data-i18n="terms_sec2_li3">نحن نقوم بتوثيق الحسابات بناءً على بيانات الهوية، لكننا لا نضمن السلوك الشخصي.</li>',
    '<h2><i data-lucide="shield"></i> 3\\. التزامات الحرفي</h2>': '<h2><i data-lucide="shield"></i> <span data-i18n="terms_sec3">3. التزامات الحرفي</span></h2>',
    '<li>الالتزام بتقديم معلومات حقيقية وصور واقعية للأعمال السابقة\\.</li>': '<li data-i18n="terms_sec3_li1">الالتزام بتقديم معلومات حقيقية وصور واقعية للأعمال السابقة.</li>',
    '<li>الاحترام التام للمواعيد المتفق عليها مع الزبناء\\.</li>': '<li data-i18n="terms_sec3_li2">الاحترام التام للمواعيد المتفق عليها مع الزبناء.</li>',
    '<li>تقديم الخدمة بكل أمانة واحترافية\\.</li>': '<li data-i18n="terms_sec3_li3">تقديم الخدمة بكل أمانة واحترافية.</li>',
    '<h2><i data-lucide="smile"></i> 4\\. التزامات الزبون</h2>': '<h2><i data-lucide="smile"></i> <span data-i18n="terms_sec4">4. التزامات الزبون</span></h2>',
    '<li>تقديم وصف دقيق للخدمة المطلوبة\\.</li>': '<li data-i18n="terms_sec4_li1">تقديم وصف دقيق للخدمة المطلوبة.</li>',
    '<li>توفير بيئة عمل آمنة ومناسبة للحرفي\\.</li>': '<li data-i18n="terms_sec4_li2">توفير بيئة عمل آمنة ومناسبة للحرفي.</li>',
    '<li>دفع المبلغ المتفق عليه فور انتهاء الخدمة\\.</li>': '<li data-i18n="terms_sec4_li3">دفع المبلغ المتفق عليه فور انتهاء الخدمة.</li>',
    '<h2><i data-lucide="alert-triangle"></i> 5\\. فض النزاعات</h2>': '<h2><i data-lucide="alert-triangle"></i> <span data-i18n="terms_sec5">5. فض النزاعات</span></h2>',
    '<p>في حالة وقوع خلاف، نشجع الطرفين على الحل الودي\\. في الحالات المستعصية، يمكن التواصل مع إدارة المنصة\\s*للوساطة أو تجميد حساب الطرف المخل بالقوانين\\.</p>': '<p data-i18n="terms_sec5_desc">في حالة وقوع خلاف، نشجع الطرفين على الحل الودي. في الحالات المستعصية، يمكن التواصل مع إدارة المنصة للوساطة أو تجميد حساب الطرف المخل بالقوانين.</p>',
    '<a href="index\\.html" class="btn btn-primary" style="padding: 15px 40px;">العودة للرئيسية</a>': '<a href="index.html" class="btn btn-primary" style="padding: 15px 40px;" data-i18n="btn_back_home">العودة للرئيسية</a>'
};

for (const [regex, replacement] of Object.entries(termsReplacements)) {
    termsHtml = termsHtml.replace(new RegExp(regex), replacement);
}
fs.writeFileSync('terms.html', termsHtml);


// 3. Update privacy.html
let privacyHtml = fs.readFileSync('privacy.html', 'utf8');

const privacyReplacements = {
    '<h1 style="font-size: 42px; font-weight: 900;">سياسة الخصوصية</h1>': '<h1 data-i18n="privacy_title_main" style="font-size: 42px; font-weight: 900;">سياسة الخصوصية</h1>',
    '<p style="opacity: 0\\.9; font-size: 18px; margin-top: 10px;">خصوصية بياناتكم هي أولويتنا القصوى في lharfa\\.ma\\s*</p>': '<p data-i18n="privacy_subtitle" style="opacity: 0.9; font-size: 18px; margin-top: 10px;">خصوصية بياناتكم هي أولويتنا القصوى في lharfa.ma</p>',
    '<h2><i data-lucide="eye-off"></i> 1\\. البيانات التي نجمعها</h2>': '<h2><i data-lucide="eye-off"></i> <span data-i18n="privacy_sec1">1. البيانات التي نجمعها</span></h2>',
    '<p>نقوم بجمع البيانات الضرورية فقط لضمان تواصل فعال بين الزبناء والحرفيين، وتشمل:</p>': '<p data-i18n="privacy_sec1_desc">نقوم بجمع البيانات الضرورية فقط لضمان تواصل فعال بين الزبناء والحرفيين، وتشمل:</p>',
    '<li>الاسم الكامل ومعلومات الاتصال \\(الهاتف والبريد الإلكتروني\\)\\.</li>': '<li data-i18n="privacy_sec1_li1">الاسم الكامل ومعلومات الاتصال (الهاتف والبريد الإلكتروني).</li>',
    '<li>الموقع الجغرافي \\(على مستوى المدينة\\) لتوجيه الخدمة\\.</li>': '<li data-i18n="privacy_sec1_li2">الموقع الجغرافي (على مستوى المدينة) لتوجيه الخدمة.</li>',
    '<li>صور الأعمال \\(بالنسبة للحرفيين\\) ومعلومات التخصص\\.</li>': '<li data-i18n="privacy_sec1_li3">صور الأعمال (بالنسبة للحرفيين) ومعلومات التخصص.</li>',
    '<h2><i data-lucide="database"></i> 2\\. كيف نستخدم بياناتكم</h2>': '<h2><i data-lucide="database"></i> <span data-i18n="privacy_sec2">2. كيف نستخدم بياناتكم</span></h2>',
    '<p>تستخدم البيانات للأغراض التالية:</p>': '<p data-i18n="privacy_sec2_desc">تستخدم البيانات للأغراض التالية:</p>',
    '<li>تسهيل عملية الحجز والتواصل المباشر\\.</li>': '<li data-i18n="privacy_sec2_li1">تسهيل عملية الحجز والتواصل المباشر.</li>',
    '<li>تحسين جودة الخدمات المقدمة وبناء الثقة عبر التقييمات\\.</li>': '<li data-i18n="privacy_sec2_li2">تحسين جودة الخدمات المقدمة وبناء الثقة عبر التقييمات.</li>',
    '<li>إرسال تنبيهات بخصوص الطلبات الجديدة أو الرسائل\\.</li>': '<li data-i18n="privacy_sec2_li3">إرسال تنبيهات بخصوص الطلبات الجديدة أو الرسائل.</li>',
    '<h2><i data-lucide="lock"></i> 3\\. حماية البيانات</h2>': '<h2><i data-lucide="lock"></i> <span data-i18n="privacy_sec3">3. حماية البيانات</span></h2>',
    '<p>نحن نستخدم تقنيات متطورة لتشفير وحماية بياناتكم من أي وصول غير مصرح به\\. لا نقوم إطلاقاً ببيع بياناتكم\\s*الشخصية لأطراف ثالثة لأغراض تسويقية\\.</p>': '<p data-i18n="privacy_sec3_desc">نحن نستخدم تقنيات متطورة لتشفير وحماية بياناتكم من أي وصول غير مصرح به. لا نقوم إطلاقاً ببيع بياناتكم الشخصية لأطراف ثالثة لأغراض تسويقية.</p>',
    '<h2><i data-lucide="users"></i> 4\\. مشاركة المعلومات</h2>': '<h2><i data-lucide="users"></i> <span data-i18n="privacy_sec4">4. مشاركة المعلومات</span></h2>',
    '<p>يتم مشاركة رقم هاتفك واسمك فقط مع الطرف الآخر عند تأكيد حجز الخدمة، وذلك لتمكين التواصل لإتمام العمل\\.\\s*</p>': '<p data-i18n="privacy_sec4_desc">يتم مشاركة رقم هاتفك واسمك فقط مع الطرف الآخر عند تأكيد حجز الخدمة، وذلك لتمكين التواصل لإتمام العمل.</p>',
    '<h2><i data-lucide="headphones"></i> 5\\. اتصل بنا</h2>': '<h2><i data-lucide="headphones"></i> <span data-i18n="privacy_sec5">5. اتصل بنا</span></h2>',
    '<p>إذا كان لديك أي سؤال بخصوص خصوصية بياناتك، يمكنك التواصل معنا عبر صفحة الاتصال أو البريد الإلكتروني\\s*المخصص\\.</p>': '<p data-i18n="privacy_sec5_desc">إذا كان لديك أي سؤال بخصوص خصوصية بياناتك، يمكنك التواصل معنا عبر صفحة الاتصال أو البريد الإلكتروني المخصص.</p>',
    'style="padding: 15px 40px; background: #0F172A; border-color: #0F172A;">العودة للرئيسية</a>': 'style="padding: 15px 40px; background: #0F172A; border-color: #0F172A;" data-i18n="btn_back_home">العودة للرئيسية</a>'
};

for (const [regex, replacement] of Object.entries(privacyReplacements)) {
    privacyHtml = privacyHtml.replace(new RegExp(regex, 'g'), replacement);
}
fs.writeFileSync('privacy.html', privacyHtml);

console.log("Pages updated!");
