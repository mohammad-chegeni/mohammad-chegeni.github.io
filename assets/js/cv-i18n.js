
(()=>{
const $=s=>Array.from(document.querySelectorAll(s));
const copy={
fa:{
titles:['رزومه دانشگاهی','پروفایل حرفه‌ای','تحصیلات','حوزه‌های پژوهشی','مقاله منتخب','دست‌نوشته‌های در دست داوری','خدمات داوری علمی','تدریس و تجربه دانشگاهی','سوابق حرفه‌ای منتخب','پروژه‌های کاربردی منتخب','آموزش داوری و پژوهش','مهارت‌های فنی','عضویت‌های حرفه‌ای','همکاری پژوهشی'],
paras:[
'پژوهشگر مهندسی برق، گرایش قدرت، با تمرکز بر امنیت، تاب‌آوری و بهره‌برداری هوشمند زیرساخت‌های انرژی سایبرفیزیکی. زمینه‌های پژوهشی شامل امنیت شبکه‌ها و ساختمان‌های هوشمند؛ حملات تزریق داده جعلی (FDI) و محروم‌سازی از سرویس (DoS)؛ تشخیص ناهنجاری و نفوذ؛ یادگیری ماشین و یادگیری عمیق در کاربردهای انرژی؛ پایش و کنترل تاب‌آور؛ سامانه‌های فتوولتائیک؛ ردیابی نقطه بیشینه توان؛ ذخیره‌سازی ترکیبی انرژی و ساختمان‌های با انرژی نزدیک به صفر است.',
'دو دست‌نوشته در حوزه ساختمان‌های هوشمند با انرژی نزدیک به صفر و تاب‌آوری سایبری، کاهش حملات پنهان FDI و DoS و امنیت مبتنی بر هوش مصنوعی و بهره‌برداری تاب‌آور انرژی در دست داوری هستند. جزئیات محرمانه سردبیری و شناسه‌های ارسال در این رزومه عمومی درج نشده‌اند.',
'پنج داوری تکمیل‌شده برای مجلات علمی در سال ۲۰۲۶: چهار مورد برای IEEE Internet of Things Journal و یک مورد برای International Journal of Electrical Power & Energy Systems. انتخاب به‌عنوان داور یا مأموریت‌های در انتظار در این تعداد محاسبه نشده‌اند.',
'پایتون؛ MATLAB/Simulink؛ تحلیل سیستم‌های قدرت؛ یادگیری ماشین و عمیق؛ تشخیص ناهنجاری؛ مدل‌سازی فتوولتائیک؛ MPPT؛ ذخیره‌سازی ترکیبی انرژی؛ برنامه‌نویسی PLC؛ اتوماسیون صنعتی؛ سامانه‌های برق و کنترل؛ نگارش علمی و مدیریت داده‌های پژوهشی.',
'کمیته ملی CIGRE ایران — عضو جوان؛ سازمان نظام مهندسی ساختمان استان تهران — ناظر تأسیسات برقی؛ باشگاه پژوهشگران جوان و نخبگان دانشگاه آزاد اسلامی؛ انجمن مهندسان برق و الکترونیک ایران.',
'علاقه‌مند به همکاری پژوهشی، گفت‌وگو درباره فرصت‌های پسادکتری و پروژه‌های میان‌رشته‌ای در امنیت سایبرفیزیکی، سامانه‌های هوشمند انرژی و کاربرد هوش مصنوعی در مهندسی قدرت.',
'دکتری مهندسی برق (قدرت)، دانشگاه آزاد اسلامی، واحد سمنان، ایران. مدرک در سال ۲۰۲۶ اعطا شده است. رساله: شناسایی و مقابله با حملات سایبری در ساختمان‌های هوشمند با هدف بهینه‌سازی مصرف انرژی.',
'کارشناسی ارشد مهندسی برق (قدرت)، دانشگاه آزاد اسلامی، واحد تهران‌رودهن، ایران (۲۰۱۸–۲۰۱۹).',
'کارشناسی مهندسی برق (قدرت)، دانشگاه آزاد اسلامی، واحد بروجرد، ایران (۲۰۱۲–۲۰۱۳).',
'امنیت سایبرفیزیکی شبکه‌های هوشمند، ساختمان‌های هوشمند و سامانه‌های انرژی',
'حملات تزریق داده جعلی (FDI)، محروم‌سازی از سرویس (DoS) و حملات سایبری پنهان',
'تشخیص نفوذ، تشخیص ناهنجاری و کنترل تاب‌آور',
'یادگیری ماشین و یادگیری عمیق برای سامانه‌های قدرت و انرژی',
'سامانه‌های فتوولتائیک، MPPT، ذخیره‌سازی ترکیبی انرژی و ساختمان‌های با انرژی نزدیک به صفر',
'سامانه‌های سایبرفیزیکی ریلی و اتوماسیون صنعتی',
'Chegeni, M., Tolou Askari, M., Amirahmadi, M., & Ghods, V. (2026). بهبود عملکرد ردیابی نقطه بیشینه توان برای سامانه‌های فتوولتائیک در ساختمان‌های با انرژی نزدیک به صفر: رویکرد بهینه SVR–TPE با ذخیره‌سازی ترکیبی انرژی و قابلیت بلادرنگ. Unconventional Resources, 10, Article 100310.',
'مربی آموزش فنی، شرکت حمل‌ونقل ریلی رجا — مارس ۲۰۲۳ تا کنون.',
'مدرس مدعو، دانشگاه ملی مهارت — فوریه ۲۰۲۵ تا ژوئن ۲۰۲۶.',
'مدرس مدعو، دانشگاه جامع علمی‌کاربردی — سپتامبر ۲۰۲۴ تا ژانویه ۲۰۲۵.',
'دستیار آموزشی، دانشگاه آزاد اسلامی — سپتامبر ۲۰۲۳ تا ژوئن ۲۰۲۵.',
'کارشناس کنترل ترافیک و عملیات ریلی، شرکت حمل‌ونقل ریلی رجا.',
'راننده قطار خودکششی، قطار پردیس، شرکت حمل‌ونقل ریلی رجا.',
'مهندس ارشد برق و کنترل در حوزه نگهداری و قابلیت اطمینان سامانه‌های ریلی.',
'فعالیت‌های مهندسی در زمینه اتوماسیون صنعتی، سامانه‌های برق و مهندسی کنترل.',
'MOCH — اپلیکیشن اندرویدی آموزش زبان انگلیسی دوزبانه با معماری آفلاین‌محور؛ طراحی و توسعه مستقل (نسخه ۲.۶).',
'شبیه‌ساز سامانه کنترل قطارهای خودکششی پردیس.',
'نرم‌افزار فارسی کنترل HVAC سالن‌های مسافری و کابین راننده اتوبوس‌های ریلی ERM.',
'نرم‌افزار فارسی کنترل گیربکس‌های هوشمند VOITH مورد استفاده در قطارهای پردیس و اتوبوس‌های ریلی ERM.',
'دوره داور علمی گواهی‌شده — آکادمی پژوهشگران الزویر.',
'تمرکز بر داوری علمی؛ درستکاری پژوهش و اخلاق انتشار — Nature Masterclasses.',
'آماده‌سازی دست‌نوشته؛ طراحی پژوهش؛ مدیریت داده‌های پژوهشی؛ ارتباطات علمی و تأمین مالی پژوهش — آکادمی پژوهشگران الزویر.',
'کارگاه پروژه‌محور هوش مصنوعی مولد و RAG — انجمن آموزشی و علمی EduPediia.',
'کاربردهای هوش مصنوعی در سامانه‌های نوین قدرت — بخش قدرت IEEE ایران.'
]},
ar:{titles:['السيرة الأكاديمية','الملف المهني','التعليم','مجالات البحث','منشور مختار','المخطوطات قيد التحكيم','خدمة التحكيم العلمي','التدريس والخبرة الأكاديمية','خبرة مهنية مختارة','مشروعات تطبيقية مختارة','التدريب على التحكيم والبحث','المهارات التقنية','العضويات المهنية','التعاون البحثي'],
paras:[
'باحث في الهندسة الكهربائية، تخصص أنظمة القوى، يركز على أمن ومرونة وتشغيل البنى التحتية للطاقة السيبرانية-الفيزيائية. تشمل اهتماماته أمن الشبكات والمباني الذكية؛ وهجمات حقن البيانات الزائفة (FDI) وحجب الخدمة (DoS)؛ وكشف الشذوذ والتسلل؛ والتعلم الآلي والعميق لتطبيقات الطاقة؛ والمراقبة والتحكم المرن؛ والأنظمة الكهروضوئية؛ وتتبع نقطة القدرة القصوى؛ وتخزين الطاقة الهجين؛ والمباني شبه الصفرية الطاقة.',
'هناك مخطوطتان قيد التحكيم حول المباني الذكية شبه الصفرية الطاقة والمرونة السيبرانية، والتخفيف من هجمات FDI وDoS الخفية، والأمن المدعوم بالذكاء الاصطناعي والتشغيل المرن للطاقة. حُذفت التفاصيل التحريرية السرية ومعرّفات التقديم من هذه السيرة العامة.',
'خمس مراجعات مكتملة لمجلات علمية في عام 2026: أربع لمجلة IEEE Internet of Things Journal وواحدة لمجلة International Journal of Electrical Power & Energy Systems. لا تُحتسب دعوات التحكيم أو المهام المعلّقة.',
'Python؛ MATLAB/Simulink؛ تحليل أنظمة القوى؛ التعلم الآلي والعميق؛ كشف الشذوذ؛ نمذجة الأنظمة الكهروضوئية؛ MPPT؛ تخزين الطاقة الهجين؛ برمجة PLC؛ الأتمتة الصناعية؛ الأنظمة الكهربائية والتحكم؛ الكتابة العلمية وإدارة البيانات البحثية.',
'اللجنة الوطنية الإيرانية لـ CIGRE — عضو شاب؛ منظمة هندسة البناء في طهران — مهندس إشراف كهربائي؛ نادي الباحثين الشباب والنخبة بجامعة آزاد الإسلامية؛ جمعية المهندسين الكهربائيين والإلكترونيين الإيرانية.',
'منفتح على التعاون البحثي ومناقشة فرص ما بعد الدكتوراه والمشروعات متعددة التخصصات في الأمن السيبراني-الفيزيائي وأنظمة الطاقة الذكية وتطبيقات الذكاء الاصطناعي في هندسة القوى.',
'دكتوراه في الهندسة الكهربائية (أنظمة القوى)، جامعة آزاد الإسلامية، فرع سمنان، إيران. مُنحت الدرجة في عام 2026. الأطروحة: كشف الهجمات السيبرانية والتعامل معها في المباني الذكية بهدف تحسين استهلاك الطاقة.',
'ماجستير في الهندسة الكهربائية (أنظمة القوى)، جامعة آزاد الإسلامية، فرع طهران-رودهن، إيران (2018–2019).',
'بكالوريوس في الهندسة الكهربائية (أنظمة القوى)، جامعة آزاد الإسلامية، فرع بروجرد، إيران (2012–2013).',
'الأمن السيبراني-الفيزيائي للشبكات والمباني الذكية وأنظمة الطاقة',
'هجمات حقن البيانات الزائفة (FDI) وحجب الخدمة (DoS) والهجمات السيبرانية الخفية',
'كشف التسلل والشذوذ والتحكم المرن',
'التعلم الآلي والعميق لأنظمة القوى والطاقة',
'الأنظمة الكهروضوئية وMPPT وتخزين الطاقة الهجين والمباني شبه الصفرية الطاقة',
'أنظمة السكك الحديدية السيبرانية-الفيزيائية والأتمتة الصناعية',
'Chegeni, M., Tolou Askari, M., Amirahmadi, M., & Ghods, V. (2026). تحسين أداء تتبع نقطة القدرة القصوى لأنظمة الطاقة الكهروضوئية في المباني شبه الصفرية الطاقة: نهج SVR–TPE محسّن مع تخزين هجين للطاقة وقدرات آنية. Unconventional Resources, 10, Article 100310.',
'مدرب تدريب تقني، شركة رجا للنقل بالسكك الحديدية — مارس 2023 حتى الآن.',
'محاضر غير متفرغ، الجامعة الوطنية للمهارات — فبراير 2025 إلى يونيو 2026.',
'محاضر غير متفرغ، جامعة العلوم التطبيقية والتكنولوجيا — سبتمبر 2024 إلى يناير 2025.',
'مساعد تدريس، جامعة آزاد الإسلامية — سبتمبر 2023 إلى يونيو 2025.',
'خبير مراقبة حركة وتشغيل السكك الحديدية، شركة رجا للنقل بالسكك الحديدية.',
'سائق قطار ذاتي الدفع، قطار برديس، شركة رجا للنقل بالسكك الحديدية.',
'مهندس أول كهرباء وتحكم في صيانة أنظمة السكك الحديدية وموثوقيتها.',
'أدوار هندسية في الأتمتة الصناعية والأنظمة الكهربائية وهندسة التحكم.',
'MOCH — تطبيق أندرويد ثنائي اللغة لتعلّم الإنجليزية يعمل دون اتصال أولاً؛ تصميم وتطوير مستقل (الإصدار 2.6).',
'محاكي نظام التحكم في قطارات برديس ذاتية الدفع.',
'برنامج فارسي للتحكم في HVAC في صالونات الركاب ومقصورات السائق لحافلات ERM الحديدية.',
'برنامج فارسي للتحكم في علب التروس الذكية من VOITH المستخدمة في قطارات برديس وحافلات ERM.',
'دورة المحكّم العلمي المعتمد — Elsevier Researcher Academy.',
'التركيز على مراجعة الأقران؛ نزاهة البحث وأخلاقيات النشر — Nature Masterclasses.',
'إعداد المخطوطات؛ تصميم البحث؛ إدارة البيانات البحثية؛ التواصل العلمي والتمويل — Elsevier Researcher Academy.',
'ورشة تطبيقية قائمة على المشاريع في الذكاء الاصطناعي التوليدي وRAG — EduPediia.',
'تطبيقات الذكاء الاصطناعي في أنظمة القوى الحديثة — قسم القوى في IEEE إيران.'
]},
fr:{titles:['Curriculum vitae académique','Profil professionnel','Formation','Domaines de recherche','Publication sélectionnée','Manuscrits en cours d’évaluation','Activité d’évaluation scientifique','Enseignement et expérience académique','Expérience professionnelle sélectionnée','Projets appliqués sélectionnés','Formation à l’évaluation et à la recherche','Compétences techniques','Affiliations professionnelles','Collaboration scientifique'],
paras:[
'Chercheur en génie électrique, spécialité systèmes électriques, axé sur la sécurité, la résilience et l’exploitation intelligente des infrastructures énergétiques cyber-physiques. Ses intérêts comprennent la cybersécurité des réseaux et bâtiments intelligents ; les attaques par injection de fausses données (FDI) et par déni de service (DoS) ; la détection des anomalies et intrusions ; l’apprentissage automatique et profond appliqué à l’énergie ; la surveillance et le contrôle résilients ; les systèmes photovoltaïques ; le suivi du point de puissance maximale ; le stockage hybride et les bâtiments à énergie quasi nulle.',
'Deux manuscrits sont en cours d’évaluation sur les bâtiments intelligents à énergie quasi nulle cyber-résilients, l’atténuation des attaques furtives FDI et DoS, ainsi que la sécurité assistée par l’IA et l’exploitation énergétique résiliente. Les informations éditoriales confidentielles et les identifiants de soumission sont omis de ce CV public.',
'Cinq évaluations de revues achevées en 2026 : quatre pour IEEE Internet of Things Journal et une pour International Journal of Electrical Power & Energy Systems. Les invitations ou missions en attente ne sont pas incluses.',
'Python ; MATLAB/Simulink ; analyse des systèmes électriques ; apprentissage automatique et profond ; détection des anomalies ; modélisation photovoltaïque ; MPPT ; stockage hybride ; programmation PLC ; automatisation industrielle ; systèmes électriques et contrôle ; rédaction scientifique et gestion des données de recherche.',
'Comité national iranien du CIGRE — jeune membre ; Organisation d’ingénierie de la construction de Téhéran — ingénieur de contrôle électrique ; Club des jeunes chercheurs et élites de l’Université islamique Azad ; Société iranienne des ingénieurs électriciens et électroniciens.',
'Ouvert aux collaborations scientifiques, aux échanges sur les opportunités postdoctorales et aux projets interdisciplinaires en sécurité cyber-physique, systèmes énergétiques intelligents et IA appliquée au génie électrique.',
'Doctorat en génie électrique (systèmes électriques), Islamic Azad University, campus de Semnan, Iran. Diplôme délivré en 2026. Thèse : détection et traitement des cyberattaques dans les bâtiments intelligents afin d’optimiser la consommation énergétique.',
'Master en génie électrique (systèmes électriques), Islamic Azad University, campus de Tehran-Roudehen, Iran (2018–2019).',
'Licence en génie électrique (systèmes électriques), Islamic Azad University, campus de Borujerd, Iran (2012–2013).',
'Sécurité cyber-physique des réseaux, bâtiments intelligents et systèmes énergétiques',
'Attaques par injection de fausses données (FDI), déni de service (DoS) et cyberattaques furtives',
'Détection des intrusions et anomalies, contrôle résilient',
'Apprentissage automatique et profond pour les systèmes électriques et énergétiques',
'Systèmes photovoltaïques, MPPT, stockage hybride et bâtiments à énergie quasi nulle',
'Systèmes ferroviaires cyber-physiques et automatisation industrielle',
'Chegeni, M., Tolou Askari, M., Amirahmadi, M., & Ghods, V. (2026). Amélioration des performances du suivi du point de puissance maximale pour les systèmes photovoltaïques dans les bâtiments à énergie quasi nulle : approche SVR–TPE optimisée avec stockage hybride et capacité en temps réel. Unconventional Resources, 10, Article 100310.',
'Formateur technique, Raja Rail Transportation Company — mars 2023 à aujourd’hui.',
'Chargé de cours vacataire, National University of Skills — février 2025 à juin 2026.',
'Chargé de cours vacataire, University of Applied Science and Technology — septembre 2024 à janvier 2025.',
'Assistant d’enseignement, Islamic Azad University — septembre 2023 à juin 2025.',
'Expert en contrôle et exploitation du trafic ferroviaire, Raja Rail Transportation Company.',
'Conducteur d’automotrice, rame Pardis, Raja Rail Transportation Company.',
'Ingénieur principal en électricité et contrôle dans la maintenance et la fiabilité ferroviaires.',
'Fonctions en automatisation industrielle, systèmes électriques et ingénierie du contrôle.',
'MOCH — application Android bilingue d’apprentissage de l’anglais, privilégiant le fonctionnement hors ligne ; conçue et développée indépendamment (version 2.6).',
'Simulateur du système de commande des automotrices Pardis.',
'Logiciel HVAC en persan pour les salles voyageurs et les cabines de conduite des autorails ERM.',
'Logiciel de commande en persan des boîtes de vitesses intelligentes VOITH utilisées sur les rames Pardis et les autorails ERM.',
'Certified Peer Reviewer Course — Elsevier Researcher Academy.',
'Focus on Peer Review ; Research Integrity: Publication Ethics — Nature Masterclasses.',
'Préparation des manuscrits ; conception de la recherche ; gestion des données ; communication scientifique et financement — Elsevier Researcher Academy.',
'Atelier pratique sur l’IA générative et RAG — EduPediia Educational & Scientific Association.',
'Applications de l’intelligence artificielle dans les systèmes électriques modernes — IEEE Iran Section.'
]}
};
function apply(lang){
 const t=copy[lang]; if(!t)return;
 document.documentElement.lang=lang;document.documentElement.dir=(lang==='fa'||lang==='ar')?'rtl':'ltr';
 const bar=document.querySelector('.cv-toolbar');if(bar){const links=bar.querySelectorAll('a');if(links[0])links[0].textContent=lang==='fa'?'← بازگشت به وب‌سایت دانشگاهی':lang==='ar'?'← العودة إلى الموقع الأكاديمي':lang==='fr'?'← Retour au site académique':'← Back to academic website';if(links[1])links[1].textContent=lang==='fa'?'دریافت PDF ↓':lang==='ar'?'تنزيل PDF ↓':lang==='fr'?'Télécharger le PDF ↓':'Download PDF ↓'}
 const cvh=document.querySelector('.cv-page h2');if(cvh)cvh.textContent=lang==='fa'?'پژوهشگر مهندسی برق · مهندسی قدرت':lang==='ar'?'باحث في الهندسة الكهربائية · أنظمة القوى':lang==='fr'?'Chercheur en génie électrique · Systèmes électriques':'Electrical Engineering Researcher · Power Systems';
 const title=$('.cv-page h3');title.forEach((e,i)=>{if(t.titles[i])e.textContent=t.titles[i]});
 const paras=$('.cv-page p'); 
 // Preserve identity, email, identifier, and social-link paragraphs; localize descriptive paragraphs only.
 const descriptive=paras.filter(e=>!e.querySelector('a') && !['ACADEMIC CURRICULUM VITAE'].includes(e.textContent.trim()));
 const sections=Array.from(document.querySelectorAll('.cv-page section'));
 const pTargets=sections.map(s=>s.querySelector('p')).filter(Boolean);
 const liTargets=Array.from(document.querySelectorAll('.cv-page li'));
 const pMap=[t.paras[0],null,t.paras[1],t.paras[2],t.paras[3],t.paras[4],t.paras[5]];
 pTargets.forEach((e,i)=>{if(pMap[i])e.textContent=pMap[i]});
 const liMap=t.paras.slice(6);
 liTargets.forEach((e,i)=>{if(liMap[i])e.textContent=liMap[i]});
 const eyebrow=document.querySelector('.cv-page>.eyebrow');if(eyebrow)eyebrow.textContent=t.titles[0].toUpperCase();
 try{localStorage.setItem('mc-lang',lang)}catch(e){}
}
const select=document.getElementById('cv-language');let lang='en';try{lang=localStorage.getItem('mc-lang')||'en'}catch(e){}select.value=['en','fa','ar','fr'].includes(lang)?lang:'en';if(select.value!=='en')apply(select.value);select.addEventListener('change',()=>{if(select.value==='en')location.reload();else apply(select.value)});
})();
