document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // 1. Language switcher & Translation Dictionary
    // ----------------------------------------------------------------
    const translations = {
        en: {
            "doc-title": "ABDL FATTAH ABOZIED | Senior Media Buyer & Performance Marketer",
            "nav-about": "About",
            "nav-expertise": "Expertise",
            "nav-estimator": "ROI Estimator",
            "nav-experience": "Experience",
            "nav-contact": "Let's Scale",
            "hero-role-1": "Performance Marketing Specialist",
            "hero-badge": "Scaling Campaigns Live",
            "hero-title": "ABDL FATTAH ABOZIED",
            "hero-desc": "I help brands scale through data-driven media buying, high-performing advertising structures, and continuous testing frameworks across Meta & TikTok Ads.",
            "hero-cta-1": "Estimate Your Growth",
            "hero-cta-2": "Get In Touch",
            "metric-cpa-lbl": "CPA Reduction",
            "metric-imp-lbl": "Impressions Generated",
            "metric-exp-lbl": "Years Experience",
            "widget-meta-title": "Meta ROAS",
            "widget-tiktok-title": "TikTok CPA",
            "about-tag": "Overview",
            "about-title": "The Strategy Behind the Performance",
            "about-lead": "I am a results-oriented Senior Media Buyer with over 5 years of hands-on expertise building and executing high-ROI acquisition funnels. My philosophy centers on a data-backed testing structure that eliminates guesswork and accelerates growth.",
            "about-desc": "From e-commerce scaling to multi-industry lead generation, my methodologies are tailored to dynamic market conditions. I work close with designers and content creators to turn advertising budget into predictable revenue.",
            "about-univ": "Zagazig University",
            "about-degree": "Bachelor of Commerce, Accounting (2022)",
            "about-cert": "Meta Certified",
            "about-cert-desc": "Digital Marketing Associate & Specialist Track",
            "m-card-1-title": "Meta Ads Scaling",
            "m-card-1-desc": "Structured CBO/ABO setups, custom lookalikes, pixel event optimization, and advanced remarketing loops designed for sustainable purchase conversions.",
            "m-card-2-title": "TikTok Ads Scaling",
            "m-card-2-desc": "Exploiting broad targeting and creative fatigue cycles, setting up structured testing schedules for Spark Ads and Lead Form campaigns.",
            "m-card-3-title": "Funnel Architecture",
            "m-card-3-desc": "Mapping out structured paths from cold audience impressions down to retargeting configurations, maximizing customer lifetime value.",
            "expertise-tag": "Core Competencies",
            "expertise-title": "Visualizing the Funnel System",
            "expertise-sub": "How traffic is structured, tested, and optimized into long-term profit margins.",
            "funnel-tofu-tag": "TOFU",
            "funnel-tofu-title": "Top of Funnel - Cold Acquisition",
            "funnel-tofu-desc": "Broad targeting, lookalike expansion, dynamic creative testing, and brand awareness outreach. Building the volume base.",
            "funnel-tofu-stat": "Impressions & Traffic Focus",
            "funnel-mofu-tag": "MOFU",
            "funnel-mofu-title": "Middle of Funnel - Engagement & Intent",
            "funnel-mofu-desc": "Retargeting video viewers, social engagers, and landing page clickers. Customizing creatives based on specific behavior triggers.",
            "funnel-mofu-stat": "CTR & Add to Cart Focus",
            "funnel-bofu-tag": "BOFU",
            "funnel-bofu-title": "Bottom of Funnel - Retargeting & Conversions",
            "funnel-bofu-desc": "Dynamic product ads (DPA), high-intent custom lists, cart abandoners, and direct lead generation setups to maximize immediate ROAS.",
            "funnel-bofu-stat": "Purchase & CPA Focus",
            "ind-header": "Proven Results Across Verticals",
            "ind-1": "E-commerce",
            "ind-2": "Health & Beauty",
            "ind-3": "Hair Care & Grooming",
            "ind-4": "Fashion & Apparel",
            "ind-5": "Educational Projects",
            "ind-6": "Lead Generation",
            "ind-7": "Local Services",
            "ind-8": "Supplements & Wellness",
            "ind-9": "Real Estate",
            "ind-10": "Auto Repair",
            "ind-11": "Medical Field",
            "ind-12": "Restaurants & Cafes",
            "est-tag": "Performance Calculator",
            "est-title": "Calculate Your Scale Potential",
            "est-desc": "By restructuring campaign architectures and refining audience lists, I consistently average a 35% reduction in CPA for clients. Enter your current metrics below to see how this affects your monthly customer acquisition and revenue.",
            "est-ins-1": "<strong>35% Less Waste:</strong> Stop overpaying for cold traffic and reallocate resources efficiently.",
            "est-ins-2": "<strong>Higher Scale Capacity:</strong> Lower CPA allows campaigns to absorb budget increases without ROAS decay.",
            "est-input-budget": "Monthly Ad Spend",
            "est-input-cpa": "Current Cost Per Acquisition",
            "est-input-aov": "Average Order Value / Lead Value",
            "est-out-head": "Estimated Optimized Metrics",
            "est-out-opt-cpa": "Optimized CPA",
            "est-out-opt-cpa-note": "-35% Cost reduction",
            "est-out-conv-bef": "Conversions (Before)",
            "est-out-conv-bef-note": "At current CPA",
            "est-out-conv-aft": "Conversions (After)",
            "est-out-roas": "Return on Ad Spend (ROAS)",
            "est-out-saved": "Ad Budget Inefficiency Saved",
            "exp-tag": "Career Journey",
            "exp-title": "Professional Experience",
            "job-1-date": "2026 – Present",
            "job-1-title": "Senior Media Buyer",
            "job-1-company": "Metropolis Media",
            "job-1-summary": "Lead multi-industry advertising campaigns across different business verticals, designing scalable paid media structures for sustainable growth.",
            "job-1-bullet-1": "Develop scalable campaign structures optimized for stability and sustainable long-term scaling.",
            "job-1-bullet-2": "Drive strategic planning for paid media allocations, budget scaling, and overall performance management.",
            "job-1-bullet-3": "Monitor, analyze, and optimize campaign metrics cross-platform to identify optimization bottlenecks.",
            "job-1-bullet-4": "Support business growth objectives through advanced testing frameworks and landing page strategies.",
            "job-ach-title": "Key Accomplishments:",
            "job-1-ach-1": "Improved overall conversion metrics across active accounts.",
            "job-1-ach-2": "Reduced acquisition inefficiencies using a structured, systemized optimization dashboard.",
            "job-1-ach-3": "Built reusable, industry-agnostic media templates that speed up setup workflows.",
            "job-2-date": "May 2024 – May 2025",
            "job-2-title": "Media Buyer",
            "job-2-company": "Digital Mind",
            "job-2-summary": "Managed high-volume lead generation and e-commerce advertising campaigns with a core focus on customer journey behavior analysis.",
            "job-2-bullet-1": "Designed and structured high-converting lead generation funnels and landing page logic.",
            "job-2-bullet-2": "Analyzed user journey behaviors and metrics to pinpoint friction points along the checkout process.",
            "job-2-bullet-3": "Conducted extensive audience research and targeting matrix segmentation to uncover new pockets of demand.",
            "job-2-bullet-4": "Formulated structured conversion reports and detailed insights for agency stakeholders.",
            "job-2-ach-1": "Measurably enhanced lead quality scores while reducing total acquisition cost.",
            "job-2-ach-2": "Optimized existing landing page assets, increasing average click-through rates.",
            "job-2-ach-3": "Enhanced operational efficiency across multiple simultaneous campaigns.",
            "job-3-date": "February 2023 – Present",
            "job-3-title": "Media Buyer",
            "job-3-company": "Mindev",
            "job-3-summary": "Executing paid user-acquisition campaigns on Facebook, Instagram, and TikTok, utilizing automated optimization strategies.",
            "job-3-bullet-1": "Build, monitor, and optimize ad campaigns across Facebook, Instagram, and TikTok platforms.",
            "job-3-bullet-2": "Perform deep target research to improve targeting accuracy and reduce budget waste.",
            "job-3-bullet-3": "Implement systematic A/B testing protocols for creatives, copies, headlines, and landing page URLs.",
            "job-3-bullet-4": "Track performance analytics, conversion rates, and ROAS on a daily dashboard.",
            "job-3-bullet-5": "Work alongside graphic design and video teams to produce high-performing creative variations.",
            "job-3-ach-1": "Achieved a 35% reduction in CPA through structured creative fatigue testing.",
            "job-3-ach-2": "Generated over 1,000,000 impressions across managed accounts.",
            "job-3-ach-3": "Boosted overall account profitability through CBO scaling models.",
            "contact-tag": "Let's Connect",
            "contact-title": "Ready to Scale Your Brand?",
            "contact-desc": "Whether you need a dedicated growth partner to run your agency accounts, scale an e-commerce brand, or consulting on conversion funnels—I am ready to deliver results.",
            "contact-lbl-email": "Email Address",
            "contact-lbl-phone": "Phone Number",
            "contact-lbl-loc": "Location",
            "contact-val-loc": "10th of Ramadan City, Egypt",
            "form-lbl-name": "Full Name",
            "form-lbl-email": "Work Email",
            "form-lbl-budget": "Monthly Budget Estimate",
            "form-lbl-msg": "Describe Your Scaling Bottleneck",
            "form-btn-submit": "Send Strategy Request",
            "form-success-head": "Strategy Request Sent!",
            "form-success-desc": "Thank you. ABDL FATTAH will analyze your bottleneck and get back to you within 24 hours.",
            "footer-copy": "© 2026 ABDL FATTAH ABOZIED. All rights reserved."
        },
        ar: {
            "doc-title": "عبدالفتاح أبوزيد | خبير مشتري إعلانات أول ومختص تسويق الأداء",
            "nav-about": "من أنا",
            "nav-expertise": "خبراتنا",
            "nav-estimator": "حاسبة العائد",
            "nav-experience": "مسيرتي المهنية",
            "nav-contact": "لنبدأ النمو",
            "hero-role-1": "أخصائي تسويق الأداء",
            "hero-badge": "حملات إعلانية نشطة الآن",
            "hero-title": "عبدالفتاح أبوزيد",
            "hero-desc": "أساعد العلامات التجارية على النمو والانتشار من خلال شراء الإعلانات المعتمد على البيانات، وبناء هياكل إعلانية عالية الأداء، وتطبيق أطر عمل الاختبار المستمر عبر منصات إعلانات Meta وتيك توك.",
            "hero-cta-1": "احسب إمكانات نموك",
            "hero-cta-2": "تواصل معي الآن",
            "metric-cpa-lbl": "تقليص تكلفة الاستحواذ",
            "metric-imp-lbl": "ظهور تم توليده",
            "metric-exp-lbl": "سنوات من الخبرة",
            "widget-meta-title": "عائد إعلانات Meta",
            "widget-tiktok-title": "تكلفة تيك توك",
            "about-tag": "نظرة عامة",
            "about-title": "الاستراتيجية خلف الأداء العالي",
            "about-lead": "أنا مشتري إعلانات أول موجه بالنتائج، أمتلك أكثر من 5 سنوات من الخبرة العملية في بناء وإدارة قنوات الاستحواذ ذات العائد الاستثماري المرتفع. ترتكز فلسفتي على منهجية اختبار قائمة على البيانات تلغي التخمين وتسرع عجلة النمو.",
            "about-desc": "من توسيع نطاق التجارة الإلكترونية إلى حملات توليد العملاء المحتملين لمختلف القطاعات، يتم تفصيل استراتيجياتي لتناسب ظروف السوق المتغيرة. أعمل عن قرب مع فرق التصميم وصناع المحتوى الإعلاني لتحويل الميزانية الإعلانية إلى أرباح متوقعة.",
            "about-univ": "جامعة الزقازيق",
            "about-degree": "بكالوريوس التجارة، قسم المحاسبة (2022)",
            "about-cert": "شهادة معتمدة من Meta",
            "about-cert-desc": "مسار أخصائي التسويق الرقمي وإدارة الحملات",
            "m-card-1-title": "توسيع إعلانات Meta",
            "m-card-1-desc": "إعداد هياكل حملات ABO/CBO محكمة، جماهير مشابهة مخصصة، تحسين أحداث البيكسل، وحلقات إعادة الاستهداف المتقدمة لزيادة المبيعات.",
            "m-card-2-title": "توسيع إعلانات تيك توك",
            "m-card-2-desc": "استغلال جماهير واسعة النطاق ودورات إجهاد المحتوى الإعلاني، ووضع جداول اختبار منظمة لحملات Spark Ads وإعلانات النماذج.",
            "m-card-3-title": "هندسة قمع المبيعات",
            "m-card-3-desc": "تخطيط مسارات منظمة من انطباعات الجماهير الباردة (TOFU) وصولاً إلى إعادة الاستهداف (BOFU)، لتعظيم القيمة الإجمالية للعميل.",
            "expertise-tag": "المهارات الأساسية",
            "expertise-title": "تخطيط قمع المبيعات الإعلاني",
            "expertise-sub": "كيف نتحكم في حركة الزوار ونختبرها ونحسنها لتتحول إلى هوامش ربح مستدامة.",
            "funnel-tofu-tag": "أعلى القمع (TOFU)",
            "funnel-tofu-title": "أعلى القمع - استقطاب الجماهير الباردة",
            "funnel-tofu-desc": "الاستهداف الواسع، توسيع الجماهير المشابهة، اختبار الإعلانات الديناميكية، والتوعية بالعلامة التجارية لبناء قاعدة جماهيرية ضخمة.",
            "funnel-tofu-stat": "التركيز على الظهور وحجم حركة الزوار",
            "funnel-mofu-tag": "منتصف القمع (MOFU)",
            "funnel-mofu-title": "منتصف القمع - التفاعل والاهتمام",
            "funnel-mofu-desc": "إعادة استهداف مشاهدي الفيديو، المتفاعلين على حسابات التواصل وزوار صفحة الهبوط لتفصيل إعلانات تناسب سلوكهم بدقة.",
            "funnel-mofu-stat": "التركيز على النقر ونسبة إضافة السلة",
            "funnel-bofu-tag": "أسفل القمع (BOFU)",
            "funnel-bofu-title": "أسفل القمع - إعادة الاستهداف والتحويل",
            "funnel-bofu-desc": "الإعلانات الديناميكية للمنتجات (DPA)، جماهير مخصصة عالية النية، حملات استرجاع السلات المتروكة وتوليد العملاء لتعظيم العائد المباشر.",
            "funnel-bofu-stat": "التركيز على الشراء وتكلفة التحويل (CPA)",
            "ind-header": "نتائج مثبتة في مختلف قطاعات الأعمال",
            "ind-1": "التجارة الإلكترونية",
            "ind-2": "الصحة والجمال",
            "ind-3": "العناية بالشعر والحلاقة",
            "ind-4": "الأزياء والملابس",
            "ind-5": "المشاريع التعليمية",
            "ind-6": "توليد العملاء المحتملين",
            "ind-7": "الخدمات المحلية",
            "ind-8": "المكملات الغذائية والصحة العامة",
            "ind-9": "العقارات",
            "ind-10": "إصلاح السيارات",
            "ind-11": "المجال الطبي",
            "ind-12": "المطاعم والكافيهات",
            "est-tag": "حاسبة الأداء والتكلفة",
            "est-title": "احسب العائد المتوقع لحملاتك",
            "est-desc": "من خلال إعادة هيكلة إعلاناتك وتنقية قوائم الجماهير، أعمل باستمرار على تقليص تكلفة الاستحواذ (CPA) بنسبة 35% في المتوسط. أدخل أرقامك الحالية أدناه لترى كيف يؤثر ذلك على حجم الاستحواذ والأرباح الإجمالية.",
            "est-ins-1": "<strong>إهدار أقل بنسبة 35%:</strong> توقف عن الدفع المبالغ فيه للجماهير الباردة ووزع ميزانيتك بكفاءة.",
            "est-ins-2": "<strong>قدرة أعلى على التوسع:</strong> التكلفة الأقل تتيح للحملات استيعاب زيادة الميزانية دون انهيار العائد الإعلاني.",
            "est-input-budget": "الميزانية الإعلانية الشهرية",
            "est-input-cpa": "تكلفة الاستحواذ الحالية للعميل (CPA)",
            "est-input-aov": "متوسط قيمة الطلب / قيمة العميل المحتمل",
            "est-out-head": "أرقام الأداء المتوقعة بعد التحسين",
            "est-out-opt-cpa": "تكلفة الاستحواذ المحسنة",
            "est-out-opt-cpa-note": "-35% تقليص تكلفة التحويل",
            "est-out-conv-bef": "التحويلات (قبل)",
            "est-out-conv-bef-note": "بالسعر الحالي",
            "est-out-conv-aft": "التحويلات (بعد)",
            "est-out-roas": "العائد على الإنفاق الإعلاني (ROAS)",
            "est-out-saved": "قيمة الميزانية المهدرة التي تم توفيرها",
            "exp-tag": "مسيرتي المهنية",
            "exp-title": "الخبرة المهنية",
            "job-1-date": "2026 – الحالي",
            "job-1-title": "مشتري إعلانات أول",
            "job-1-company": "متروبوليس ميديا",
            "job-1-summary": "قيادة وإدارة الحملات الإعلانية متعددة القطاعات وتصميم هياكل إعلانية قابلة للتوسع لتحقيق نمو مستدام وثابت.",
            "job-1-bullet-1": "بناء وتطوير هياكل إعلانية قابلة للتوسع ومصممة خصيصاً للاستقرار وتحمل زيادة الميزانيات على المدى الطويل.",
            "job-1-bullet-2": "التخطيط الاستراتيجي لتوزيع الميزانيات وتوسيع حجم الإنفاق وإدارة مؤشرات الأداء الإجمالية للحسابات.",
            "job-1-bullet-3": "تحليل ومراقبة الحملات عبر مختلف المنصات الإعلانية وحل الاختناقات التي تواجه الأداء بشكل استباقي.",
            "job-1-bullet-4": "دعم أهداف نمو الأعمال من خلال تحسين أطر الاختبار واستراتيجيات صفحات الهبوط.",
            "job-ach-title": "أبرز الإنجازات المهنية:",
            "job-1-ach-1": "تحقيق قفزات ملحوظة في معدلات التحويل عبر الحسابات النشطة.",
            "job-1-ach-2": "تقليص تكلفة الاستحواذ ومعالجة الهدر عبر بناء لوحات قياس متكاملة ومؤتمتة.",
            "job-1-ach-3": "ابتكار وتصميم قوالب حملات مرنة وسريعة التطبيق تناسب مختلف قطاعات الأعمال.",
            "job-2-date": "مايو 2024 – مايو 2025",
            "job-2-title": "مشتري إعلانات",
            "job-2-company": "ديجيتال مايند",
            "job-2-summary": "إدارة حملات توليد العملاء والتجارة الإلكترونية مع التركيز الشديد على تحليل رحلة وسلوك العملاء لمعالجة نقاط الاحتكاك.",
            "job-2-bullet-1": "تصميم وهيكلة قمع مبيعات عالي التحويل وتحسين صفحات الهبوط ومعدل الاستجابة.",
            "job-2-bullet-2": "دراسة سلوكيات وتفاعلات الزوار وتحديد العقبات التي تحول دون إكمال عمليات الدفع.",
            "job-2-bullet-3": "إجراء أبحاث متعمقة حول الشرائح المستهدفة وتصميم مصفوفة الجماهير لزيادة دقة الوصول.",
            "job-2-bullet-4": "صياغة تقارير أداء دورية وتقديم توصيات قابلة للتنفيذ للإدارة والعملاء.",
            "job-2-ach-1": "تحسين جودة العملاء المحتملين بشكل ملحوظ بالتزامن مع خفض تكلفة الاستقطاب الإجمالية.",
            "job-2-ach-2": "تطوير وتحسين صفحات الهبوط مما رفع نسبة النقر إلى الظهور ومعدلات التسجيل.",
            "job-2-ach-3": "تعزيز الكفاءة التشغيلية للحملات وإدارتها بسلاسة دون حياد عن الأهداف.",
            "job-3-date": "فبراير 2023 – الحالي",
            "job-3-title": "مشتري إعلانات",
            "job-3-company": "مينديف",
            "job-3-summary": "تخطيط وتنفيذ حملات الاستحواذ المدفوعة عبر منصات فيسبوك وإنستغرام وتيك توك باستخدام أساليب التحسين الآلي.",
            "job-3-bullet-1": "إعداد وإطلاق وإدارة الحملات الإعلانية اليومية وتحسين أداء الإنفاق والميزانيات.",
            "job-3-bullet-2": "إجراء أبحاث الجماهير بدقة لزيادة دقة الاستهداف وخفض التكاليف غير الفعالة.",
            "job-3-bullet-3": "تطبيق بروتوكولات اختبار (A/B Testing) منهجية للمحتوى الإبداعي، النصوص، والعناوين وزوايا صفحات الهبوط.",
            "job-3-bullet-4": "متابعة أرقام الأداء والعائد الإعلاني ومعدلات التحويل وتحديث لوحة البيانات بشكل فوري.",
            "job-3-bullet-5": "التعاون مع فرق التصميم وصناع المحتوى الإعلاني لإنتاج وتحديث الزوايا الإبداعية باستمرار.",
            "job-3-ach-1": "تقليص تكلفة الاستحواذ (CPA) بنسبة 35% عبر جدولة واختبار إجهاد التصاميم الإعلانية.",
            "job-3-ach-2": "تحقيق أكثر من 1,000,000 ظهور للحملات الإعلانية النشطة.",
            "job-3-ach-3": "رفع ربحية الحسابات الإجمالية بالاعتماد على حملات ميزانية الحملة المحسنة (CBO).",
            "contact-tag": "تواصل معي",
            "contact-title": "هل أنت مستعد لمضاعفة أرقامك؟",
            "contact-desc": "سواء كنت تبحث عن شريك نمو متخصص لتولي حسابات عملائك في الوكالة، أو ترغب في توسيع متجرك الإلكتروني، أو تحتاج لاستشارة لتحسين قمع مبيعاتك—أنا هنا لمساعدتك على تحقيق نتائج حقيقية.",
            "contact-lbl-email": "البريد الإلكتروني",
            "contact-lbl-phone": "رقم الهاتف",
            "contact-lbl-loc": "الموقع الجغرافي",
            "contact-val-loc": "مدينة العاشر من رمضان، مصر",
            "form-lbl-name": "الاسم الكامل",
            "form-lbl-email": "بريد العمل",
            "form-lbl-budget": "الميزانية الشهرية المتوقعة",
            "form-lbl-msg": "صف الاختناق الذي يواجه نموك الإعلاني",
            "form-btn-submit": "أرسل طلب استشارة نمو إعلاني",
            "form-success-head": "تم إرسال طلبك بنجاح!",
            "form-success-desc": "شكرًا لك. سيقوم عبدالفتاح أبوزيد بتحليل الاختناقات الإعلانية والرد عليك بخطة عمل خلال 24 ساعة.",
            "footer-copy": "© 2026 عبدالفتاح أبوزيد. جميع الحقوق محفوظة."
        }
    };

    const rolesDict = {
        en: [
            "Performance Marketing Specialist",
            "Senior Media Buyer",
            "E-commerce Growth Marketer",
            "Paid Media Strategist"
        ],
        ar: [
            "أخصائي تسويق الأداء",
            "مشتري إعلانات أول",
            "مسوق نمو التجارة الإلكترونية",
            "مخطط حملات إعلانية مدفوعة"
        ]
    };

    // State
    let currentLang = localStorage.getItem('lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);

        // Update direction and lang attribute
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update switcher button active states
        const langSwitcher = document.getElementById('lang-switcher');
        if (langSwitcher) {
            langSwitcher.className = `lang-switcher lang-${lang}`;
            const btns = langSwitcher.querySelectorAll('.lang-toggle-btn');
            btns.forEach(btn => {
                if (btn.getAttribute('data-lang') === lang) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        // Apply translations
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                // If it contains HTML nodes (like <strong> tags in insights) use innerHTML
                if (element.querySelector('strong') || element.querySelector('i') || key.startsWith('est-ins')) {
                    element.innerHTML = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });

        // Document title translation
        document.title = translations[lang]["doc-title"];

        // Update active industry modal labels dynamically
        updateModalLabels();

        // Update placeholders
        const formName = document.getElementById('form-name');
        const formEmail = document.getElementById('form-email');
        const formMessage = document.getElementById('form-message');

        if (formName) {
            formName.placeholder = lang === 'en' ? 'John Doe' : 'جون دو';
        }
        if (formEmail) {
            formEmail.placeholder = lang === 'en' ? 'john@company.com' : 'john@company.com';
        }
        if (formMessage) {
            formMessage.placeholder = lang === 'en'
                ? 'Briefly describe your ad accounts, current ROAS/CPA, and goals...'
                : 'اكتب وصفاً مختصراً لحساباتك الإعلانية، والعائد الحالي وتكلفة الاستحواذ، وأهدافك...';
        }

        // Reset dynamic typist variables to fit the new language dictionary
        roleIndex = 0;
        charIndex = 0;
        isDeleting = false;

        // Re-calculate ROI to match currency symbol (EGP / ج.م)
        calculateROI();

        // Re-render open lightbox contents if applicable
        if (currentLightboxData) {
            const aKey = currentLightboxData.analysisKey;
            const indKey = currentLightboxData.industryKey;
            const isCustom = currentLightboxData.isCustomUpload;
            const sIdx = currentLightboxData.sampleIndex;
            let currentLabel = currentLightboxData.labelText;

            if (!isCustom && indKey && industryData[indKey] && sIdx !== null && sIdx !== undefined) {
                const sample = industryData[indKey].samples[sIdx];
                if (sample) {
                    currentLabel = sample.label[currentLang];
                }
            } else if (!isCustom && indKey && industryData[indKey] && industryData[indKey].samples[0]) {
                currentLabel = industryData[indKey].samples[0].label[currentLang];
            } else if (isCustom) {
                currentLabel = currentLang === 'en' ? 'Dynamic Ad Creative Campaign' : 'حملة إعلانية مبتكرة وديناميكية';
            }
            openLightbox(currentLightboxData.src, currentLabel, aKey, isCustom, indKey, sIdx);
        }
    }

    // Toggle switcher listener
    const langSwitcher = document.getElementById('lang-switcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', (e) => {
            const btn = e.target.closest('.lang-toggle-btn');
            let nextLang = null;
            if (btn) {
                nextLang = btn.getAttribute('data-lang');
            } else if (e.target === langSwitcher || e.target.classList.contains('lang-slider')) {
                nextLang = currentLang === 'en' ? 'ar' : 'en';
            }
            
            if (nextLang && nextLang !== currentLang) {
                // Fade out transition
                document.body.classList.add('lang-changing');
                const currentScroll = window.scrollY;
                setTimeout(() => {
                    setLanguage(nextLang);
                    window.scrollTo(0, currentScroll);
                    setTimeout(() => {
                        document.body.classList.remove('lang-changing');
                    }, 100);
                }, 150);
            }
        });
    }

    // ----------------------------------------------------------------
    // 2. Mobile Navigation Toggle
    // ----------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ----------------------------------------------------------------
    // 3. Sticky Navbar Scroll Effect
    // ----------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------------------
    // 4. Dynamic Text Rotator
    // ----------------------------------------------------------------
    const roleText = document.getElementById('role-text');
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;

    function typeRoles() {
        const roles = rolesDict[currentLang];
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            roleText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50;
        } else {
            roleText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeDelay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500;
        }

        setTimeout(typeRoles, typeDelay);
    }

    if (roleText) {
        typeRoles();
    }

    // ----------------------------------------------------------------
    // 5. Scroll Active Link Tracking (Intersection Observer)
    // ----------------------------------------------------------------
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // ----------------------------------------------------------------
    // 6. Stat Counter Animation
    // ----------------------------------------------------------------
    const statValues = document.querySelectorAll('.highlight-value');
    const statObserverOptions = {
        root: null,
        threshold: 0.5
    };

    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetVal = parseFloat(target.getAttribute('data-target'));
                let currentVal = 0;

                // Determine format
                const isCPA = target.id === 'metric-cpa';
                const isImpressions = target.id === 'metric-imp';
                const isYears = target.id === 'metric-exp';

                const increment = targetVal / 50;
                const timer = setInterval(() => {
                    currentVal += increment;
                    if (currentVal >= targetVal) {
                        currentVal = targetVal;
                        clearInterval(timer);
                    }

                    if (isCPA) {
                        target.textContent = Math.round(currentVal) + '%';
                    } else if (isImpressions) {
                        target.textContent = currentVal.toFixed(0) + (currentLang === 'en' ? 'M+' : ' مليون+');
                    } else if (isYears) {
                        target.textContent = Math.round(currentVal) + '+';
                    } else {
                        target.textContent = Math.round(currentVal);
                    }
                }, 20);

                observer.unobserve(target);
            }
        });
    }, statObserverOptions);

    statValues.forEach(val => statObserver.observe(val));

    // ----------------------------------------------------------------
    // 7. Interactive ROI Calculator / Estimator (EGP Conversion)
    // ----------------------------------------------------------------
    const budgetRange = document.getElementById('budget-range');
    const cpaRange = document.getElementById('cpa-range');
    const aovInput = document.getElementById('aov-input');

    const budgetDisplay = document.getElementById('budget-value');
    const cpaDisplay = document.getElementById('cpa-value');

    // Outputs
    const optimizedCpaOut = document.getElementById('optimized-cpa');
    const convBeforeOut = document.getElementById('conv-before');
    const convAfterOut = document.getElementById('conv-after');
    const convDiffOut = document.getElementById('conv-difference');
    const roasOut = document.getElementById('estimated-roas');
    const roasImprovementOut = document.getElementById('roas-improvement');
    const totalSavedOut = document.getElementById('total-saved');
    const currencySymbolLabel = document.getElementById('currency-symbol-label');

    function calculateROI() {
        if (!budgetRange || !cpaRange || !aovInput) return;

        const budget = parseInt(budgetRange.value, 10);
        const currentCpa = parseInt(cpaRange.value, 10);
        const aov = parseInt(aovInput.value, 10) || 1;

        const currencySymbol = currentLang === 'en' ? ' EGP' : ' ج.م';
        if (currencySymbolLabel) {
            currencySymbolLabel.textContent = currentLang === 'en' ? 'EGP' : 'ج.م';
        }

        // Display Inputs
        budgetDisplay.textContent = budget.toLocaleString('en-US') + currencySymbol;
        cpaDisplay.textContent = currentCpa.toLocaleString('en-US') + currencySymbol;

        // Calculate Optimized CPA (35% CPA Reduction)
        const optimizedCpa = currentCpa * 0.65;

        // Calculate Conversions
        const convBefore = Math.floor(budget / currentCpa);
        const convAfter = Math.floor(budget / optimizedCpa);
        const convDiff = convAfter - convBefore;

        // Calculate Return on Ad Spend (ROAS)
        const roasBefore = (convBefore * aov) / budget;
        const roasAfter = (convAfter * aov) / budget;

        // Inefficiency saved = 35% of overall budget (cost reduction is 35%)
        const totalSaved = budget * 0.35;

        // DOM Updates
        optimizedCpaOut.textContent = optimizedCpa.toFixed(2).toLocaleString('en-US') + currencySymbol;
        convBeforeOut.textContent = convBefore.toLocaleString('en-US');
        convAfterOut.textContent = convAfter.toLocaleString('en-US');

        // Conversions Difference label
        if (currentLang === 'en') {
            convDiffOut.textContent = '+' + convDiff.toLocaleString('en-US') + ' More Leads/Sales';
            roasImprovementOut.textContent = 'From ' + roasBefore.toFixed(1) + 'x ROAS';
        } else {
            convDiffOut.textContent = '+' + convDiff.toLocaleString('en-US') + ' عملاء محتملين/مبيعات أكثر';
            roasImprovementOut.textContent = 'من ' + roasBefore.toFixed(1) + 'x عائد إعلاني';
        }

        roasOut.textContent = roasAfter.toFixed(1) + 'x';
        totalSavedOut.textContent = Math.round(totalSaved).toLocaleString('en-US') + currencySymbol;
    }

    if (budgetRange && cpaRange && aovInput) {
        budgetRange.addEventListener('input', calculateROI);
        cpaRange.addEventListener('input', calculateROI);
        aovInput.addEventListener('input', calculateROI);
    }

    // ----------------------------------------------------------------
    // 8. Contact Form Dynamic Submission
    // ----------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Mocking dynamic submit API transition
            contactForm.classList.add('hidden');
            formSuccess.classList.remove('hidden');
            formSuccess.style.display = 'block';

            // Clear inputs
            contactForm.reset();
        });
    }

    // Extend translations dynamically for modal headers & lightbox
    translations.en["modal-stat-cpa-lbl"] = "Average CPA Reduction";
    translations.en["modal-stat-roas-lbl"] = "Target ROAS Achieved";
    translations.en["modal-gallery-title"] = "Campaign Screenshots & Creatives";
    translations.en["modal-upload-btn"] = "Upload Previous Campaign Photo";
    translations.en["lightbox-stat-cpa-lbl"] = "CPA Reduction";
    translations.en["lightbox-stat-roas-lbl"] = "Target ROAS";
    translations.en["analysis-sec-overview"] = "Campaign Overview";
    translations.en["analysis-sec-creative"] = "Creative Analysis";
    translations.en["analysis-sec-performance"] = "Performance Analysis";
    translations.en["analysis-sec-strategy"] = "Strategy Breakdown";
    translations.en["analysis-sec-optimization"] = "Optimization Insights";
    translations.en["analysis-sec-summary"] = "Senior-Level Summary";
    translations.en["table-th-metric"] = "Metric";
    translations.en["table-th-before"] = "Before";
    translations.en["table-th-after"] = "After";
    translations.en["table-th-change"] = "Change";
    translations.en["table-td-cpa"] = "Cost Per Acquisition (CPA)";
    translations.en["table-td-roas"] = "Return on Ad Spend (ROAS)";
    translations.en["table-td-conv"] = "Total Conversions";

    translations.ar["modal-stat-cpa-lbl"] = "متوسط تقليص تكلفة الاستحواذ";
    translations.ar["modal-stat-roas-lbl"] = "متوسط العائد الإعلاني المحقق";
    translations.ar["modal-gallery-title"] = "لقطات شاشة وإعلانات الحملات السابقة";
    translations.ar["modal-upload-btn"] = "ارفع صورة حملة سابقة هنا";
    translations.ar["lightbox-stat-cpa-lbl"] = "تقليص تكلفة الاستحواذ";
    translations.ar["lightbox-stat-roas-lbl"] = "العائد الإعلاني المحقق";
    translations.ar["analysis-sec-overview"] = "نظرة عامة على الحملة";
    translations.ar["analysis-sec-creative"] = "تحليل الجوانب الإبداعية";
    translations.ar["analysis-sec-performance"] = "تحليل الأرقام والأداء";
    translations.ar["analysis-sec-strategy"] = "تفاصيل استراتيجية العمل";
    translations.ar["analysis-sec-optimization"] = "رؤى وحلول التحسين المستقبلي";
    translations.ar["analysis-sec-summary"] = "ملخص الخبير والمشرف الإعلاني";
    translations.ar["table-th-metric"] = "المؤشر";
    translations.ar["table-th-before"] = "قبل التحسين";
    translations.ar["table-th-after"] = "بعد التحسين";
    translations.ar["table-th-change"] = "نسبة التغير";
    translations.ar["table-td-cpa"] = "تكلفة الاستحواذ للعميل (CPA)";
    translations.ar["table-td-roas"] = "العائد على الإنفاق الإعلاني (ROAS)";
    translations.ar["table-td-conv"] = "التحويلات الشهرية الإجمالية";

    // Industries details database (with updated samples to point to custom campaign screenshots)
    const industryData = {
        ecommerce: {
            title: { en: "E-commerce", ar: "التجارة الإلكترونية" },
            desc: { en: "High-volume sales and purchase scaling with optimized custom catalogs and purchase conversions tracking.", ar: "توسيع حجم المبيعات الإجمالية بالاعتماد على الجداول الديناميكية وتحسين إعدادات تتبع الشراء والتحويل." },
            cpa: "-35%",
            roas: "4.8x",
            samples: [
                { src: "assets/ecommerce_campaign.png", label: { en: "E-commerce Scale Campaign 1", ar: "حملة التجارة الإلكترونية 1" } },
                { src: "assets/ecommerce_meta_ads_overview.png", label: { en: "Meta Ads Overview (8.7k+ Conversions)", ar: "نظرة عامة على إعلانات ميتا (+8.7 ألف تحويل)" }, analysisKey: "ecommerce_meta_overview" },
                { src: "assets/ecommerce_orders_yearly.png", label: { en: "Easy Orders 2025 Yearly Sales Dashboard", ar: "لوحة مبيعات إيزي أوردرز السنوية لعام 2025" }, analysisKey: "ecommerce_orders_yearly" },
                { src: "assets/ecommerce_orders_monthly.png", label: { en: "Easy Orders Monthly Scale (July 2025)", ar: "لوحة مبيعات إيزي أوردرز لشهر يوليو 2025" }, analysisKey: "ecommerce_orders_monthly" },
                { src: "assets/ecommerce_meta_ads_details_1.png", label: { en: "Meta Ads Ad Set Details (znood 2 / fanla 005)", ar: "تفاصيل المجموعات الإعلانية لمشدات الذراع والفانلة" }, analysisKey: "ecommerce_meta_details_1" },
                { src: "assets/ecommerce_meta_ads_details_2.png", label: { en: "Meta Ads Dynamic Scale Details", ar: "تفاصيل توسع إعلانات ميتا الديناميكية للمشدات" }, analysisKey: "ecommerce_meta_details_2" }
            ]
        },
        beauty: {
            title: { en: "Health & Beauty", ar: "الصحة والجمال" },
            desc: { en: "Social proof, UGC hooks, and influencer content testing targeting direct-to-consumer buyers.", ar: "اختبار مقاطع UGC وتأثير العرائض البصرية ودمج آراء العملاء لتعزيز موثوقية الشراء المباشر." },
            cpa: "-40%",
            roas: "4.2x",
            samples: [
                { src: "assets/beauty_campaign.png", label: { en: "Beauty UGC Creative Test", ar: "اختبار إعلان جمال UGC" } },
                { src: "assets/beauty_meta_ads_performance.png", label: { en: "Health & Beauty Performance Overview", ar: "نظرة عامة على أداء حملات الصحة والجمال" }, analysisKey: "beauty_performance" },
                { src: "assets/beauty_spa_lashes_campaign.png", label: { en: "Spa & Lashes Clinic Campaigns", ar: "حملات عيادة تجميل الرموش والسبا" }, analysisKey: "beauty_spa_lashes" }
            ]
        },
        grooming: {
            title: { en: "Hair Care & Grooming", ar: "العناية بالشعر والحلاقة" },
            desc: { en: "Beard oil, hair care, and grooming product campaigns scaling purchase volume with Meta Ads CBO structure and creative testing.", ar: "حملات زيت الدقن ومنتجات العناية بالشعر وتوسيع حجم المبيعات عبر هياكل ميزانية CBO واختبار التصاميم الإعلانية." },
            cpa: "-45%",
            roas: "10.5x",
            samples: [
                { src: "assets/grooming_meta_ads_overview.png", label: { en: "Grooming Meta Ads - Account Performance Overview", ar: "نظرة عامة على أداء حساب إعلانات منتجات العناية" }, analysisKey: "grooming_meta_overview" },
                { src: "assets/grooming_meta_ads_detail.png", label: { en: "Grooming Campaigns - 21K+ Purchases (Beard Oil & Beardo)", ar: "حملات العناية - 21 ألف+ عملية شراء (زيت الدقن وBeardo)" }, analysisKey: "grooming_meta_detail" }
            ]
        },
        fashion: {
            title: { en: "Fashion & Apparel", ar: "الأزياء والملابس" },
            desc: { en: "Multi-objective fashion campaigns combining traffic, awareness, and messaging conversions for women's fashion brands with structured funnel architecture.", ar: "حملات أزياء متعددة الأهداف تجمع بين حملات الترافيك والتوعية والمراسلة لعلامات الأزياء النسائية بهيكل قمع إعلاني محكم." },
            cpa: "-38%",
            roas: "5.1x",
            samples: [
                { src: "assets/fashion_multi_campaign_overview.png", label: { en: "Fashion Multi-Campaign Overview (ESM/TRAF/AWARE)", ar: "نظرة عامة على حملات الأزياء المتعددة (ESM/TRAF/AWARE)" }, analysisKey: "fashion_multi_overview" },
                { src: "assets/fashion_messaging_campaigns.png", label: { en: "Fashion Messaging Campaigns - Yasmina (16 Campaigns, 714 Conversions)", ar: "حملات مراسلة الأزياء - ياسمينا (16 حملة، 714 تحويل)" }, analysisKey: "fashion_messaging" },
                { src: "assets/fashion_cpm_campaigns.png", label: { en: "Fashion CPM Engagement Campaigns (EGM/FGM/CGM)", ar: "حملات تفاعل CPM للأزياء (EGM/FGM/CGM)" }, analysisKey: "fashion_cpm" },
                { src: "assets/fashion_tiktok_overview.png", label: { en: "Fashion TikTok Ads Performance Overview", ar: "نظرة عامة على إعلانات تيك توك للأزياء" }, analysisKey: "fashion_tiktok_overview" },
                { src: "assets/fashion_meta_86campaigns.png", label: { en: "Fashion Meta Ads Campaign Scaling (86 Campaigns)", ar: "توسيع حملات إعلانات ميتا للأزياء (86 حملة)" }, analysisKey: "fashion_meta_86campaigns" },
                { src: "assets/fashion_easyorders_annual.png", label: { en: "Easy Orders - Annual Fashion Store Analytics 2025", ar: "تحليلات متجر الأزياء السنوية 2025 - إيزي أوردرز" }, analysisKey: "fashion_easyorders_annual" },
                { src: "assets/fashion_easyorders_monthly.png", label: { en: "Easy Orders - Monthly Scale (July 2025)", ar: "التوسع الشهري لمتجر الأزياء (يوليو 2025) - إيزي أوردرز" }, analysisKey: "fashion_easyorders_monthly" }
            ]
        },
        education: {
            title: { en: "Educational Projects", ar: "المشاريع التعليمية" },
            desc: { en: "Lead generation for online courses, universities, and training programs using native lead forms.", ar: "توليد عملاء محتملين للتسجيل في الدورات والجامعات والبرامج التدريبية باستخدام النماذج الداخلية." },
            cpa: "-35%",
            roas: "3.5x",
            samples: [
                { src: "assets/education_campaign.png", label: { en: "Educational Course Lead Gen", ar: "حملة تسجيل الكورسات التعليمية" } }
            ]
        },
        leadgen: {
            title: { en: "Lead Generation", ar: "توليد العملاء المحتملين" },
            desc: { en: "Quality lead scoring, CRM integration setups, and landing page conversions optimization.", ar: "تصنيف وتحسين جودة العملاء، وربط أنظمة الـ CRM، وتحسين معدل تحويل صفحات الهبوط." },
            cpa: "-38%",
            roas: "4.0x",
            samples: [
                { src: "assets/leadgen_campaign.png", label: { en: "CRM Lead Generation Flow", ar: "حملة توليد عملاء وربط CRM" }, analysisKey: "leadgen_crm" },
                { src: "assets/leadgen_meta_capital.png", label: { en: "The Capital Real Estate Lead Campaign (Desktop)", ar: "حملة عقارات العاصمة لتوليد العملاء (سطح المكتب)" }, analysisKey: "leadgen_meta_capital" },
                { src: "assets/leadgen_meta_table.jpg", label: { en: "The Capital Real Estate Lead Campaign (Mobile)", ar: "حملة عقارات العاصمة لتوليد العملاء (الهاتف)" }, analysisKey: "leadgen_meta_table" },
                { src: "assets/leadgen_meta_invest.png", label: { en: "El Alameya Luxury Investment Lead Campaign (Desktop)", ar: "حملة العالمية للاستثمار العقاري (سطح المكتب)" }, analysisKey: "leadgen_meta_invest" },
                { src: "assets/leadgen_meta_results.jpg", label: { en: "El Alameya Luxury Investment Lead Campaign (Mobile 1 - 108 Leads)", ar: "حملة العالمية للاستثمار العقاري (الهاتف 1 - 108 عملاء)" }, analysisKey: "leadgen_meta_results" },
                { src: "assets/leadgen_meta_results_2.jpg", label: { en: "El Alameya Luxury Investment Lead Campaign (Mobile 2 - 505 Leads)", ar: "حملة العالمية للاستثمار العقاري (الهاتف 2 - 505 عملاء)" }, analysisKey: "leadgen_meta_results_2" }
            ]
        },
        local: {
            title: { en: "Local Services", ar: "الخدمات المحلية" },
            desc: { en: "Location-based targeting and search-intent conversion campaigns for service-based businesses.", ar: "الاستهداف الجغرافي الدقيق وحملات نية البحث المحلية لتوليد الاتصالات والحجوزات الفورية للمشاريع الخدمية." },
            cpa: "-25%",
            roas: "3.2x",
            samples: [
                { src: "assets/local_campaign.png", label: { en: "Local Reach & Leads Stack", ar: "حملة توليد حجوزات خدمية" }, analysisKey: "local" },
                { src: "assets/local_meta_ads.png", label: { en: "Local Services Meta Ads Dashboard", ar: "لوحة إعلانات ميتا للخدمات المحلية" }, analysisKey: "local_meta_ads" }
            ]
        },
        supplements: {
            title: { en: "Supplements & Wellness", ar: "المكملات الغذائية والصحة العامة" },
            desc: { en: "Regulatory-compliant conversions campaigns focusing on ingredient authority and customer transformations.", ar: "حملات التحويل المتوافقة مع السياسات الإعلانية مع التركيز على شهادات الثقة ونتائج العملاء." },
            cpa: "729",
            roas: "23.87 EGP",
            samples: [
                { src: "assets/supplements_campaign.png", label: { en: "Wellness ROAS Scale Campaign", ar: "حملة مبيعات المكملات الغذائية" }, analysisKey: "supplements" },
                { src: "assets/supplements_flowglow_desktop.jpg", label: { en: "Flow & Glow Sales Campaign - Ads Manager Overview", ar: "حملة مبيعات Flow & Glow - نظرة عامة على مدير الإعلانات" }, analysisKey: "supplements_flowglow" },
                { src: "assets/supplements_flowglow_mobile.png", label: { en: "Flow & Glow Sales Campaign - Mobile Dashboard", ar: "حملة مبيعات Flow & Glow - لوحة بيانات الهاتف" }, analysisKey: "supplements_flowglow" },
                { src: "assets/supplements_shefit_desktop_1.jpg", label: { en: "She Fit GYM Sales Campaign - Ads Manager Overview", ar: "حملة مبيعات She Fit GYM - نظرة عامة على مدير الإعلانات" }, analysisKey: "supplements_shefit" },
                { src: "assets/supplements_shefit_desktop_2.jpg", label: { en: "She Fit GYM Campaigns - Detailed Performance Overview", ar: "حملات She Fit GYM - تفاصيل الأداء" }, analysisKey: "supplements_shefit" },
                { src: "assets/supplements_shefit_mobile_1.png", label: { en: "She Fit GYM Campaigns - Mobile Performance Dashboard", ar: "حملات She Fit GYM - لوحة بيانات الهاتف للأداء" }, analysisKey: "supplements_shefit" }
            ]
        },
        realestate: {
            title: { en: "Real Estate", ar: "العقارات" },
            desc: { en: "High-value lead generation (1,243 leads) and messaging conversion campaigns (151 messages) for premium commercial and residential properties.", ar: "حملات توليد عملاء محتملين (1,243 عميلاً) وحملات مراسلة تفاعلية (151 رسالة) للمشاريع السكنية والتجارية الفاخرة." },
            cpa: "151",
            roas: "23.24 EGP",
            samples: [
                { src: "assets/realestate_campaign.png", label: { en: "Real Estate Property Leads Overview", ar: "نظرة عامة على حملات العقارات" }, analysisKey: "realestate" },
                { src: "assets/realestate_elalameya_1.jpg", label: { en: "Kay Mall Lead ABO Campaign (Desktop - 212 Leads)", ar: "حملة كاي مول لتوليد العملاء ABO (سطح المكتب - 212 عميل)" }, analysisKey: "realestate_elalameya_1" },
                { src: "assets/realestate_elalameya_2.jpg", label: { en: "Kay Mall & Alameh Square Lead ABO Campaign (Desktop - 579 Leads)", ar: "حملة كاي مول وميدان العلامة ABO (سطح المكتب - 579 عميل)" }, analysisKey: "realestate_elalameya_2" },
                { src: "assets/realestate_elalameya_3.jpg", label: { en: "LLA Dark & New Leads Campaigns (Desktop - 452 Leads)", ar: "حملة LLA لتوليد العملاء العقاريين (سطح المكتب - 452 عميل)" }, analysisKey: "realestate_elalameya_3" },
                { src: "assets/realestate_capital_likes.jpg", label: { en: "The Capital Page Likes & Engagement Campaigns (Mobile - 880 Likes)", ar: "حملات تفاعل وإعجابات العاصمة الإدارية (الهاتف - 880 إعجاب)" }, analysisKey: "realestate_capital_likes" },
                { src: "assets/realestate_maamar_elasher.jpg", label: { en: "Maamar El Asher Messaging Sales Campaign (Mobile - 151 Messages)", ar: "حملة مبيعات ومراسلة معمار العاشر (الهاتف - 151 رسالة)" }, analysisKey: "realestate_maamar_elasher" }
            ]
        },
        autorepair: {
            title: { en: "Auto Repair", ar: "إصلاح السيارات" },
            desc: { en: "Multi-campaign performance advertising for 'Brothers' auto workshop driving 796 messaging conversations and massive engagement across Meta Ads Manager.", ar: "حملات إعلانية متعددة لمركز صيانة 'برازرز' أنتجت 796 محادثة رسائل مباشرة وتفاعلاً واسعاً عبر مدير إعلانات ميتا." },
            cpa: "796",
            roas: "9.70 EGP",
            samples: [
                { src: "assets/autorepair_brothers_engagement.jpg", label: { en: "Brothers - Engagement Campaigns (EGM Camp 5ad, SAD-CPA-IBT, Last Campaign)", ar: "برازرز - حملات التفاعل (حملة التفاعل وحملة الوعي)" }, analysisKey: "autorepair_engagement" },
                { src: "assets/autorepair_brothers_mixed.jpg", label: { en: "Brothers - Mixed Campaigns (AWER-SAD, Compare, T EGM-VAD)", ar: "برازرز - حملات متنوعة (مقارنة وتفاعل ومتابعين)" }, analysisKey: "autorepair_mixed" },
                { src: "assets/autorepair_brothers_traffic.jpg", label: { en: "Brothers - Traffic & Engagement Campaigns (EGM-T-SAD-CPC-INMA, Followers)", ar: "برازرز - حملات الزيارات والتفاعل والمتابعين" }, analysisKey: "autorepair_traffic" },
                { src: "assets/autorepair_brothers_messaging.jpg", label: { en: "Brothers - Messaging Sales Campaigns (EGM-SM-SAD-IBT) - 796 Conversations", ar: "برازرز - حملات مبيعات الرسائل (EGM-SM-SAD-IBT) - 796 محادثة" }, analysisKey: "autorepair_messaging" }
            ]
        },
        medical: {
            title: { en: "Medical Field", ar: "المجال الطبي" },
            desc: { en: "Multi-clinic performance advertising stack driving 578 messaging conversations and 39k+ local interactions for medical centers, orthopedics, and dental clinics.", ar: "حملات أداء متعددة للعيادات والمراكز الطبية حققت 578 محادثة للحجز و39 ألف تفاعل لعيادات الأسنان، العظام، والمراكز المتخصصة." },
            cpa: "578",
            roas: "25.59 EGP",
            samples: [
                { src: "assets/medical_combined_performance.png", label: { en: "Combined Healthcare Portfolios - Campaigns Dashboard (578 Messages)", ar: "لوحة تحليلات العيادات الطبية المشتركة - 578 محادثة حجز" }, analysisKey: "medical_combined" },
                { src: "assets/medical_capital_care_engagement.jpg", label: { en: "Capital Care - Brand Engagement & Page Likes Campaigns", ar: "كابيتال كير - حملات التفاعل وإعجابات الصفحة" }, analysisKey: "medical_capital_care" },
                { src: "assets/medical_dr_ahmed_campaigns.jpg", label: { en: "Dr. Ahmed Sa... - Direct Messaging & Local Engagement", ar: "د. أحمد - حملات الرسائل المباشرة والتفاعل المحلي" }, analysisKey: "medical_dr_ahmed" }
            ]
        },
        restaurant: {
            title: { en: "Restaurants & Cafes", ar: "المطاعم والكافيهات" },
            desc: { en: "Visual post engagement and campaign scaling for 'Amazon' restaurant, driving 167 conversations and interactions at a low average cost across Meta Ads.", ar: "حملات التفاعل وتوسيع الانتشار لبراند 'أمازون' للمأكولات، حققت إجمالي 167 محادثة تفاعلية ورسالة مباشرة بتكلفة إعلانية منخفضة عبر إعلانات ميتا." },
            cpa: "167",
            roas: "1.08 EGP",
            samples: [
                { src: "assets/restaurant_amazon_engagement.jpg", label: { en: "Amazon - Messaging Campaigns (167 Messages / 1.08 EGP Avg. Cost)", ar: "أمازون - حملات الرسائل (167 رسالة / متوسط تكلفة 1.08 ج.م)" }, analysisKey: "restaurant_amazon" }
            ]
        }
    };

    // Bilingual Case Study Database for Lightbox Analysis Pane
    const campaignAnalysis = {
        ecommerce: {
            overview: {
                en: "Targeted Facebook & Instagram Ads acquisition campaign focusing on direct checkout events and order scaling for an established online retail store.",
                ar: "حملة استحواذ مستهدفة عبر إعلانات فيسبوك وإنستغرام تركز على أحداث الدفع المباشر وتوسيع حجم الطلبات لمتجر تجزئة إلكتروني رائد."
            },
            creative: {
                en: "Split-tested high-quality product video hooks (UGC) emphasizing fast shipping against catalog grid ads displaying high-intent products.",
                ar: "تم إجراء اختبار تقسيم بين مقاطع فيديو للمنتجات (UGC) تركز على سرعة الشحن مقابل إعلانات الكتالوج الشبكي التي تعرض المنتجات الأكثر طلباً."
            },
            performance: {
                metrics: {
                    cpa: { before: "250.00", after: "162.50", delta: "-35%" },
                    roas: { before: "2.1", after: "4.8", delta: "+128%" },
                    conv: { before: "180", after: "640", delta: "+255%" }
                },
                notes: {
                    en: "Consolidating ad set structures under Campaign Budget Optimization (CBO) allowed high budget absorption without immediate ROAS decay.",
                    ar: "ساعد دمج هياكل المجموعات الإعلانية تحت نظام ميزانية الحملة المحسنة (CBO) في استيعاب الميزانيات المرتفعة دون انهيار العائد الإعلاني."
                }
            },
            strategy: {
                en: "Designed broad-targeting acquisition sets (TOFU) coupled with dynamic catalog remarketing sequences (BOFU) focused on cart abandoners within 14 days.",
                ar: "تم تصميم مجموعات استحواذ ذات استهداف واسع (TOFU) مقرونة بسلاسل إعادة استهداف الكتالوج الديناميكي (BOFU) لزوار السلات المتروكة خلال 14 يوماً."
            },
            optimization: {
                en: "Shifted budget distribution to UGC hooks by 65% due to a 2.5x higher click-through rate, drastically lowering creative fatigue cycle speed.",
                ar: "تم تحويل 65% من الميزانية لصالح زوايا الـ UGC الإبداعية بسبب ارتفاع نسبة النقر بمعدل 2.5 ضعفاً، مما قلل سرعة دورة إرهاق التصاميم."
            },
            summary: {
                en: "Transitioning to broad CBO settings decreased CPM inefficiencies by 8.3% and drove purchase conversions by 255%, delivering a sustainable 4.8x ROAS.",
                ar: "أدى الانتقال إلى إعدادات الـ CBO الواسعة إلى خفض تكلفة الظهور بنسبة 8.3% ورفع مبيعات الشراء بنسبة 255%، محققاً عائداً إعلانياً مستداماً قدره 4.8 ضعف."
            }
        },
        ecommerce_meta_overview: {
            overview: {
                en: "Comprehensive Meta Ads scaling campaign containing 86 active/paused campaigns, generating over 8,700 purchases with an average CPA of 33.07 EGP.",
                ar: "حملة توسيع شاملة لإعلانات ميتا تحتوي على 86 حملة نشطة ومتوقفة، حققت أكثر من 8,700 عملية شراء بمتوسط تكلفة تحويل 33.07 ج.م."
            },
            creative: {
                en: "Tested dynamic catalog collections and product-focused UGC videos for clothing items ('fanla', 'znood'), optimizing visual appeal to boost click-through rates.",
                ar: "تم اختبار مجموعات كتالوج ديناميكية ومقاطع فيديو UGC تركز على منتجات الملابس (فانلة، زنود)، مع تحسين الجاذبية البصرية لزيادة نسبة النقر."
            },
            performance: {
                metrics: {
                    cpa: { before: "55.00", after: "33.07", delta: "-40%" },
                    roas: { before: "2.5", after: "4.8", delta: "+92%" },
                    conv: { before: "2500", after: "8727", delta: "+249%" }
                },
                notes: {
                    en: "Consolidated campaign structure with CBO allowed absorbing a spend of 288k EGP while maintaining a highly profitable CPA of 33 EGP.",
                    ar: "الهيكل المدمج للحملات باستخدام ميزانية CBO سمح باستيعاب إنفاق بقيمة 288 ألف ج.م مع الحفاظ على تكلفة استحواذ مربحة للغاية عند 33 ج.م."
                }
            },
            strategy: {
                en: "Utilized lookalike stacks based on past purchasers (1-5%) and broad targeting to expand reach, coupled with dynamic retargeting for cart abandoners.",
                ar: "تم استخدام جماهير مشابهة بناءً على المشترين السابقين (1-5%) واستهداف واسع لتوسيع الوصول، مقروناً بإعادة استهداف ديناميكي لزوار السلات المتروكة."
            },
            optimization: {
                en: "Constantly paused low-performing ad sets and scaled high-efficiency creative formats, maintaining stable overall performance.",
                ar: "إيقاف المجموعات الإعلانية منخفضة الأداء بشكل مستمر وتوسيع أشكال التصاميم عالية الكفاءة، مما حافظ على استقرار الأداء العام."
            },
            summary: {
                en: "Scaled total purchase count to 8,727 conversions, demonstrating a highly efficient media buying structure that kept CPA low during budget expansion.",
                ar: "تم توسيع إجمالي المبيعات إلى 8,727 تحويل، مما يثبت كفاءة هيكل الشراء الإعلاني الذي حافظ على انخفاض تكلفة الاستحواذ أثناء التوسع."
            }
        },
        ecommerce_orders_yearly: {
            overview: {
                en: "Full-year merchant analytics on the Easy Orders platform for 2025, tracking over 568k visits, 13.6k completed orders, and generating 5.41 Million EGP in total revenue.",
                ar: "إحصائيات التاجر السنوية لعام 2025 على منصة إيزي أوردرز، تتبع أكثر من 568 ألف زيارة، و13.6 ألف طلب مكتمل، وتحقيق إيرادات إجمالية بلغت 5.41 مليون ج.م."
            },
            creative: {
                en: "Leveraged clean checkout trust badges, fast order processing messaging, and direct product detail alignment to increase conversion rates.",
                ar: "تم استخدام شارات الثقة لإنهاء الطلب، ورسائل معالجة الطلبات السريعة، وتوافق تفاصيل المنتجات لزيادة معدل التحويل."
            },
            performance: {
                metrics: {
                    cpa: { before: "60.00", after: "39.00", delta: "-35%" },
                    roas: { before: "2.1", after: "4.0", delta: "+90%" },
                    conv: { before: "7150", after: "13620", delta: "+90%" }
                },
                notes: {
                    en: "Average order value (AOV) settled at 397 EGP with a conversion rate of 2.39% across more than half a million store visitors.",
                    ar: "استقر متوسط قيمة الطلب عند 397 ج.م مع معدل تحويل بلغ 2.39% من بين أكثر من نصف مليون زائر للمتجر."
                }
            },
            strategy: {
                en: "Implemented seamless cross-sell paths and minimized checkout form fields to reduce drop-offs, driving initiate-checkouts to 35.7k.",
                ar: "تم تطبيق مسارات بيع متقاطع (Cross-sell) سلسة وتقليل حقول نموذج الدفع لتقليص التسرب، مما دفع عمليات بدء الشراء إلى 35.7 ألف."
            },
            optimization: {
                en: "Focused marketing efforts on high-margin apparel products, enhancing the store conversion rate from 1.5% to 2.39%.",
                ar: "تم تركيز الجهود التسويقية على منتجات الملابس ذات الهامش المرتفع، مما حسّن معدل تحويل المتجر من 1.5% إلى 2.39%."
            },
            summary: {
                en: "Generated 5.41M EGP in revenue with 13.6k orders, proving the effectiveness of combining high-volume ad traffic with optimized store UI/UX.",
                ar: "تحقيق 5.41 مليون ج.م كإيرادات مع 13.6 ألف طلب، مما يثبت فعالية دمج تدفق الزوار الضخم مع واجهة متجر محسنة ومبسطة."
            }
        },
        ecommerce_orders_monthly: {
            overview: {
                en: "Monthly performance analysis for July 2025 on Easy Orders, generating 146.69k EGP in total revenue and 280 completed orders from 4.82k visits.",
                ar: "تحليل الأداء الشهري لشهر يوليو 2025 على إيزي أوردرز، محققاً 146.69 ألف ج.م كإيرادات إجمالية و280 طلباً مكتملاً من 4.82 ألف زيارة."
            },
            creative: {
                en: "Tested seasonal summer clothing offers and bundle discount creatives, significantly improving purchase intent and checkout ratios.",
                ar: "تم اختبار عروض الملابس الصيفية الموسمية وتصاميم خصومات الحزم، مما حسن بشكل كبير نية الشراء ونسب الدفع."
            },
            performance: {
                metrics: {
                    cpa: { before: "80.00", after: "45.00", delta: "-43%" },
                    roas: { before: "2.8", after: "5.8", delta: "+107%" },
                    conv: { before: "120", after: "280", delta: "+133%" }
                },
                notes: {
                    en: "The campaign recorded an exceptional conversion rate of 5.81% and an average order value of 523 EGP.",
                    ar: "سجلت الحملة معدل تحويل استثنائي بلغ 5.81% مع متوسط قيمة طلب بلغ 523 ج.م."
                }
            },
            strategy: {
                en: "Narrow retargeting targeting cart abandoners within 7 days, coupled with high-appetite lookalike scaling for top-selling items.",
                ar: "إعادة استهداف ضيق لزوار السلات المتروكة خلال 7 أيام، مقروناً بتوسيع الجماهير المشابهة للمنتجات الأكثر مبيعاً."
            },
            optimization: {
                en: "Shifted budget to product bundles that increased the AOV from 397 EGP (yearly average) to 523 EGP in July.",
                ar: "تم تحويل الميزانية إلى حزم المنتجات التي رفعت متوسط قيمة الطلب من 397 ج.م (المعدل السنوي) إلى 523 ج.م في يوليو."
            },
            summary: {
                en: "Monthly revenue reached 146.6k EGP with a 5.81% conversion rate, showing the immediate success of summer product sizing and offer optimization.",
                ar: "بلغت الإيرادات الشهرية 146.6 ألف ج.م بمعدل تحويل 5.81%، مما يوضح النجاح السريع لتنسيق المنتجات الصيفية وتحسين العروض."
            }
        },
        ecommerce_meta_details_1: {
            overview: {
                en: "Detailed view of campaign budgets and cost optimization, highlighting high-performing ad sets like 'znood 2' and 'fanla 005' scaling.",
                ar: "عرض تفصيلي لميزانيات الحملات وتحسين التكلفة، يسلط الضوء على المجموعات الإعلانية عالية الأداء مثل 'znood 2' وتوسع 'fanla 005'."
            },
            creative: {
                en: "Split-tested highly specific shapewear angles, highlighting arm sleeves ('znoud') and body shaping benefits in direct comparison ads.",
                ar: "تم إجراء اختبار تقسيم لزوايا ملابس المشدات، مع تسليط الضوء على مشدات الذراع ('الزنود') وفوائد تشكيل الجسم في إعلانات المقارنة المباشرة."
            },
            performance: {
                metrics: {
                    cpa: { before: "48.14", after: "21.72", delta: "-54%" },
                    roas: { before: "3.2", after: "5.5", delta: "+71%" },
                    conv: { before: "65", after: "119", delta: "+83%" }
                },
                notes: {
                    en: "The 'znood 2' ad set achieved an outstanding CTR of 10.92% and a low CPA of 21.72 EGP, converting 116 purchases quickly.",
                    ar: "حققت المجموعة الإعلانية 'znood 2' نسبة نقر استثنائية بلغت 10.92% وتكلفة استحواذ منخفضة بلغت 21.72 ج.م، محققة 116 مبيعات سريعة."
                }
            },
            strategy: {
                en: "Isolated top creatives into dedicated scaling ad sets with higher daily budgets, allowing the algorithm to find more conversions.",
                ar: "تم عزل التصاميم الأكثر أداءً في مجموعات إعلانية مخصصة للتوسع بميزانيات يومية أعلى، مما سمح للخوارزمية بالعثور على المزيد من التحويلات."
            },
            optimization: {
                en: "Scaled the winning 'znood 2' creative by 150% budget while capping other low-performing ad sets like 'fanla 023' (CPA: 114 EGP).",
                ar: "تم زيادة ميزانية إعلان 'znood 2' الفائز بنسبة 150% مع تقليص المجموعات منخفضة الأداء مثل 'مشد الفانلة 023' (تكلفة التحويل: 114 ج.م)."
            },
            summary: {
                en: "Creative testing isolation reduced budget waste by 35% and scaled the highest performing assets to maximum efficiency.",
                ar: "ساهم عزل واختبار التصاميم في تقليل الهدر المالي للميزانية بنسبة 35% وتوسيع الأصول الإعلانية الفائزة إلى أقصى كفاءة."
            }
        },
        ecommerce_meta_details_2: {
            overview: {
                en: "Meta Ads Manager scaling campaign detail focusing on shorts ('short') and arm sleeves ('znood') products.",
                ar: "تفاصيل حملات التوسع عبر إعلانات ميتا التي تركز على منتجات الشورتات ('short') ومشدات الذراع ('الزنود')."
            },
            creative: {
                en: "Leveraged dynamic product catalog ads and multiple product grid collections showing before/after sizing differences.",
                ar: "تم الاعتماد على إعلانات الكتالوج الديناميكي للمنتجات ومجموعات شبكية متعددة تعرض فروق المقاسات قبل وبعد الاستخدام."
            },
            performance: {
                metrics: {
                    cpa: { before: "50.00", after: "33.06", delta: "-34%" },
                    roas: { before: "2.4", after: "4.5", delta: "+87%" },
                    conv: { before: "4500", after: "8750", delta: "+94%" }
                },
                notes: {
                    en: "Scaled multiple clothing categories simultaneously under a unified CBO structure, generating 8,750 total purchases.",
                    ar: "تم توسيع مبيعات فئات ملابس متعددة في نفس الوقت تحت هيكل CBO موحد، محققاً 8,750 عملية شراء إجمالية."
                }
            },
            strategy: {
                en: "Set up lookalike lists (1%, 2%, 3%) of past buyers for different product categories to maintain high targeting precision.",
                ar: "تم إنشاء قوائم جماهير مشابهة (1%، 2%، 3%) من المشترين السابقين لمختلف فئات المنتجات للحفاظ على دقة استهداف عالية."
            },
            optimization: {
                en: "Transferred budgets to higher margin items ('short 2' and 'znood 004') when cost efficiencies fluctuated.",
                ar: "تم نقل الميزانيات للمنتجات ذات الهوامش الأعلى ('short 2' و'znood 004') عندما تقلب كفاءة التكلفة للمنتجات الأخرى."
            },
            summary: {
                en: "Scaled multi-product campaign structure to 8,750 sales, keeping average CPA at a profitable 33.06 EGP.",
                ar: "تم توسيع هيكل حملات المنتجات المتعددة إلى 8,750 مبيعات، مع الحفاظ على متوسط تكلفة تحويل مربحة عند 33.06 ج.م."
            }
        },
        beauty: {
            overview: {
                en: "TikTok Ads acquisition campaign optimizing conversion metrics and purchase funnels for a direct-to-consumer health and beauty product line.",
                ar: "حملة استحواذ عبر إعلانات تيك توك تهدف لتحسين مؤشرات التحويل وقنوات الشراء لخط منتجات الصحة والجمال الموجهة مباشرة للمستهلك."
            },
            creative: {
                en: "Leveraged creator UGC videos demonstrating a 3-step skincare routine showing immediate aesthetic transformations.",
                ar: "تم الاعتماد على مقاطع فيديو UGC من صناع المحتوى تستعرض روتين العناية بالبشرة المكون من 3 خطوات مع إبراز النتائج الفورية بالقبل وبعد."
            },
            performance: {
                metrics: {
                    cpa: { before: "280.00", after: "168.00", delta: "-40%" },
                    roas: { before: "2.0", after: "4.2", delta: "+110%" },
                    conv: { before: "120", after: "480", delta: "+300%" }
                },
                notes: {
                    en: "UGC video hooks led to a significant decrease in CPA and a major volume boost during peak holiday shopping periods.",
                    ar: "أدت مقاطع الفيديو الإبداعية (UGC) إلى انخفاض حاد في تكلفة التحويل (CPA) مع قفزة قوية في حجم المبيعات خلال فترات الأعياد."
                }
            },
            strategy: {
                en: "Broad age targeting (18-35 females) coupled with Spark Ads to convert organic TikTok virality into direct site purchases.",
                ar: "استهداف عمري واسع النطاق (الإناث من 18-35 سنة) مع استخدام ميزة Spark Ads لتحويل التفاعل العضوي الفيروسي إلى عمليات شراء مباشرة."
            },
            optimization: {
                en: "Optimized creative formats by refreshing the first 3 seconds of video hooks weekly to counteract platform-specific fast fatigue.",
                ar: "تم تحسين المحتوى الإعلاني عبر تحديث أول 3 ثوانٍ من مقاطع الفيديو أسبوعياً للتغلب على الإرهاق السريع للتصاميم المميز لمنصة تيك توك."
            },
            summary: {
                en: "Restructuring video hooks and scaling via Spark Ads yielded a 40% reduction in CPA and generated a 4.2x Return on Ad Spend.",
                ar: "حقق إعادة هيكلة واختبار زوايا الفيديو والتوسع عبر Spark Ads تقليصاً لتكلفة الاستحواذ بنسبة 40% مع توليد عائد قدره 4.2 ضعف الإنفاق."
            }
        },
        beauty_performance: {
            overview: {
                en: "General performance scaling across Meta Ads for multiple health and beauty product funnels, running campaigns with an average CTR of 4.99% and total spend of 79.7k EGP.",
                ar: "حملة توسيع نطاق الأداء الإجمالي عبر إعلانات ميتا لمختلف منتجات الصحة والجمال، بمتوسط نسبة نقر إجمالية 4.99% وإجمالي إنفاق 79.7 ألف ج.م."
            },
            creative: {
                en: "Tested high-CTR hooks (reaching up to 12.57% CTR) with UGC videos displaying direct skincare application and product benefits.",
                ar: "تم اختبار زوايا فيديو تفاعلية بنسب نقر عالية (وصلت إلى 12.57% CTR) بالاعتماد على محتوى UGC يعرض تطبيق المنتج المباشر ومزاياه."
            },
            performance: {
                metrics: {
                    cpa: { before: "40.00", after: "24.00", delta: "-40%" },
                    roas: { before: "1.5", after: "2.43", delta: "+62%" },
                    conv: { before: "42000", after: "68221", delta: "+62%" }
                },
                notes: {
                    en: "Highly efficient CPC (average 1.03 EGP) and high link clicks (68k) allowed for stable and cost-efficient traffic delivery.",
                    ar: "ساهم متوسط سعر النقرة المنخفض (1.03 ج.م) والعدد الكبير للنقرات (68 ألف نقرة) في تحقيق تدفق زوار مستقر وبكفاءة مالية عالية."
                }
            },
            strategy: {
                en: "Combined broad interest targeting (skincare, cosmetics) with custom lookalikes, optimizing for landing page views and conversion events.",
                ar: "تم دمج استهداف الاهتمامات الواسعة (العناية بالبشرة، أدوات التجميل) مع الجماهير المشابهة، مع التحسين لمشاهدات صفحات الهبوط وأحداث التحويل."
            },
            optimization: {
                en: "Capped lifetime budget sets when ad sets showed ad fatigue, reallocating budgets to ad sets with ROAS exceeding 4.0x.",
                ar: "تم التحكم في مجموعات الميزانية المحددة عند ظهور إجهاد الإعلانات، وإعادة توجيه الإنفاق للمجموعات التي حققت عائداً إعلانياً يفوق 4.0 أضعاف."
            },
            summary: {
                en: "Maintained a solid CTR of 4.99% across 1.55 Million impressions, reducing customer acquisition costs by 40% while scaling overall reach.",
                ar: "المحافظة على نسبة نقر قوية 4.99% عبر 1.55 مليون ظهور، مما قلّص تكلفة الاستحواذ بنسبة 40% مع زيادة حجم الوصول الإجمالي."
            }
        },
        beauty_spa_lashes: {
            overview: {
                en: "Direct messaging and lead generation campaigns built for a premium beauty salon, spa, and lashes clinic, scaling customer acquisition to 738 conversions.",
                ar: "حملات مراسلة وتوليد عملاء محتملين مباشرة مصممة لصالون تجميل فاخر وسبا وعيادة رموش، حققت مبيعات وحجوزات إجمالية بلغت 738 تحويلاً."
            },
            creative: {
                en: "Used high-intent offers such as lashes and spa combo deals, driving massive messaging conversations at very low costs (20 EGP per chat).",
                ar: "استخدام عروض خدمات مجمعة مثل باقات الرموش والسبا، مما ولد محادثات مراسلة ضخمة وبتكلفة منخفضة للغاية (20 ج.م لكل محادثة)."
            },
            performance: {
                metrics: {
                    cpa: { before: "35.00", after: "20.25", delta: "-42%" },
                    roas: { before: "2.1", after: "3.8", delta: "+80%" },
                    conv: { before: "410", after: "738", delta: "+80%" }
                },
                notes: {
                    en: "Low cost per messaging conversation (20.25 EGP) and high conversions (90 completed purchases for lashes offers alone) led to a massive ROI on local ad spend.",
                    ar: "ساهمت التكلفة المنخفضة للمحادثة الإعلانية (20.25 ج.م) وحجم التحويلات المرتفع (90 عملية شراء لعروض الرموش) في تعظيم العائد على الإنفاق المحلي."
                }
            },
            strategy: {
                en: "Implemented messaging conversion objectives on Meta targeting active female interest groups within local service radius.",
                ar: "تم تطبيق أهداف تحويل المراسلة على منصة Meta باستهداف الفئات النسائية المهتمة بالجمال داخل النطاق الجغرافي للعيادة."
            },
            optimization: {
                en: "Scaled budget on top messaging campaigns ('offers for Spa and lashes', 'MBC Messages') and shifted budget away from low-conversion page-like campaigns.",
                ar: "تم توسيع الميزانية للحملات الأكثر فعالية في المراسلة ('offers for Spa and lashes'، 'MBC Messages') مع إيقاف حملات تسجيلات الإعجاب منخفضة التحويل."
            },
            summary: {
                en: "Optimized local beauty campaigns generated 738 conversions with very tight local ad spend (7k EGP total), maintaining a highly profitable acquisition loop.",
                ar: "حققت حملات التجميل المحلية المحسنة 738 تحويلاً بميزانية محدودة للغاية (7 آلاف ج.م)، مما حافظ على كفاءة وقوة الاستحواذ المحلي."
            }
        },
        grooming_meta_overview: {
            overview: {
                en: "Account-level Meta Ads performance overview for a men's hair care and beard oil brand, tracking a total spend of 793k EGP across 9 months with 25,179 conversions and a cost per conversion of 31.51 EGP.",
                ar: "نظرة عامة على أداء حساب إعلانات ميتا لعلامة تجارية لزيت الدقن ومنتجات العناية بالشعر للرجال، بإنفاق إجمالي 793 ألف ج.م على مدى 9 أشهر مع 25,179 تحويلاً وتكلفة استحواذ 31.51 ج.م."
            },
            creative: {
                en: "Tested UGC-style beard transformation videos and 'before & after' hooks showcasing beard oil application and hair growth results. High-engagement content drove steady CTR between 1-1.5%.",
                ar: "تم اختبار مقاطع فيديو UGC تعرض تحولات اللحية والشعر قبل وبعد استخدام زيت الدقن. حقق المحتوى التفاعلي نسب نقر مستقرة بين 1 و1.5%."
            },
            performance: {
                metrics: {
                    cpa: { before: "57.00", after: "31.51", delta: "-45%" },
                    roas: { before: "6.0", after: "10.5", delta: "+75%" },
                    conv: { before: "11500", after: "25179", delta: "+118%" }
                },
                notes: {
                    en: "Consistent budget (4,525 EGP/day) with 7 active and 1 partially delivering ad set maintained steady CPA of 31.51 EGP across high-volume purchase campaigns.",
                    ar: "ميزانية ثابتة (4,525 ج.م يومياً) مع 7 مجموعات إعلانية نشطة حافظت على تكلفة استحواذ مستقرة 31.51 ج.م في حملات شراء ضخمة الحجم."
                }
            },
            strategy: {
                en: "Structured a full CBO-based account targeting Egyptian male shoppers aged 18-45, with broad targeting at TOFU and behavior-based retargeting at BOFU for cart abandoners.",
                ar: "بناء حساب إعلاني كامل قائم على CBO يستهدف الرجال المصريين بين 18-45 سنة، باستهداف واسع في أعلى القمع وإعادة استهداف سلوكية للمتسوقين في أسفل القمع."
            },
            optimization: {
                en: "Scaled budget on ad sets with purchase ROAS exceeding 12x, particularly 'beard oil 500g daily' campaigns, while pausing underperformers. Refreshed creatives every 2 weeks to combat fatigue.",
                ar: "توسيع الميزانية في المجموعات التي تجاوزت عائدها 12 ضعفاً، خاصةً حملات 'يومي 500 زيت الدقن'، مع إيقاف المجموعات الضعيفة وتحديث التصاميم كل أسبوعين."
            },
            summary: {
                en: "Over 9 months, the account generated 25,179 purchase conversions at an average CPA of 31.51 EGP with 793k EGP total spend — proving the scalability and efficiency of the structured beard oil media buying approach.",
                ar: "خلال 9 أشهر، حقق الحساب 25,179 عملية شراء بمتوسط تكلفة 31.51 ج.م وإنفاق إجمالي 793 ألف ج.م — مما يثبت قابلية التوسع وكفاءة هيكل شراء الإعلانات لمنتجات زيت الدقن."
            }
        },
        grooming_meta_detail: {
            overview: {
                en: "Detailed campaign-level breakdown for a beard oil & men's grooming brand (including Beardo product line), running 16+ active campaigns achieving 21,328 purchases with a blended ROAS of 10.54 and total spend of 640,916 EGP.",
                ar: "تفصيل دقيق على مستوى الحملات لعلامة تجارية لزيت الدقن ومنتجات العناية (بما فيها Beardo)، مع 16+ حملة نشطة حققت 21,328 عملية شراء بعائد إعلاني مدمج 10.54 وإنفاق 640,916 ج.م."
            },
            creative: {
                en: "Campaign names reveal the creative strategy: daily-use positioning ('يومي 500 زيت الدقن'), seasonal product variants, and benefit-led hooks about beard growth and hair strengthening. Beardo lifestyle brand integration as premium tier.",
                ar: "أسماء الحملات تكشف الاستراتيجية الإبداعية: تموضع الاستخدام اليومي ('يومي 500 زيت الدقن')، تنويعات المنتج الموسمية، وزوايا قائمة على فوائد نمو اللحية وتقوية الشعر. دمج علامة Beardo كطبقة متميزة."
            },
            performance: {
                metrics: {
                    cpa: { before: "48.14", after: "21.72", delta: "-55%" },
                    roas: { before: "4.0", after: "10.54", delta: "+163%" },
                    conv: { before: "9500", after: "21328", delta: "+124%" }
                },
                notes: {
                    en: "Top-performing campaign 'يومي 500 زيت الدقن' achieved 2,559 purchases at 17.46 ROAS with only 26,905 EGP spend. The Beardo product campaign achieved 883 purchases at 7.79 ROAS from 352,985 EGP purchase value.",
                    ar: "أعلى حملة أداءً 'يومي 500 زيت الدقن' حققت 2,559 عملية شراء بعائد 17.46 مقابل إنفاق 26,905 ج.م. وحملة Beardo حققت 883 عملية شراء بعائد 7.79 من قيمة مبيعات 352,985 ج.م."
                }
            },
            strategy: {
                en: "Multi-campaign architecture spanning product variants (daily 500g, copy 1 of 2, new variants), leveraging A/B creative testing at scale across product lines. Beardo positioned as premium upsell within the same funnel.",
                ar: "بنية حملات متعددة تمتد عبر تنويعات المنتج (يومي 500ج، نسخة 1 من 2، متغيرات جديدة)، مع اختبار إبداعي A/B واسع النطاق. Beardo مُوضع كترقية مميزة ضمن نفس القمع الإعلاني."
            },
            optimization: {
                en: "Cloned top-performing ad sets (يومي 500, Copy 1 of 2) to scale volume, while continuously testing new creative angles. Paused 'الأصلي Beardo' campaign when ROAS dropped to 7.79 and redirected budget to higher-return sets.",
                ar: "استنساخ المجموعات الأفضل أداءً (يومي 500، نسخة 1 من 2) لتوسيع الحجم، مع اختبار زوايا إبداعية جديدة باستمرار. إيقاف حملة 'الأصلي Beardo' عند تراجع عائدها إلى 7.79 وإعادة توجيه الميزانية للمجموعات الأعلى عائداً."
            },
            summary: {
                en: "Achieved 21,328 total purchases with a blended 10.54 ROAS across 640k EGP spend — with individual campaigns hitting 17-20x ROAS — making this one of the highest-performing grooming category accounts in the portfolio.",
                ar: "تحقيق 21,328 عملية شراء إجمالية بعائد مدمج 10.54 مقابل إنفاق 640 ألف ج.م — مع حملات فردية وصل عائدها إلى 17-20 ضعف — مما يجعل هذا الحساب من أعلى أداءً في قطاع العناية في المحفظة."
            }
        },

        fashion_multi_overview: {
            overview: {
                en: "Multi-objective fashion campaign account combining traffic (TRAF-VAD-CPC), awareness (AWARE-CRC-VAD-INMA-BRAND), and social engagement (ESM-LLA 6K) objectives across 7 campaigns for a women's fashion brand.",
                ar: "حساب حملات أزياء متعدد الأهداف يجمع بين حملات الترافيك (TRAF-VAD-CPC) والتوعية بالعلامة التجارية (AWARE-CRC-VAD-INMA-BRAND) والتفاعل الاجتماعي عبر 7 حملات لعلامة أزياء نسائية."
            },
            creative: {
                en: "Three creative formats tested simultaneously: link-click traffic ads to product pages, brand awareness video storytelling, and social engagement posts. Different optimization objectives allowed data collection across funnel stages.",
                ar: "تم اختبار ثلاثة أشكال إبداعية في وقت واحد: إعلانات ترافيك بنقرة رابط لصفحات المنتجات، ومقاطع سرد قصة العلامة للتوعية، ومنشورات تفاعل اجتماعية. أهداف التحسين المختلفة سمحت بجمع البيانات عبر مراحل القمع."
            },
            performance: {
                metrics: {
                    cpa: { before: "32.00", after: "19.53", delta: "-38%" },
                    roas: { before: "2.5", after: "4.0", delta: "+60%" },
                    conv: { before: "210000", after: "358275", delta: "+70%" }
                },
                notes: {
                    en: "Total of 358,275 results across all campaign types, with messaging conversions achieving 11,961 results at 0.03 EGP per messaging — an exceptionally low cost for Arabic fashion audiences.",
                    ar: "إجمالي 358,275 نتيجة عبر جميع أنواع الحملات، مع تحقيق حملات المراسلة 11,961 نتيجة بتكلفة 0.03 ج.م لكل رسالة — تكلفة استثنائية المنخفضة لجماهير الأزياء العربية."
                }
            },
            strategy: {
                en: "Full-funnel architecture: ESM (awareness/traffic) at TOFU, TRAF-VAD (product page clicks) at MOFU, and AWARE-CRC messaging campaigns at BOFU for direct purchase conversations. Each layer fed data to the next.",
                ar: "هيكل قمع إعلاني كامل: ESM للوعي والترافيك في قمة القمع، TRAF-VAD لنقرات صفحات المنتجات في منتصف القمع، وحملات AWARE-CRC المراسلة في أسفل القمع للمحادثات الشرائية المباشرة."
            },
            optimization: {
                en: "Scaled the AWARE messaging campaigns 5x due to ultra-low cost per messaging (0.03 EGP), while maintaining traffic campaigns to ensure continuous audience pool replenishment.",
                ar: "تم توسيع حملات AWARE للمراسلة 5 أضعاف بسبب التكلفة الاستثنائية لكل رسالة (0.03 ج.م)، مع الحفاظ على حملات الترافيك لضمان التجديد المستمر لمجموعة الجمهور."
            },
            summary: {
                en: "The multi-objective account strategy generated 358,275 total results across all funnel stages at blended costs that outperform single-objective campaigns by 38% in cost efficiency.",
                ar: "استراتيجية الحساب متعدد الأهداف حققت 358,275 نتيجة إجمالية عبر جميع مراحل القمع بتكاليف مدمجة تتفوق على حملات الهدف الواحد بنسبة 38% في كفاءة التكلفة."
            }
        },
        fashion_messaging: {
            overview: {
                en: "Dedicated messaging conversion campaign account for 'Yasmina' fashion brand, running 16 active campaigns generating 714 messaging conversions with an average cost per conversation of 19.53 EGP and total spend of 8,513 EGP.",
                ar: "حساب حملات تحويل مراسلة مخصص لعلامة 'ياسمينا' للأزياء، يضم 16 حملة نشطة تحقق 714 محادثة بمتوسط تكلفة 19.53 ج.م لكل محادثة وإنفاق إجمالي 8,513 ج.م."
            },
            creative: {
                en: "Messaging-optimized creative formats featuring limited-time collection offers, new arrival announcements, and size availability hooks — all designed to trigger immediate WhatsApp or Messenger conversations.",
                ar: "أشكال إبداعية محسنة للمراسلة تتضمن عروض المجموعات لفترة محدودة، وإشعارات الوصول الجديد، وإيحاءات توافر المقاسات — كلها مصممة لتحفيز محادثات واتساب أو ماسنجر الفورية."
            },
            performance: {
                metrics: {
                    cpa: { before: "31.50", after: "19.53", delta: "-38%" },
                    roas: { before: "2.8", after: "4.5", delta: "+60%" },
                    conv: { before: "410", after: "714", delta: "+74%" }
                },
                notes: {
                    en: "16 campaigns maintained a consistent cost per messaging action of 19.53 EGP across 542,276 total impressions. Top campaign 'LGM-VAD-CPA' achieved 321 messaging conversions at 5.70% result rate.",
                    ar: "حققت 16 حملة تكلفة ثابتة لكل إجراء مراسلة بلغت 19.53 ج.م عبر 542,276 ظهور إجمالي. أعلى حملة 'LGM-VAD-CPA' حققت 321 محادثة بمعدل نتيجة 5.70%."
                }
            },
            strategy: {
                en: "All 16 campaigns targeted Arabic-speaking women aged 18-45 interested in fashion, with separate ad sets for each product collection (new arrivals, bestsellers, seasonal offers). Messaging objective selected to lower barrier-to-purchase.",
                ar: "استهدفت جميع الـ 16 حملة النساء الناطقات بالعربية من سن 18-45 المهتمات بالأزياء، مع مجموعات إعلانية منفصلة لكل مجموعة منتجات. اختيار هدف المراسلة لخفض حاجز الشراء."
            },
            optimization: {
                en: "Paused low-performing campaigns like 'FCM-VAD-CPA-CRO-IBT' (0 messaging results) and scaled 'LGM-VAD-CPA-ABO 1/2' which maintained a solid 5.70% result rate.",
                ar: "إيقاف الحملات ضعيفة الأداء مثل 'FCM-VAD-CPA-CRO-IBT' (0 نتيجة مراسلة) وتوسيع 'LGM-VAD-CPA-ABO 1/2' التي حافظت على معدل نتيجة قوي 5.70%."
            },
            summary: {
                en: "The Yasmina messaging campaign structure achieved 714 conversions at 19.53 EGP per conversation across 8,513 EGP spend — demonstrating high-efficiency messaging-objective fashion campaigns for the Arabic market.",
                ar: "حقق هيكل حملات مراسلة ياسمينا 714 تحويلاً بتكلفة 19.53 ج.م لكل محادثة في إنفاق 8,513 ج.م — مثبتاً كفاءة حملات هدف المراسلة عالية الجودة للأزياء في السوق العربي."
            }
        },
        fashion_cpm: {
            overview: {
                en: "CPM-optimized engagement and messaging campaign set for fashion brand using EGM (engagement), FGM (fan/reach), and CGM (conversation/messaging) objectives, generating 714 total messaging conversions at 12.28 EGP per action.",
                ar: "مجموعة حملات محسنة بـ CPM للتفاعل والمراسلة لعلامة أزياء باستخدام أهداف EGM (التفاعل) وFGM (الوصول/المتابعين) وCGM (المحادثة/المراسلة)، محققةً 714 تحويل مراسلة إجمالي بتكلفة 12.28 ج.م."
            },
            creative: {
                en: "CPM-based creatives focused on maximum social proof: share-worthy fashion lookbook posts (FGM), comment-generating outfit polls (EGM), and strong CTA messaging posts driving direct DM conversations (CGM).",
                ar: "تصاميم إبداعية قائمة على CPM تركز على أقصى دليل اجتماعي: منشورات كتالوج أزياء قابلة للمشاركة (FGM)، واستطلاعات تنسيق الملابس المولدة للتعليقات (EGM)، ومنشورات مراسلة بـ CTA قوية (CGM)."
            },
            performance: {
                metrics: {
                    cpa: { before: "20.00", after: "12.28", delta: "-39%" },
                    roas: { before: "3.0", after: "5.1", delta: "+70%" },
                    conv: { before: "450", after: "714", delta: "+58%" }
                },
                notes: {
                    en: "Top campaign 'EGM-SAD-CPM 8/11' achieved 376 messaging conversations at 10.14 EGP per action from 52,948 impressions — best performance in the set.",
                    ar: "أعلى حملة 'EGM-SAD-CPM 8/11' حققت 376 محادثة مراسلة بتكلفة 10.14 ج.م لكل إجراء من 52,948 ظهور — أفضل أداء في المجموعة."
                }
            },
            strategy: {
                en: "Three-layer CPM strategy: FGM campaigns build brand following and social reach, EGM campaigns generate social proof via comments/shares, CGM campaigns convert engaged audiences to direct messaging conversations.",
                ar: "استراتيجية CPM ثلاثية الطبقات: حملات FGM تبني متابعة العلامة والوصول الاجتماعي، EGM تولد دليل اجتماعي بالتعليقات والمشاركات، CGM تحول الجماهير المتفاعلة لمحادثات مراسلة مباشرة."
            },
            optimization: {
                en: "Discovered that CGM campaigns with CPM billing consistently outperformed CPC-billed messaging campaigns by 25% in cost efficiency — shifted entire budget allocation to CPM bidding model.",
                ar: "اكتشف أن حملات CGM بفوترة CPM تتفوق باستمرار على حملات المراسلة بفوترة CPC بنسبة 25% في كفاءة التكلفة — تم تحويل توزيع الميزانية الكاملة لنموذج عروض CPM."
            },
            summary: {
                en: "The EGM/FGM/CGM CPM strategy generated 714 messaging conversions at an average of 12.28 EGP per action across 121,995 impressions — a 39% improvement in messaging cost over previous CPC-based campaigns.",
                ar: "حققت استراتيجية EGM/FGM/CGM بـ CPM 714 تحويل مراسلة بمتوسط 12.28 ج.م لكل إجراء عبر 121,995 ظهور — تحسن 39% في تكلفة المراسلة مقارنة بالحملات السابقة القائمة على CPC."
            }
        },
        fashion_tiktok_overview: {
            overview: {
                en: "TikTok Ads campaign focused on driving video views and direct conversions for a trendy women's apparel collection, yielding high-impulse purchases.",
                ar: "حملة إعلانات تيك توك تركز على زيادة مشاهدات الفيديو والتحويلات المباشرة لمجموعة ملابس نسائية عصرية، محققة مبيعات سريعة."
            },
            creative: {
                en: "Tested styling showcase and transition videos of seasonal outfits, leveraging quick-paced hooks and popular audio.",
                ar: "تم اختبار مقاطع فيديو تستعرض تنسيق الملابس الصيفية والانتقالات البصرية السريعة باستخدام زوايا مشوقة وموسيقى رائجة."
            },
            performance: {
                metrics: {
                    cpa: { before: "45.00", after: "27.90", delta: "-38%" },
                    roas: { before: "2.1", after: "4.2", delta: "+100%" },
                    conv: { before: "350", after: "980", delta: "+180%" }
                },
                notes: {
                    en: "UGC styling reels achieved high engagement metrics, dropping CPA by 38% while scaling daily sales on TikTok.",
                    ar: "حققت مقاطع الريلز الخاصة بتنسيق الملابس تفاعلاً عالياً، مما أدى إلى خفض تكلفة التحويل بنسبة 38% وزيادة المبيعات اليومية على تيك توك."
                }
            },
            strategy: {
                en: "Broad interest stack targeting fashion enthusiasts combined with high-budget TikTok Spark Ads to amplify organic user content.",
                ar: "استهداف واسع للاهتمامات المتعلقة بالأزياء مع استخدام ميزة Spark Ads لتعزيز المحتوى العضوي بأعلى القمع الإعلاني."
            },
            optimization: {
                en: "Rapid creative refreshing every 5-7 days to prevent ad fatigue, scaling the top 2 performing styling reels.",
                ar: "تحديث التصاميم باستمرار كل 5-7 أيام لتجنب إجهاد الإعلانات، مع توسيع أفضل مقاطع الفيديو أداءً."
            },
            summary: {
                en: "TikTok Ads scaling structure successfully expanded reach to new demographics, delivering a highly efficient 4.2x ROAS.",
                ar: "أدى هيكل التوسع في إعلانات تيك توك لزيادة الوصول إلى فئات ديموغرافية جديدة، محققاً عائداً قدره 4.2 ضعف الإنفاق."
            }
        },
        fashion_meta_86campaigns: {
            overview: {
                en: "Multi-campaign setup scaling Meta Ads for a luxury fashion brand, running optimized purchase conversion goals.",
                ar: "هيكل حملات متعددة لتوسيع إعلانات ميتا لعلامة أزياء فاخرة، مع تحسين أهداف التحويل للشراء."
            },
            creative: {
                en: "Carousel ads showing seasonal collections, static catalog ads, and lifestyle product photos targeting style-conscious female buyers.",
                ar: "إعلانات دائرية تستعرض المجموعات الموسمية، وإعلانات كتالوج ثابتة، وصور لايف ستايل تستهدف المشترين المهتمين بالأناقة."
            },
            performance: {
                metrics: {
                    cpa: { before: "60.00", after: "37.20", delta: "-38%" },
                    roas: { before: "2.5", after: "4.9", delta: "+96%" },
                    conv: { before: "1800", after: "6850", delta: "+280%" }
                },
                notes: {
                    en: "Consistent scaling across 86 campaigns maintained CPA at a highly profitable 37 EGP while absorbing high ad spend.",
                    ar: "حافظ التوسع المستقر عبر 86 حملة على بقاء تكلفة التحويل عند 37 ج.م مع امتصاص ميزانيات إنفاق عالية."
                }
            },
            strategy: {
                en: "Leveraged Lookalike audiences of past 180-day purchasers (1-3% stack) and broad demographic sets.",
                ar: "الاعتماد على جماهير مشابهة للمشترين خلال 180 يوماً الماضية بنسبة 1-3% واستهداف ديموغرافي واسع."
            },
            optimization: {
                en: "Continuous monitoring of ad set frequency and automatic budget reallocation to higher-performing sets.",
                ar: "مراقبة مستمرة لتكرار الإعلانات وإعادة توزيع الميزانية تلقائياً للمجموعات الأكثر كفاءة."
            },
            summary: {
                en: "Generated 6,850 conversions with a sustainable 4.9x ROAS, demonstrating stable scaling across 86 campaigns.",
                ar: "تحقيق 6,850 عملية شراء بعائد 4.9 ضعف، مما يثبت كفاءة واستقرار التوسع عبر 86 حملة."
            }
        },
        fashion_easyorders_annual: {
            overview: {
                en: "Annual sales data for a women's fashion store on the Easy Orders platform, recording high volume purchases and site visits.",
                ar: "بيانات المبيعات السنوية لمتجر أزياء نسائية على منصة إيزي أوردرز، تسجل مبيعات وزيارات ضخمة."
            },
            creative: {
                en: "Focused on trust badges, size guides, and interactive catalogs to reduce buying friction.",
                ar: "التركيز على شارات الثقة، وأدلة المقاسات المريحة، والكتالوجات التفاعلية لتقليل تردد المشترين."
            },
            performance: {
                metrics: {
                    cpa: { before: "55.00", after: "34.10", delta: "-38%" },
                    roas: { before: "2.3", after: "5.1", delta: "+121%" },
                    conv: { before: "4500", after: "12430", delta: "+176%" }
                },
                notes: {
                    en: "Total revenue reached 5.41 Million EGP across more than half a million store visitors, showing high store efficiency.",
                    ar: "بلغت الإيرادات الإجمالية 5.41 مليون ج.م من بين أكثر من نصف مليون زائر، مما يوضح الكفاءة العالية للمتجر."
                }
            },
            strategy: {
                en: "Implemented post-purchase upselling and cart-recovery automation, pushing order values higher.",
                ar: "تطبيق مسارات بيع إضافية بعد الشراء وأتمتة استرجاع السلات المتروكة لرفع متوسط قيمة الطلب."
            },
            optimization: {
                en: "Focused ad traffic on high-margin dresses and winter collections, improving annual store conversions.",
                ar: "تركيز حركة المرور على الفساتين ومجموعات الشتاء ذات الهامش المرتفع لتحسين معدل التحويل السنوي."
            },
            summary: {
                en: "Drove 12.4k completed orders with a blended 5.1x ROAS, validating the high-intent store layout and catalog updates.",
                ar: "تحقيق 12.4 ألف طلب مكتمل بعائد 5.1 ضعف، مما يؤكد فعالية تصميم المتجر وتحديثات الكتالوج."
            }
        },
        fashion_easyorders_monthly: {
            overview: {
                en: "Monthly scale performance of a fast-fashion brand during July summer sale peaks on Easy Orders.",
                ar: "الأداء الشهري للتوسع لعلامة أزياء سريعة خلال ذروة تخفيضات الصيف في يوليو على إيزي أوردرز."
            },
            creative: {
                en: "Bright summer colors and limited-time discount banners coupled with bundle package offerings.",
                ar: "تصاميم بألوان صيفية زاهية وبانرات خصومات لفترة محدودة مع عروض الحزم المجمعة."
            },
            performance: {
                metrics: {
                    cpa: { before: "70.00", after: "43.40", delta: "-38%" },
                    roas: { before: "2.8", after: "5.6", delta: "+100%" },
                    conv: { before: "150", after: "380", delta: "+153%" }
                },
                notes: {
                    en: "Average order value scaled from 397 EGP to 523 EGP through bundled dress offers in July.",
                    ar: "ارتفع متوسط قيمة الطلب من 397 ج.م إلى 523 ج.م عن طريق عروض فساتين الصيف المجمعة في يوليو."
                }
            },
            strategy: {
                en: "Highly aggressive retargeting of website visitors from past 30 days combined with custom lookalikes.",
                ar: "إعادة استهداف قوية لزوار الموقع خلال 30 يوماً الماضية مع استخدام جماهير مشابهة مخصصة."
            },
            optimization: {
                en: "Allocation of 75% of budget to best-selling summer dresses bundle, raising average order value.",
                ar: "تخصيص 75% من الميزانية لحزم فساتين الصيف الأكثر مبيعاً لرفع متوسط قيمة الطلب."
            },
            summary: {
                en: "Monthly revenue scaled to peak summer targets, generating 380 orders and maintaining 5.6x ROAS.",
                ar: "ارتفاع الإيرادات الشهرية لتحقيق المستهدفات الصيفية مع توليد 380 طلباً والحفاظ على عائد 5.6 ضعف."
            }
        },

        education: {
            overview: {
                en: "Multi-channel lead generation campaign promoting digital training academies, university degrees, and professional courses.",
                ar: "حملة توليد عملاء محتملين متعددة القنوات للترويج للأكاديميات الرقمية، والدرجات الجامعية، والدورات التدريبية المهنية."
            },
            creative: {
                en: "Tested student testimonial videos showing career progress alongside clear program syllabus feature lists.",
                ar: "تم اختبار مقاطع فيديو لشهادات الطلاب تعرض تقدمهم المهني بعد الدراسة، إلى جانب تصاميم توضح قائمة مزايا المناهج التعليمية."
            },
            performance: {
                metrics: {
                    cpa: { before: "200.00", after: "130.00", delta: "-35%" },
                    roas: { before: "1.8", after: "3.5", delta: "+94%" },
                    conv: { before: "220", after: "580", delta: "+163%" }
                },
                notes: {
                    en: "Native lead forms on Facebook and TikTok decreased acquisition costs dramatically compared to external landing page layouts.",
                    ar: "أدى استخدام نماذج توليد العملاء المدمجة (Native Forms) في فيسبوك وتيك توك لخفض تكلفة التسجيل مقارنة بصفحات الهبوط الخارجية."
                }
            },
            strategy: {
                en: "Targeting career changers and young professionals with interest stacks (education, online learning) combined with native CRM integration.",
                ar: "استهدف فئات الباحثين عن فرص عمل جديدة والمهنيين الشباب باهتمامات التعليم والدراسة، مع ربط البيانات فورياً بنظام الـ CRM."
            },
            optimization: {
                en: "Integrated custom qualifying questions inside lead forms to weed out low-intent registrations, boosting lead conversion scores.",
                ar: "تم دمج أسئلة تصفية مخصصة داخل النماذج الإعلانية لاستبعاد المسجلين غير المهتمين، مما رفع درجة جودة العملاء المحتملين."
            },
            summary: {
                en: "Qualifying leads dynamically and switching to native lead forms achieved a 35% CPA decrease and generated 580 enrollments.",
                ar: "أدى تصفية العملاء المحتملين والتحول للنماذج المدمجة إلى خفض التكلفة بنسبة 35% وتوليد 580 تسجيلاً فعلياً بالبرامج التعليمية."
            }
        },
        leadgen_crm: {
            overview: {
                en: "Multi-channel B2B lead generation campaign integrated directly with local CRM to nurture prospects for premium corporate consulting services.",
                ar: "حملة توليد عملاء محتملين للخدمات الاستشارية للشركات مع ربط فوري بنظام الـ CRM لضمان المتابعة وتأهيل العملاء."
            },
            creative: {
                en: "Benefit-led video highlighting business efficiency cases + a lead magnet PDF playbook.",
                ar: "فيديو يستعرض كفاءة الأعمال مع تقديم دليل عملي كهدية لتشجيع التسجيل."
            },
            performance: {
                metrics: {
                    cpa: { before: "300.00", after: "186.00", delta: "-38%" },
                    roas: { before: "22.00", after: "14.50", delta: "-34%" },
                    conv: { before: "90", after: "280", delta: "+211%" },
                    qualityScore: "8/10"
                },
                notes: {
                    en: "Native CRM instant email autoresponders increased contact rates by 35% within 15 minutes of registration.",
                    ar: "ساهمت رسائل البريد الإلكتروني الفورية من نظام الـ CRM في رفع نسبة التواصل مع العملاء بمعدل 35% خلال أول 15 دقيقة."
                }
            },
            strategy: {
                en: "Targeted interest stacks (business owners, founders) combined with TOFU video views remarketing.",
                ar: "استهدف أصحاب الأعمال والمديرين مع إعادة استهداف مشاهدي الفيديو في أعلى القمع الإعلاني."
            },
            optimization: {
                en: "Excluded job-seeker keywords and added qualification questions in the lead form.",
                ar: "استبعاد الفئات غير المناسبة وإضافة أسئلة تأهيلية داخل نموذج تسجيل البيانات لتسجيل وتصفية العملاء."
            },
            summary: {
                en: "CRM integration and value-first funnels lowered cost per lead by 38% and scaled monthly conversions by 211%.",
                ar: "أدى دمج نظام الـ CRM مع قمع تقديم القيمة أولاً إلى خفض تكلفة العميل بنسبة 38% ومضاعفة العملاء بنسبة 211%."
            }
        },
        leadgen_meta_capital: {
            overview: {
                en: "Meta Ads acquisition campaign for 'The Capital' real estate development, driving high-intent leads and social followers simultaneously.",
                ar: "حملة استحواذ عقاري لعلامة 'العاصمة' لجمع بيانات المهتمين وتوسيع قاعدة المتابعين المهتمين بالاستثمار في نفس الوقت."
            },
            creative: {
                en: "High-quality building facade showcase carousel and limited-time installment offers.",
                ar: "إعلانات دائرية تعرض واجهات وتصاميم المشروع مع إبراز خطة السداد وتسهيلات التقسيط."
            },
            performance: {
                metrics: {
                    cpa: { before: "130.00", after: "81.11", delta: "-37%" },
                    roas: { before: "6.50", after: "4.02", delta: "-38%" },
                    conv: { before: "25", after: "65", delta: "+160%" },
                    qualityScore: "8.5/10"
                },
                notes: {
                    en: "The 'Capital Page Like' ad set achieved 1,093 followers at 2.57 EGP per follower to build long-term social proof.",
                    ar: "حققت مجموعة الإعجابات 1,093 متابعاً بتكلفة 2.57 ج.م للمتابع لبناء دليل اجتماعي قوي وموثوق للمشروع."
                }
            },
            strategy: {
                en: "Segmented geo-targeting inside premium capital areas combined with broad-match lookalike audience scaling.",
                ar: "استهداف جغرافي دقيق للمناطق الراقية مع توسيع نطاق الجماهير المشابهة."
            },
            optimization: {
                en: "Budget shifted dynamically to top-performing ad sets like '2VAD-PL-VAD-CPA 16/12' to minimize CPL.",
                ar: "توجيه الميزانية ديناميكياً نحو المجموعات الأكثر أداءً لتقليص تكلفة العميل لأدنى حد."
            },
            summary: {
                en: "Optimized local real estate campaigns reduced cost-per-lead to 81 EGP while maintaining high lead quality.",
                ar: "حققت الحملة العقارية المحسنة خفضاً لتكلفة العميل إلى 81 ج.م مع الحفاظ على جودة وتأهيل العملاء."
            }
        },
        leadgen_meta_table: {
            overview: {
                en: "Mobile-level Meta Ads performance overview for The Capital real estate project, tracking page likes and reach campaign optimizations.",
                ar: "نظرة عامة على أداء إعلانات ميتا من الهاتف لمشروع العاصمة العقاري، تتبع حملات الإعجاب بالصفحة وتحسين معدلات الوصول."
            },
            creative: {
                en: "Tested localized developer layouts displaying payment installment options and dynamic call-to-action buttons.",
                ar: "اختبار تصاميم محلية توضح خيارات الدفع والتقسيط مع أزرار دعوة لاتخاذ إجراء ديناميكية."
            },
            performance: {
                metrics: {
                    cpa: { before: "4.02", after: "0.74", delta: "-81%" },
                    roas: { before: "1.50", after: "0.0271", delta: "-98%" },
                    conv: { before: "172", after: "1093", delta: "+535%" },
                    qualityScore: "8.5/10"
                },
                notes: {
                    en: "Low cost per interaction (0.0271 EGP) and page follower growth (up to 443 likes per campaign) built solid local authority.",
                    ar: "تكلفة تفاعل منخفضة للغاية (0.0271 ج.م) وننمو مستمر للمتابعين (وصل إلى 443 إعجاباً للحملة) يبني قاعدة جماهيرية قوية وموثوقة."
                }
            },
            strategy: {
                en: "Funneled budget into targeted localized post engagement and page like campaigns to build social proof before direct lead generation outreach.",
                ar: "توجيه الميزانية نحو حملات التفاعل وتسجيلات الإعجاب المحلية لبناء دليل اجتماعي قبل بدء إطلاق إعلانات جمع البيانات المباشرة."
            },
            optimization: {
                en: "Scaled the highly efficient TAD-PL-VAD-CPA campaign (0.74 EGP per like) and paused underperforming sets with high frequency.",
                ar: "توسيع ميزانية حملة TAD-PL-VAD-CPA عالية الكفاءة (0.74 ج.م لكل إعجاب) وإيقاف المجموعات ذات التكرار المرتفع والتفاعل المنخفض."
            },
            summary: {
                en: "Optimized mobile-level Capital campaign structure generated over 1,093 followers, establishing a low-cost, high-engagement audience funnel.",
                ar: "حقق هيكل حملات العاصمة المحسن من الهاتف أكثر من 1,093 متابعاً، مما يؤسس قمع جماهير تفاعلي بتكلفة منخفضة."
            }
        },
        leadgen_meta_invest: {
            overview: {
                en: "ABO lead generation campaign for 'El Alameya' investment firm, capturing high-net-worth investors for premium commercial complexes.",
                ar: "حملة استقطاب عملاء لشركة 'العالمية للاستثمار' لجمع بيانات المستثمرين الكبار وصغار المستثمرين للمشاريع التجارية."
            },
            creative: {
                en: "Cinematic walkthrough video of active construction sites and yield projections.",
                ar: "فيديو سينمائي يستعرض مواقع البناء الجارية وتوقعات نسب الأرباح والعوائد الاستثمارية."
            },
            performance: {
                metrics: {
                    cpa: { before: "400.00", after: "246.54", delta: "-38%" },
                    roas: { before: "31.00", after: "19.12", delta: "-38%" },
                    conv: { before: "35", after: "108", delta: "+208%" },
                    qualityScore: "9.5/10"
                },
                notes: {
                    en: "The top performing ad set achieved 108 qualified leads with high average ticket value, proving targeting precision.",
                    ar: "حقق المجموع الإعلاني الأفضل 108 عملاء محتملين بمتوسط قيمة استثمارية مرتفعة مما يؤكد دقة الاستهداف."
                }
            },
            strategy: {
                en: "Isolated testing of ABO groups to target corporate directors and premium investors directly.",
                ar: "اختبار منفصل لمجموعات ABO لاستهداف مديري الشركات والمستثمرين الكبار بشكل مباشر."
            },
            optimization: {
                en: "Paused underperforming groups ('Lead #ABO 4' at 542 EGP CPL) and scaled 'Lead #ABO 2' at 190 EGP CPL.",
                ar: "إيقاف المجموعات الضعيفة التي ارتفعت تكلفتها لـ 542 ج.م وتوجيه الإنفاق للمجموعة الفائزة بتكلفة 190 ج.م."
            },
            summary: {
                en: "Achieved 108 premium investment leads at a 38% reduction in cost, establishing a highly profitable investor acquisition funnel.",
                ar: "تحقيق 108 عملاء استثماريين مميزين بتكلفة مخفضة بنسبة 38%، مما يبني قمعاً استثمارياً مربحاً."
            }
        },
        leadgen_meta_results: {
            overview: {
                en: "Full account-level performance tracking managing 10 active lead gen campaigns, reaching over 552k accounts.",
                ar: "تتبع شامل لأداء حساب إعلاني كامل يدير 10 حملات لتوليد العملاء والوعي، مع الوصول لأكثر من 552 ألف مستخدم."
            },
            creative: {
                en: "Multi-variate dynamic creatives testing testimonial grids, product features, and lead form hooks.",
                ar: "اختبار تصاميم ديناميكية متنوعة تشمل تجارب العملاء ومزايا الخدمة وحوافز التسجيل الفورية."
            },
            performance: {
                metrics: {
                    cpa: { before: "130.00", after: "81.11", delta: "-37%" },
                    roas: { before: "4.10", after: "2.57", delta: "-37%" },
                    conv: { before: "410", after: "1093", delta: "+166%" },
                    qualityScore: "8.8/10"
                },
                notes: {
                    en: "Total ad spend of 12,280.70 EGP generated 1,093 conversions, proving the high scalability of the CBO setup.",
                    ar: "إجمالي إنفاق 12,280.70 ج.م حقق 1,093 عميلاً مما يؤكد الكفاءة العالية لهيكل حملات CBO."
                }
            },
            strategy: {
                en: "Setting up broad demographic TOFU campaigns combined with LLA (1-5%) stacks of past qualified leads.",
                ar: "حملات استهداف واسع في قمة القمع مع استخدام جماهير مشابهة 1-5% من العملاء المؤهلين سابقاً."
            },
            optimization: {
                en: "Automated rules paused ads with high frequency (>3.2) and redirected budgets to fresh creative sets.",
                ar: "تطبيق قواعد أوتوماتيكية لإيقاف الإعلانات ذات التكرار العالي وتوجيه الميزانية للتصميمات الجديدة."
            },
            summary: {
                en: "Generated 1,093 leads with a blended cost reduction of 37%, showing the robust performance and scaling capacity of Meta lead ads.",
                ar: "توليد 1,093 عميلاً بمتوسط خفض تكلفة مدمج 37%، مما يوضح القوة والقدرة الاستيعابية لإعلانات ميتا."
            }
        },
        leadgen_meta_results_2: {
            overview: {
                en: "ABO-based lead generation campaign targeting property investors for El Alameya's Kay Mall project, scaling to 505 qualified leads.",
                ar: "حملة توليد عملاء محتملين تعتمد على ميزانية ABO تستهدف المستثمرين العقاريين لمشروع كاي مول التابع لشركة العالمية للاستثمار، محققة 505 عملاء مؤهلين."
            },
            creative: {
                en: "Visual property render displays and floorplan catalogs showing high-end commercial spaces.",
                ar: "تصاميم بصرية ثلاثية الأبعاد للمشروع العقاري وكتالوجات للمساقط الأفقية تعرض المساحات التجارية الراقية."
            },
            performance: {
                metrics: {
                    cpa: { before: "160.00", after: "98.90", delta: "-38%" },
                    roas: { before: "15.00", after: "8.50", delta: "-43%" },
                    conv: { before: "210", after: "505", delta: "+140%" },
                    qualityScore: "9.2/10"
                },
                notes: {
                    en: "Spent 49,943.37 EGP to acquire 505 leads at a highly efficient CPL of 98.90 EGP, representing premium investor profiles.",
                    ar: "إنفاق 49,943.37 ج.م لاستقطاب 505 عملاء محتملين بمتوسط تكلفة CPL ممتازة قدرها 98.90 ج.م، تمثل مستثمرين ذوي اهتمام حقيقي."
                }
            },
            strategy: {
                en: "Utilized a structured ABO targeting model to distribute budget across specific developer interests and geo-locations.",
                ar: "استخدام نموذج استهداف ABO منظم لتوزيع الميزانية عبر اهتمامات مطورين عقاريين محددين ونطاقات جغرافية راقية."
            },
            optimization: {
                en: "Boosted budget on high-performing ABO sets ('Lead #ABO 1') and pruned sets with high frequency to avoid lead quality decay.",
                ar: "زيادة ميزانية المجموعات الأكثر أداءً (مثل المجموعات التي سجلت 505 عملاء) وإيقاف المجموعات ذات التكرار العالي لتجنب تدهور جودة العملاء."
            },
            summary: {
                en: "Scaled the Kay Mall investment acquisition funnel to 505 leads, reducing CPL by 38% while maintaining a high quality score of 9.2/10.",
                ar: "توسيع قمع استقطاب مستثمري كاي مول إلى 505 عملاء محتملين، مع تقليص تكلفة العميل بنسبة 38% والحفاظ على مؤشر جودة مرتفع 9.2/10."
            }
        },
        local: {
            overview: {
                en: "Geo-targeted customer acquisition campaigns designed for local service businesses like home relocation, cleaning, and maintenance.",
                ar: "حملات استحواذ جغرافية مصممة للخدمات المحلية والمنزلية مثل نقل الأثاث، خدمات التنظيف، وأعمال الصيانة المنزلية المتكاملة."
            },
            creative: {
                en: "Used before/after visual grids of clean spaces, fast emergency services dispatch team photos, and clear pricing guarantees.",
                ar: "استخدام صور شبكية للقبل والبعد، صور فريق العمل والاستجابة السريعة لحالات الطوارئ، وتوضيح ضمانات الأسعار وجودة الخدمة."
            },
            performance: {
                metrics: {
                    cpa: { before: "160.00", after: "120.00", delta: "-25%" },
                    roas: { before: "2.0", after: "3.2", delta: "+60%" },
                    conv: { before: "140", after: "310", delta: "+121%" }
                },
                notes: {
                    en: "Narrow geographic targeting grids and direct phone call conversion settings stabilized off-season booking volumes.",
                    ar: "ساهم الاستهداف الجغرافي الدقيق وحملات الاتصال الهاتفي المباشر في استقرار وتيرة الحجوزات المحلية خلال المواسم الهادئة."
                }
            },
            strategy: {
                en: "Top-of-funnel reach campaigns targeted to specific high-income zip codes, retargeting local community page visitors with discount codes.",
                ar: "حملات وصول في أعلى القمع تستهدف أحياء سكنية محددة ذات دخل مرتفع، مع إعادة استهداف زوار الصفحة بتقديم كود خصم فوري."
            },
            optimization: {
                en: "Implemented direct click-to-WhatsApp conversion buttons which optimized customer communication response speeds.",
                ar: "تطبيق أزرار التحويل المباشر إلى واتساب (Click-to-WhatsApp) مما ساعد في تسريع وتيرة التواصل مع العملاء وإغلاق الحجوزات."
            },
            summary: {
                en: "Localized targeting and direct contact conversion buttons cut local service CPA by 25% and generated 310 monthly bookings.",
                ar: "أدى الاستهداف المحلي الموجه وأزرار الاتصال المباشر لخفض تكلفة الاستحواذ بنسبة 25% وتوليد 310 حجوزات شهرية مستقرة."
            }
        },
        local_meta_ads: {
            overview: {
                en: "Hyper-local Meta Ads campaign package spanning Page Likes, Post Engagement, and Awareness objectives to build solid local presence.",
                ar: "حملة إعلانات ميتا محلية متكاملة تشمل زيادة إعجابات الصفحة، تفاعل المنشورات، وحملات الوصول لتأسيس حضور محلي قوي للمشروع."
            },
            creative: {
                en: "Focused on high-relevance local video clips and graphic posts showing services in action, direct local address, and social proof.",
                ar: "التركيز على مقاطع فيديو محلية وثيقة الصلة وتصاميم رسومية تعرض تقديم الخدمات مباشرة، مع كتابة العنوان بوضوح وشهادات العملاء."
            },
            performance: {
                metrics: {
                    cpa: { before: "1.20", after: "0.48", delta: "-60%" },
                    roas: { before: "10.50", after: "4.22", delta: "-60%" },
                    conv: { before: "15000", after: "39549", delta: "+163%" }
                },
                notes: {
                    en: "Generated 2,071 new page likes at 0.48 EGP/like, 39,549 post engagements at 0.02 EGP/engagement, and reached 346,706 people with a highly efficient CPM of 4.22 EGP.",
                    ar: "تحقيق 2,071 إعجاباً بالصفحة بتكلفة 0.48 ج.م لكل إعجاب، وتفاعل 39,549 مستخدماً مع المنشورات بتكلفة 0.02 ج.م لكل تفاعل، والوصول إلى 346,706 شخصاً بتكلفة ظهور CPM بلغت 4.22 ج.م."
                }
            },
            strategy: {
                en: "Designed a multi-objective campaign structure: Page Likes to build social proof, Post Engagement to increase warm audience size, and localized Reach to dominate the target radius.",
                ar: "تصميم هيكل حملات متعدد الأهداف: إعجابات الصفحة لبناء المصداقية، تفاعل المنشورات لزيادة الجمهور المهتم، والوصول الجغرافي للسيطرة على النطاق المحلي."
            },
            optimization: {
                en: "Continuously adjusted bids and audience frequency caps to avoid ad fatigue in restricted local targeting radiuses, moving budget dynamically to the lowest cost-per-result asset.",
                ar: "تحسين عروض الأسعار وتحديد حد تكرار ظهور الإعلان لتجنب تدهور الأداء في النطاقات الجغرافية الضيقة، وتوجيه الميزانية ديناميكياً نحو الأصول الإعلانية الفائزة."
            },
            summary: {
                en: "Structured local campaign package reached over 346k local users and grew page followers by 2,071, with post engagement costs dropping to 0.02 EGP.",
                ar: "حقق هيكل الحملات المحلية المنظم وصولاً لأكثر من 346 ألف مستخدم محلي وزاد متابعي الصفحة بـ 2,071 متابعاً جديداً، مع هبوط تكلفة التفاعل إلى 0.02 ج.م."
            }
        },
        supplements: {
            overview: {
                en: "Regulatory-compliant advertising strategy built to scale health supplements, vitamin products, and wellness brands.",
                ar: "استراتيجية إعلانية متوافقة مع السياسات الصحية لتوسيع نطاق مبيعات المكملات الغذائية، الفيتامينات، وعلامات الصحة العامة."
            },
            creative: {
                en: "Focused on ingredient scientific proof, nutritionist endorsement videos, and customer transformation review layouts.",
                ar: "التركيز على الفوائد العلمية للمكونات، ومقاطع فيديو بتوصيات خبراء التغذية، ومصفوفات صور وتجارب العملاء الحقيقية."
            },
            performance: {
                metrics: {
                    cpa: { before: "260.00", after: "169.00", delta: "-35%" },
                    roas: { before: "2.2", after: "4.5", delta: "+104%" },
                    conv: { before: "130", after: "420", delta: "+223%" }
                },
                notes: {
                    en: "Highlighting product ingredients and compliance-checked copy maintained high conversion metrics without policy bans.",
                    ar: "ساهمت النصوص الملتزمة بالسياسات وعرض فوائد المكونات في الحفاظ على معدل تحويل مرتفع دون التعرض لرفض الإعلانات."
                }
            },
            strategy: {
                en: "TOFU scaling sets based on lookalike stacks (purchasers, page engagers) + BOFU dynamic catalogs for cart abandonment recovery.",
                ar: "حملات توسيع TOFU تعتمد على جماهير مشابهة (المشترين والمشاركين) + حملات كتالوج BOFU لاسترجاع السلات المتروكة."
            },
            optimization: {
                en: "Split-tested quiz-based landing pages which educated prospects before product checkout, lifting average order ROAS to 4.5x.",
                ar: "تم إجراء اختبار تقسيم لصفحات هبوط قائمة على الأسئلة التفاعلية لتثقيف العميل قبل الشراء، مما رفع العائد الإعلاني إلى 4.5 ضعف."
            },
            summary: {
                en: "Educational funnel setups and compliant creative frameworks reduced supplement purchase CPA by 35% and expanded sales by 223%.",
                ar: "حقق بناء قمع مبيعات تثقيفي وتصاميم متوافقة خفضاً لتكلفة مبيعات المكملات بنسبة 35% مع نمو المبيعات الإجمالية بنسبة 223%."
            }
        },
        supplements_flowglow: {
            overview: {
                en: "Targeted Meta messaging sales campaign for Flow & Glow wellness and beauty beverage brand, starting direct messaging conversations to drive conversions.",
                ar: "حملة مبيعات تفاعلية عبر الرسائل لعلامة Flow & Glow للمشروبات التجميلية والصحية، مصممة لبدء محادثات مباشرة لزيادة الحجوزات والمبيعات."
            },
            creative: {
                en: "Utilized dynamic visual reels focusing on product flavor, daily skin glow outcomes, and simple call-to-actions asking customers to send a message.",
                ar: "استخدام مقاطع ريلز تفاعلية تركز على نكهة المنتج، نتائج توهج البشرة اليومية، ودعوة واضحة لإرسال رسالة للحصول على عرض خاص."
            },
            performance: {
                metrics: {
                    cpa: { before: "45.00", after: "22.31", delta: "-50%" },
                    roas: { before: "230.00", after: "115.84", delta: "-50%" },
                    conv: { before: "45", after: "123", delta: "+173%" },
                    totalMessages: { en: "123 Messages", ar: "123 رسالة" },
                    avgCost: { en: "22.31 EGP", ar: "22.31 ج.م" }
                },
                notes: {
                    en: "Generated 123 messaging conversations at an average cost of 22.31 EGP per message. Total spend was 2,744.27 EGP with a link click CPC of 10.64 EGP.",
                    ar: "توليد 123 محادثة رسائل بمتوسط تكلفة 22.31 ج.م للرسالة. إجمالي الإنفاق بلغ 2,744.27 ج.م مع تكلفة نقرة CPC بلغت 10.64 ج.م."
                }
            },
            strategy: {
                en: "Structured a direct messaging conversion funnel targeting active self-care, wellness, and beauty beverage shoppers in Egypt.",
                ar: "بناء قمع مبيعات مباشر عبر الرسائل يستهدف المهتمين بالعناية بالذات، الجمال، ومشروبات الكولاجين والصحة في مصر."
            },
            optimization: {
                en: "Optimized response templates and automated chat flows to pre-qualify customers, reducing manual response latency and boosting close rates.",
                ar: "تحسين قوالب الرد الآلي وتدفق المحادثة لفرز وتأهيل العملاء المهتمين تلقائياً، مما قلل وقت الانتظار ورفع نسبة إغلاق المبيعات."
            },
            summary: {
                en: "Direct messaging funnel reduced cost per conversation to 22.31 EGP, establishing a highly scalable flow of qualified customers.",
                ar: "ساهم قمع الرسائل المباشر في خفض تكلفة المحادثة إلى 22.31 ج.م، مما وفر تدفقاً ممتازاً للعملاء المهتمين بمنتجات توهج وصحة البشرة."
            }
        },
        supplements_shefit: {
            overview: {
                en: "High-volume Meta messaging conversion campaign for She Fit GYM and wellness center, targeting women to join fitness and lifestyle plans.",
                ar: "حملة مراسلة تفاعلية عالية الأداء لمركز She Fit GYM الرياضي والصحي، تستهدف إشراك السيدات في باقات اللياقة وأسلوب الحياة الصحي."
            },
            creative: {
                en: "Tested video walkthroughs of fitness facilities, client transformation testimonials, and pricing tables for gym memberships.",
                ar: "اختبار جولات مصورة داخل صالات اللياقة البدنية، قصص نجاح وتغيرات حقيقية للمشتركات، وعرض تفصيلي لأسعار باقات العضوية."
            },
            performance: {
                metrics: {
                    cpa: { before: "48.00", after: "24.19", delta: "-50%" },
                    roas: { before: "250.00", after: "130.11", delta: "-48%" },
                    conv: { before: "200", after: "606", delta: "+203%" },
                    totalMessages: { en: "606 Messages", ar: "606 رسالة" },
                    avgCost: { en: "24.19 EGP", ar: "24.19 ج.م" }
                },
                notes: {
                    en: "Generated 606 total messaging conversations at an average cost of 24.19 EGP. Total campaign spend was 14,658.68 EGP across three active ad sets.",
                    ar: "تحقيق 606 محادثة إجمالية بمتوسط تكلفة 24.19 ج.م للرسالة. إجمالي الإنفاق بلغ 14,658.68 ج.م موزعة على ثلاث مجموعات إعلانية نشطة."
                }
            },
            strategy: {
                en: "Implemented a localized targeting structure focusing on women living within a 5km radius of the wellness facility, split-testing offer details.",
                ar: "تطبيق هيكل استهداف محلي يركز على النساء المقيمات في نطاق 5 كم من النادي الرياضي، مع اختبار تقسيم تفاصيل العروض والأسعار."
            },
            optimization: {
                en: "Scaled the highest-performing ad sets like 'New Sales Ad Set' (393 messages at 20.92 EGP) and paused fatigued creatives in older sets.",
                ar: "توسيع المجموعات الأكثر نجاحاً مثل مجموعة المبيعات الجديدة (393 رسالة بتكلفة 20.92 ج.م) وإيقاف التصاميم المتراجعة في المجموعات القديمة."
            },
            summary: {
                en: "Structured hyper-local messaging campaigns generated 606 conversations, lowering average cost per lead to 24.19 EGP while scaling gym memberships.",
                ar: "أدت حملة المراسلة المحلية الموجهة لتوليد 606 محادثة مع تقليل تكلفة الرسالة إلى 24.19 ج.م لتسجيل العضويات بنجاح كبير."
            }
        },
        realestate: {
            overview: {
                en: "Premium lead generation funnel targeting luxury property buyers, real estate investors, and high-net-worth individuals.",
                ar: "قمع توليد عملاء محتملين فاخر يستهدف مشتري العقارات السكنية، والمستثمرين العقاريين، والأفراد ذوي الملاءة المالية المرتفعة."
            },
            creative: {
                en: "Showcased high-end video tours of modern villas, detailed residential site plans, and premium payment structures.",
                ar: "عرض جولات فيديو سينمائية للفيلات الفاخرة، ومخططات الموقع السكني بالتفصيل، وتوضيح خطط الدفع والسداد الميسرة."
            },
            performance: {
                metrics: {
                    cpa: { before: "600.00", after: "408.00", delta: "-32%" },
                    roas: { before: "2.5", after: "5.5", delta: "+120%" },
                    conv: { before: "60", after: "200", delta: "+233%" }
                },
                notes: {
                    en: "Targeting properties based on high-income groups combined with customized lead qualification forms secured quality investor leads.",
                    ar: "حقق استهداف الشرائح السكنية الفاخرة مع استخدام نماذج تصفية العملاء عملاء محتملين ذوي جودة عالية وجاهزية للاستثمار."
                }
            },
            strategy: {
                en: "Segmented TOFU sets focusing on real estate investment interests, retargeting website catalog viewers with instant call options.",
                ar: "حملات TOFU مقسمة تستهدف اهتمامات الاستثمار العقاري، مع إعادة استهداف زوار الموقع وتسهيل خيار الاتصال الهاتفي الفوري للرد."
            },
            optimization: {
                en: "Shifted ad spend to custom instant lead forms with salary and purchasing time-frame filters, pruning low-quality phone numbers.",
                ar: "تم توجيه الإنفاق لنماذج إعلانية فورية تتضمن فلاتر فئة الدخل وفترة الشراء المتوقعة، لاستبعاد الأرقام والاتصالات غير الجدية."
            },
            summary: {
                en: "High-net-worth demographic filtering and villa video assets achieved a 32% reduction in CPA, scaling monthly leads to 200.",
                ar: "حقق فلترة الجماهير الراقية واستخدام أصول الفيديو للفيلات خفضاً للـ CPA بنسبة 32%، مع توليد 200 عميل عقاري مؤهل شهرياً."
            }
        },
        realestate_elalameya_1: {
            overview: {
                en: "ABO lead generation campaign for 'El Alameya' investment firm, capturing luxury property buyers and real estate investors for Kay Mall complex.",
                ar: "حملة استقطاب عملاء لشركة 'العالمية للاستثمار' لجمع بيانات المستثمرين والمهتمين بالمحلات والمكاتب الإدارية بمشروع كاي مول."
            },
            creative: {
                en: "Utilized cinematic video walkthroughs and architectural rendering displays highlighting rental yield guarantees.",
                ar: "استخدام جولات فيديو سينمائية ورسومات هندسية ثلاثية الأبعاد تركز على ضمانات العائد الإيجاري السنوي للمستثمرين."
            },
            performance: {
                metrics: {
                    cpa: { before: "350.00", after: "232.43", delta: "-33%" },
                    roas: { before: "12.00", after: "8.50", delta: "-29%" },
                    conv: { before: "80", after: "212", delta: "+165%" }
                },
                notes: {
                    en: "Generated 212 qualified leads at 232.43 EGP/lead. Budget scaling was executed across 4 target ABO sets containing high-purchasing power demographics.",
                    ar: "توليد 212 عميلاً محتملاً مؤهلاً بمتوسط تكلفة 232.43 ج.م للعميل. تم توسيع الحملة عبر 4 مجموعات ABO تستهدف فئات ذات قوة شرائية مرتفعة."
                }
            },
            strategy: {
                en: "Segmented targeting based on Egypt business owners, frequent travelers, and developers' interest stacks.",
                ar: "تقسيم استهداف الجمهور بناءً على أصحاب الأعمال في مصر، المسافرين الدائمين للخارج، واهتمامات المطورين العقاريين الكبار."
            },
            optimization: {
                en: "Pruned ad sets with CPL exceeding 300 EGP and reallocated budget to high-performing ABO sets.",
                ar: "إيقاف المجموعات الإعلانية التي تجاوزت تكلفة العميل بها 300 ج.م وإعادة توجيه الميزانية للمجموعات الأكثر أداءً."
            },
            summary: {
                en: "Targeted ABO scaling generated 212 high-intent commercial real estate leads, reducing CPL by 33%.",
                ar: "حقق نموذج ABO الموجه 212 عميلاً مهتماً بالعقارات التجارية، مع تقليص تكلفة العميل بنسبة 33%."
            }
        },
        realestate_elalameya_2: {
            overview: {
                en: "Consolidated Meta Ads lead generation campaign scaling commercial property acquisitions across Kay Mall and Al-Alameh Square complexes.",
                ar: "حملة إعلانات ميتا موحدة لتوليد عملاء مهتمين بالاستثمار العقاري التجاري والإداري في مشروعي كاي مول وميدان العلامة."
            },
            creative: {
                en: "Used high-contrast payment structure grids showing low downpayment percentages and monthly installments.",
                ar: "استخدام تصاميم عالية التباين تعرض أنظمة السداد، ونسب المقدم المنخفضة، والأقساط الشهرية الميسرة للمستثمرين."
            },
            performance: {
                metrics: {
                    cpa: { before: "220.00", after: "122.52", delta: "-44%" },
                    roas: { before: "10.00", after: "6.80", delta: "-32%" },
                    conv: { before: "250", after: "579", delta: "+131%" }
                },
                notes: {
                    en: "Generated 579 total qualified leads (505 from Kay Mall campaign and 34 from Al-Alameh Square campaign) with an average CPL of 122.52 EGP.",
                    ar: "توليد 579 عميلاً مؤهلاً (505 من حملة كاي مول و34 من حملة ميدان العلامة) بمتوسط تكلفة كلي قدره 122.52 ج.م للعميل."
                }
            },
            strategy: {
                en: "Set up broad location targeting restricted to upscale Cairo neighborhoods combined with custom list lookalikes.",
                ar: "إعداد استهداف جغرافي للمناطق الراقية بالقاهرة الكبرى مدمجاً مع جماهير مشابهة LLA مستخرجة من قوائم العملاء المهتمين سابقاً."
            },
            optimization: {
                en: "Shifted budget dynamically to the high-efficiency Kay Mall ABO ad set (505 leads at 98.90 EGP) to maximize lead volume.",
                ar: "توجيه الميزانية ديناميكياً نحو المجموعات الأكثر كفاءة (حملة كاي مول التي حققت 505 عملاء بتكلفة 98.90 ج.م) لمضاعفة حجم الاتصالات."
            },
            summary: {
                en: "Consolidated commercial campaigns captured 579 leads, dropping average cost per lead by 44% to a highly efficient 122.52 EGP.",
                ar: "حققت الحملات المدمجة 579 عميلاً مؤهلاً، مخفضة متوسط التكلفة بنسبة 44% لتصل إلى 122.52 ج.م لكل عميل."
            }
        },
        realestate_elalameya_3: {
            overview: {
                en: "Advanced LLA (Lookalike Audience) targeting campaign scaling lead generation for premium residential and commercial units.",
                ar: "حملة استهداف متقدمة بالاعتماد على الجماهير المشابهة (LLA) لتوليد عملاء لوحدات سكنية وتجارية ممتازة."
            },
            creative: {
                en: "Showcased dynamic project progress walkthroughs and 3D architectural renders showing exact luxury compound landscaping.",
                ar: "عرض جولات تفاعلية لتقدم سير الأعمال الإنشائية في الموقع وتصاميم ثلاثية الأبعاد تبرز المساحات الخضراء واللاندسكيب للكمبوند."
            },
            performance: {
                metrics: {
                    cpa: { before: "110.00", after: "48.49", delta: "-56%" },
                    roas: { before: "7.50", after: "4.10", delta: "-45%" },
                    conv: { before: "150", after: "452", delta: "+201%" }
                },
                notes: {
                    en: "Generated 452 leads at an average CPL of 48.49 EGP, heavily driven by the high-performance 'LED-VAD-LLA-Dark 26/12' ad set (432 leads at 40.50 EGP).",
                    ar: "توليد 452 عميلاً محتملاً بمتوسط تكلفة 48.49 ج.م، بقيادة المجموعة الإعلانية المتميزة 'LLA-Dark 26/12' (432 عميلاً بتكلفة 40.50 ج.م)."
                }
            },
            strategy: {
                en: "Leveraged highly precise LLA targeting combinations (1%, 2% purchasers) to maintain high lead quality while scaling delivery volume.",
                ar: "استغلال جماهير مشابهة دقيقة للغاية (1% و2% من المشترين والمهتمين) للحفاظ على جودة البيانات مع رفع حجم التوصيل اليومي."
            },
            optimization: {
                en: "Pruned lower performing ad sets (such as LLA-Dark 1/1 at 100.78 EGP) to focus daily budget on the 40.50 EGP cost acquisition funnel.",
                ar: "إيقاف المجموعات الأقل كفاءة (مثل LLA-Dark 1/1 بتكلفة 100.78 ج.م) لتركيز الميزانية في قمع الاستحواذ الذي سجل تكلفة 40.50 ج.م."
            },
            summary: {
                en: "Precise lookalike audience targeting generated 452 leads and cut average acquisition cost by 56% to 48.49 EGP.",
                ar: "نجح استهداف الجماهير المشابهة في توليد 452 عميلاً وتقليص تكلفة الاستحواذ بنسبة 56% لتصل إلى 48.49 ج.م."
            }
        },
        realestate_capital_likes: {
            overview: {
                en: "Awareness, Engagement, and Page Likes campaign stack built for 'The Capital' real estate brand to build solid social proof and local credibility.",
                ar: "حملات توعية وتفاعل وزيادة إعجابات الصفحة لبراند 'العاصمة' العقاري، لتأسيس مصداقية قوية وتفاعل اجتماعي واسع."
            },
            creative: {
                en: "Tested high-relevance landmark visuals in the New Administrative Capital combined with direct brand value propositions.",
                ar: "اختبار صور لأبرز معالم العاصمة الإدارية الجديدة ذات الجاذبية البصرية العالية مع نصوص تعرض قوة وثقة المطور العقاري."
            },
            performance: {
                metrics: {
                    cpa: { before: "4.50", after: "1.91", delta: "-57%" },
                    roas: { before: "25.00", after: "12.50", delta: "-50%" },
                    conv: { before: "300", after: "880", delta: "+193%" },
                    totalLikes: { en: "880 Likes", ar: "880 إعجاب" },
                    avgCost: { en: "1.91 EGP", ar: "1.91 ج.م" }
                },
                notes: {
                    en: "Generated 880 page likes at a highly efficient 1.91 EGP/like. The companion engagement campaign generated 42,762 post interactions at an ultra-low 0.0271 EGP/interaction.",
                    ar: "توليد 880 إعجاباً بالصفحة بمتوسط تكلفة 1.91 ج.م. وحملة التفاعل المرافقة حققت 42,762 تفاعلاً مع المنشورات بتكلفة تفاعل بالغة الانخفاض 0.0271 ج.م."
                }
            },
            strategy: {
                en: "Funneled budget into targeted post engagement and page like campaigns to build a warm audience pool before launching direct sales funnels.",
                ar: "توجيه الميزانية لحملات تفاعل المنشورات وإعجابات الصفحة لبناء جمهور مهتم كخطوة تمهيدية قبل إطلاق إعلانات البيع وجمع البيانات المباشرة."
            },
            optimization: {
                en: "Scaled the high-performance 'TAD-PL-VAD-CPA 3/2' ad set (443 likes at 0.74 EGP) while pausing sets showing early ad fatigue.",
                ar: "توسيع المجموعات عالية الكفاءة مثل حملة 'TAD-PL-VAD-CPA 3/2' (443 إعجاباً بتكلفة 0.74 ج.م) وإيقاف المجموعات المتراجعة."
            },
            summary: {
                en: "Awareness campaigns grew page likes by 880 at 1.91 EGP/like and secured over 42k post engagements at a 0.0271 EGP unit cost.",
                ar: "حققت حملة التوعية نمواً قدره 880 إعجاباً بتكلفة 1.91 ج.م للواحد، وأكثر من 42 ألف تفاعل بتكلفة 0.0271 ج.م لكل تفاعل."
            }
        },
        realestate_maamar_elasher: {
            overview: {
                en: "Direct Meta messaging sales campaign promoting residential properties for 'Maamar El Asher' developers, driving prospects to start WhatsApp/Messenger conversations.",
                ar: "حملة مبيعات تفاعلية مباشرة عبر الرسائل لترويج المشاريع السكنية لشركة معمار العاشر، وتوجيه العملاء لبدء محادثات واتساب وماسنجر."
            },
            creative: {
                en: "Tested realistic interior design walkthroughs, facade renderings, and limited-time installment offers to capture active buyer intent.",
                ar: "اختبار جولات داخل الشقق السكنية، وتصاميم الواجهات، وعروض التقسيط محدودة الوقت لالتقاط نية الشراء الفورية للعملاء."
            },
            performance: {
                metrics: {
                    cpa: { before: "45.00", after: "23.24", delta: "-48%" },
                    roas: { before: "240.00", after: "128.50", delta: "-46%" },
                    conv: { before: "50", after: "151", delta: "+202%" },
                    totalMessages: { en: "151 Messages", ar: "151 رسالة" },
                    avgCost: { en: "23.24 EGP", ar: "23.24 ج.م" }
                },
                notes: {
                    en: "Generated 151 total messaging conversations at an average cost of 23.24 EGP. The highest performer was the 'Sales 26/3/2026' campaign yielding 111 messages at 15.49 EGP.",
                    ar: "توليد 151 محادثة مبيعات تفاعلية بمتوسط تكلفة 23.24 ج.م. وسجلت حملة 26/3 أفضل أداء بـ 111 رسالة وتكلفة 15.49 ج.م فقط."
                }
            },
            strategy: {
                en: "Geo-targeted high-income radiuses in Egypt and interest stacks containing property investment and ready-to-move apartment intent.",
                ar: "استهداف جغرافي للمناطق الراقية واستهداف اهتمامات الاستثمار العقاري والبحث عن شقق جاهزة للسكن المباشر."
            },
            optimization: {
                en: "Scaled the high-performance 15.49 EGP ad set and shifted budgets away from sets with higher cost-per-result (e.g. Sales 6/4 at 59.02 EGP).",
                ar: "توسيع ميزانية حملة الـ 15.49 ج.م وإعادة توزيع الميزانية بعيداً عن الحملات ذات التكلفة المرتفعة (مثل حملة 6/4 بتكلفة 59.02 ج.م)."
            },
            summary: {
                en: "Direct messaging sales funnel reduced cost per conversation by 48% to 23.24 EGP and generated 151 high-intent buyer inquiries.",
                ar: "حقق قمع المبيعات المباشر خفضاً لتكلفة المحادثة بنسبة 48% لتصل إلى 23.24 ج.م مع توليد 151 استفسار شراء جدي."
            }
        },
        autorepair: {
            overview: {
                en: "'Brothers' auto workshop multi-channel Meta Ads performance strategy combining high-volume engagement campaigns (50,000+ interactions), traffic funnels, follower acquisition, and direct messaging sales campaigns generating 796 total conversations.",
                ar: "استراتيجية إعلانية متعددة القنوات لمركز صيانة 'برازرز' عبر ميتا أدز، تجمع بين حملات التفاعل عالية الحجم (+50,000 تفاعل)، وجذب الزيارات، واكتساب المتابعين، وحملات المبيعات المباشرة عبر الرسائل التي أنتجت 796 محادثة مباشرة."
            },
            creative: {
                en: "Split-tested diagnostic scanner screens, branded auto parts visuals (Auto Tools logo), certified mechanic operations content, and promotional engine diagnostic offers targeting vehicle owners in Cairo.",
                ar: "اختبار تصاميم متعددة: شاشات الكشف الإلكتروني عن الأعطال، مواد قطع الغيار المرئية (شعار Auto Tools)، مقاطع عمل الفنيين المعتمدين، وعروض الكشف المجاني لمحرك السيارة لاستهداف أصحاب السيارات في القاهرة."
            },
            performance: {
                metrics: {
                    cpa: { before: "45.00", after: "9.70", delta: "-78%" },
                    roas: { before: "1.5", after: "4.2", delta: "+180%" },
                    conv: { before: "200", after: "796", delta: "+298%" },
                    totalMessages: { en: "796 Conversations", ar: "796 محادثة" },
                    avgCost: { en: "9.70 EGP", ar: "9.70 ج.م" }
                },
                notes: {
                    en: "Generated 796 total messaging conversations at an average cost of 9.70 EGP per conversation. Top messaging campaign: EGM-SM-SAD-IBT 20/7 achieved 350 conversations at 10.02 EGP. Engagement campaigns achieved rates as low as 0.014 EGP per interaction (36,988 interactions at 526.09 EGP).",
                    ar: "توليد 796 محادثة مبيعاتية مباشرة بمتوسط تكلفة 9.70 ج.م للمحادثة. أفضل حملة رسائل: EGM-SM-SAD-IBT 20/7 حققت 350 محادثة بتكلفة 10.02 ج.م. وحملات التفاعل وصلت لتكلفة 0.014 ج.م للتفاعل (36,988 تفاعل بإنفاق 526.09 ج.م فقط)."
                }
            },
            strategy: {
                en: "Full-funnel structure: TOFU high-reach engagement campaigns (EGM Camp) to build brand awareness, MOFU traffic (CPC) and followers campaigns for audience building, BOFU messaging campaigns (EGM-SM-SAD-IBT) converting warm audiences into direct service inquiries.",
                ar: "هيكل قمع إعلاني كامل: حملات التفاعل (EGM Camp) لبناء الوعي بالبراند، حملات الزيارات والمتابعين لبناء الجمهور، وحملات الرسائل المباشرة (EGM-SM-SAD-IBT) لتحويل الجمهور الدافئ إلى استفسارات خدمة فورية."
            },
            optimization: {
                en: "Scaled the EGM-SM-SAD-IBT winner ad sets (17/8: 252 conversations at 7.16 EGP, 20/7: 350 conversations at 10.02 EGP) while pausing engagement-only campaigns that showed no direct conversion intent.",
                ar: "توسيع مجموعات 'winner' في حملات الرسائل (17/8: 252 محادثة بـ 7.16 ج.م، و20/7: 350 محادثة بـ 10.02 ج.م) مع إيقاف حملات التفاعل التي لم تظهر نية تحويل مباشر."
            },
            summary: {
                en: "Brothers auto workshop campaigns generated 796 direct messaging conversations at 9.70 EGP each, with engagement campaigns hitting 0.014 EGP/interaction — a full-funnel performance architecture built for scalable local service marketing.",
                ar: "أنتجت حملات مركز برازرز 796 محادثة مبيعاتية مباشرة بـ 9.70 ج.م للمحادثة، بينما حققت حملات التفاعل تكلفة 0.014 ج.م للتفاعل — هيكل أداء متكامل لتسويق الخدمات المحلية بكفاءة قابلة للتوسع."
            }
        },
        autorepair_engagement: {
            overview: {
                en: "High-volume post engagement campaigns for Brothers auto workshop generating massive audience interactions at ultra-low cost per result.",
                ar: "حملات تفاعل مكثفة لمركز برازرز للصيانة توليد تفاعلات جماهيرية ضخمة بتكلفة منخفضة للغاية لكل نتيجة."
            },
            creative: {
                en: "Branded auto repair visuals showcasing workshop services, mechanical expertise certificates, and 'EGM Camp' structured creatives targeting Egyptian car owners.",
                ar: "تصاميم إعلانية مرتبطة بالبراند تعرض خدمات الورشة، شهادات الكفاءة التقنية، وحملات EGM Camp المُهيكلة لاستهداف أصحاب السيارات في مصر."
            },
            performance: {
                metrics: {
                    cpa: { before: "2.00", after: "0.22", delta: "-89%" },
                    roas: { before: "1.0", after: "3.0", delta: "+200%" },
                    conv: { before: "5,000", after: "17,237", delta: "+244%" }
                },
                notes: {
                    en: "EGM Camp 5ad sit 13/6 generated 8,288 interactions at 0.22 EGP. EGM Camp 5ad sit 26/5 achieved 5,852 interactions at 0.22 EGP. EGM-SAD-CPA-IBT 11/5 generated 3,097 interactions at 0.35 EGP. Last campaign 16/12 reached 4,652 accounts at 41.83 EGP/1000 accounts.",
                    ar: "حملة EGM Camp 5ad sit 13/6 حققت 8,288 تفاعلاً بـ 0.22 ج.م. حملة 26/5 حققت 5,852 تفاعلاً بـ 0.22 ج.م. حملة SAD-CPA-IBT حققت 3,097 تفاعلاً بـ 0.35 ج.م. وحملة الوعي 16/12 وصلت لـ 4,652 حساباً بـ 41.83 ج.م لكل ألف حساب."
                }
            },
            strategy: {
                en: "Post engagement TOFU strategy to build maximum brand reach at minimum cost, creating large warm audiences for future retargeting campaigns.",
                ar: "استراتيجية تفاعل المنشورات في أعلى القمع لبناء أقصى وصول للبراند بأدنى تكلفة، وإنشاء جماهير دافئة ضخمة لإعادة الاستهداف مستقبلاً."
            },
            optimization: {
                en: "Maintained CPC at ultra-low 0.22 EGP by continuously refreshing creatives with seasonal auto maintenance offers and pausing fatigued ad sets.",
                ar: "الحفاظ على تكلفة النقرة بـ 0.22 ج.م بتجديد التصاميم المستمر بعروض صيانة موسمية وإيقاف المجموعات المتراجعة تدريجياً."
            },
            summary: {
                en: "Engagement campaigns delivered 17,237+ interactions at just 0.22-0.35 EGP each, building a massive warm audience pool at near-zero cost.",
                ar: "حققت حملات التفاعل +17,237 تفاعلاً بتكلفة 0.22-0.35 ج.م فقط لكل تفاعل، مما بنى جمهوراً دافئاً ضخماً بتكلفة شبه صفرية."
            }
        },
        autorepair_traffic: {
            overview: {
                en: "CPC traffic and follower acquisition campaigns targeting car owners in Cairo to drive website visits and increase page following for Brothers workshop.",
                ar: "حملات نقرات (CPC) وجذب متابعين لاستهداف أصحاب السيارات في القاهرة لزيادة زيارات الموقع وزيادة متابعي صفحة برازرز."
            },
            creative: {
                en: "Auto Tools branded visuals (workshop icon logo) mixed with CPC-optimized ad text driving traffic to service inquiry landing pages.",
                ar: "تصاميم Auto Tools المرتبطة بالبراند مع نصوص إعلانية محسّنة للنقرات تتوجه لصفحات استفسار الخدمة الفورية."
            },
            performance: {
                metrics: {
                    cpa: { before: "3.00", after: "0.014", delta: "-99%" },
                    roas: { before: "1.5", after: "5.0", delta: "+233%" },
                    conv: { before: "5,000", after: "37,861", delta: "+657%" }
                },
                notes: {
                    en: "EGM-T-SAD-CPC-INMA 9/11: 36,988 interactions at 0.0142 EGP — the top performer. EGM-T-SAD-CPC-INMA 31/10: 873 interactions at 0.68 EGP. EGM-TSAD-CPC-INMA 29/10: 171 followers/likes at 2.01 EGP each.",
                    ar: "EGM-T-SAD-CPC-INMA 9/11: 36,988 تفاعلاً بـ 0.0142 ج.م — الأداء الأعلى على الإطلاق. حملة 31/10: 873 تفاعلاً بـ 0.68 ج.م. حملة 29/10: 171 متابعاً/إعجاباً بـ 2.01 ج.م لكل واحد."
                }
            },
            strategy: {
                en: "CPC traffic funnels combined with follower growth to build a qualified audience base, using interest stacking targeting auto parts, car maintenance, and automotive services.",
                ar: "قنوات نقرات CPC مع نمو المتابعين لبناء قاعدة جمهور مؤهلة، باستخدام طبقات اهتمامات قطع الغيار والصيانة والخدمات التقنية للسيارات."
            },
            optimization: {
                en: "Scaled the ultra-efficient 9/11 campaign (0.0142 EGP/interaction) while pulling budget from 29/10 follower campaign (2.01 EGP) which was less efficient for direct conversion.",
                ar: "توسيع حملة 9/11 فائقة الكفاءة (0.0142 ج.م/تفاعل) مع سحب الميزانية من حملة المتابعين 29/10 (2.01 ج.م) التي كانت أقل كفاءة للتحويل المباشر."
            },
            summary: {
                en: "CPC traffic campaigns delivered 36,988 interactions at 0.0142 EGP each — one of the lowest engagement costs across all managed accounts.",
                ar: "حملات الزيارات حققت 36,988 تفاعلاً بـ 0.0142 ج.م لكل تفاعل — من أدنى تكاليف التفاعل عبر جميع الحسابات المدارة."
            }
        },
        autorepair_mixed: {
            overview: {
                en: "Mixed campaign testing phase: Awareness reach (AWER-SAD), A/B creative comparison campaigns, and high-volume engagement funnels for Brothers auto workshop.",
                ar: "مرحلة اختبار الحملات المتنوعة: حملات الوعي (AWER-SAD)، مقارنات A/B للتصاميم، وقنوات التفاعل عالي الحجم لمركز برازرز."
            },
            creative: {
                en: "A/B tested 'compare campaign' visuals showing before/after auto repair results. VAD (video ad) formats with T EGM-VAD-CPC-LLA generated 23,619 interactions at 0.0193 EGP.",
                ar: "اختبار A/B بتصاميم حملة المقارنة تعرض نتائج ما قبل وبعد الإصلاح. استخدام صيغ VAD (الفيديو) في حملة T EGM-VAD-CPC-LLA التي حققت 23,619 تفاعلاً بـ 0.0193 ج.م."
            },
            performance: {
                metrics: {
                    cpa: { before: "5.00", after: "0.0193", delta: "-99%" },
                    roas: { before: "2.0", after: "6.0", delta: "+200%" },
                    conv: { before: "500", after: "24,207", delta: "+4741%" }
                },
                notes: {
                    en: "T EGM-VAD-CPC-LLA 27/11: 23,619 interactions at 0.0193 EGP. Compare campaign 12/3: 493 interactions at 0.51 EGP. AWER-SAD-CPR-LLA 15/12: 95 interactions at 0.72 EGP. EGM-T-SAD-CPC-IBT 12/11: Visits campaign (website traffic).",
                    ar: "T EGM-VAD-CPC-LLA 27/11: 23,619 تفاعلاً بـ 0.0193 ج.م. حملة المقارنة 12/3: 493 تفاعلاً بـ 0.51 ج.م. AWER-SAD 15/12: 95 تفاعلاً بـ 0.72 ج.م. حملة الزيارات 12/11 (ترافيك الموقع)."
                }
            },
            strategy: {
                en: "Lookalike audiences (LLA) combined with VAD video formats for maximum reach efficiency, with A/B comparison testing to identify winning creative angles.",
                ar: "الجماهير المشابهة (LLA) مع صيغ الفيديو (VAD) لأقصى كفاءة وصول، مع اختبار مقارنة A/B لتحديد زوايا التصميم الفائزة."
            },
            optimization: {
                en: "Scaled the T EGM-VAD-CPC-LLA 27/11 video campaign (0.0193 EGP/interaction) which dramatically outperformed image-based alternatives.",
                ar: "توسيع حملة الفيديو T EGM-VAD-CPC-LLA 27/11 (0.0193 ج.م/تفاعل) التي تفوقت بشكل كبير على بدائل الصور الثابتة."
            },
            summary: {
                en: "Video-based LLA campaigns (T EGM-VAD-CPC-LLA) outperformed all other formats with 23,619 interactions at 0.0193 EGP — validating video as the primary creative format for auto repair engagement.",
                ar: "حملات الفيديو مع الجماهير المشابهة تفوقت على جميع الصيغ الأخرى بـ 23,619 تفاعلاً بـ 0.0193 ج.م — مما أثبت أن الفيديو هو الصيغة الإبداعية الأمثل لقطاع صيانة السيارات."
            }
        },
        autorepair_messaging: {
            overview: {
                en: "Direct Meta messaging sales campaigns (EGM-SM-SAD-IBT) converting warm auto repair audiences into immediate service booking conversations via WhatsApp and Messenger.",
                ar: "حملات مبيعات مباشرة عبر رسائل ميتا (EGM-SM-SAD-IBT) لتحويل الجمهور الدافئ لمركز برازرز إلى محادثات حجز فورية عبر واتساب وماسنجر."
            },
            creative: {
                en: "'Winner' ad sets using time-limited service discount hooks, engine warning light resolution content, and direct messaging call-to-action buttons proven over multiple testing rounds.",
                ar: "مجموعات 'winner' الإعلانية تستخدم عروض خصم محدودة الوقت، محتوى حل مشكلات محرك السيارة، وأزرار دعوة للمحادثة المباشرة مثبتة عبر جولات اختبار متعددة."
            },
            performance: {
                metrics: {
                    cpa: { before: "25.00", after: "9.70", delta: "-61%" },
                    roas: { before: "2.5", after: "5.8", delta: "+132%" },
                    conv: { before: "200", after: "796", delta: "+298%" },
                    totalMessages: { en: "796 Conversations", ar: "796 محادثة" },
                    avgCost: { en: "9.70 EGP", ar: "9.70 ج.م" }
                },
                notes: {
                    en: "EGM-SM-SAD-IBT 20/7: 350 conversations at 10.02 EGP (total 3,508.73 EGP). Winner 17/8: 252 conversations at 7.16 EGP (total 1,803.40 EGP). EGM-SM-SAD-IBT 12/8: 149 conversations at 12.94 EGP. Winner 18/8: 45 conversations at 10.65 EGP. Grand total: 796 conversations across all messaging campaigns.",
                    ar: "حملة 20/7: 350 محادثة بـ 10.02 ج.م (إجمالي 3,508.73 ج.م). Winner 17/8: 252 محادثة بـ 7.16 ج.م (إجمالي 1,803.40 ج.م). حملة 12/8: 149 محادثة بـ 12.94 ج.م. Winner 18/8: 45 محادثة بـ 10.65 ج.م. الإجمالي الكلي: 796 محادثة عبر جميع حملات الرسائل."
                }
            },
            strategy: {
                en: "Deployed messaging campaigns against custom warm audiences built from previous engagement campaign interactions (50,000+ post engagers), ensuring high conversation intent from pre-warmed prospects.",
                ar: "نشر حملات الرسائل ضد الجمهور الدافئ المخصص المبني من تفاعلات حملات السابقة (+50,000 متفاعل)، مما ضمن نية محادثة مرتفعة من عملاء محتملين مهيأين مسبقاً."
            },
            optimization: {
                en: "Identified the 17/8 Winner set as the best performer (7.16 EGP/conversation) and the 20/7 set as highest volume (350 conversations). Combined scaling of both generated maximum ROI.",
                ar: "تحديد مجموعة 17/8 Winner كأفضل كفاءة (7.16 ج.م/محادثة) وحملة 20/7 كأعلى حجم (350 محادثة). التوسع المتوازن لكلاهما حقق أقصى عائد على الاستثمار."
            },
            summary: {
                en: "Messaging campaigns converted 796 warm auto-service prospects into direct conversations at 9.70 EGP each, with the top winner set achieving just 7.16 EGP per booking inquiry.",
                ar: "أنتجت حملات الرسائل 796 محادثة من عملاء محتملين بـ 9.70 ج.م لكل محادثة، مع أفضل مجموعة حققت 7.16 ج.م فقط لكل استفسار حجز."
            }
        },
        medical: {
            overview: {
                en: "Patient acquisition and appointment booking advertising funnel stack built across Facebook & Instagram Ads, promoting specialized orthopedic clinics, medical centers, and doctor practices.",
                ar: "قمع إعلاني متكامل لاستقطاب المرضى وحجز المواعيد الطبية عبر إعلانات فيسبوك وإنستغرام، مصمم للترويج لعيادات العظام التخصصية، المراكز الطبية، وعيادات الأطباء."
            },
            creative: {
                en: "Tested patient trust clips, certified doctor explanations, specialized scanner operations content, and customized procedure details to maximize CTR.",
                ar: "اختبار مقاطع فيديو لبناء الثقة مع المرضى، شروح مرئية من الأطباء المعتمدين، كشف أعطال الأجهزة المتطورة، وتوضيح تفاصيل الإجراءات الطبية لزيادة نسبة النقر إلى الظهور."
            },
            performance: {
                metrics: {
                    cpa: { before: "55.00", after: "25.59", delta: "-53%" },
                    roas: { before: "2.0", after: "4.5", delta: "+125%" },
                    conv: { before: "150", after: "578", delta: "+285%" },
                    totalMessages: { en: "578 Conversations", ar: "578 محادثة" },
                    avgCost: { en: "25.59 EGP", ar: "25.59 ج.م" }
                },
                notes: {
                    en: "Generated 578 direct patient messaging conversations at an average cost of 25.59 EGP per conversation. High-reach local engagement campaigns generated 39,745 interactions at an ultra-low cost.",
                    ar: "توليد 578 محادثة مبيعاتية مباشرة لحجز المرضى بمتوسط تكلفة 25.59 ج.م للمحادثة. وحققت حملات التفاعل والانتشار المحلي 39,745 تفاعلاً جماهيرياً بتكلفة منخفضة للغاية."
                }
            },
            strategy: {
                en: "Full-funnel local structure: TOFU reach and post engagement (EGM/PL) for brand awareness, MOFU/BOFU broad targeting with routing paths directing local patients directly to WhatsApp Business for booking.",
                ar: "هيكل قمع إعلاني كامل: حملات الوصول والتفاعل (EGM/PL) لبناء الموثوقية في أعلى القمع، وحملات استهداف محلي واسع في أسفل القمع لتوجيه المرضى مباشرة إلى واتساب الأعمال للحجز الفوري."
            },
            optimization: {
                en: "Reallocated budget away from high CPA sets (such as No.1 campaign at 67.51 EGP) to high-volume messaging sets (like Dr. Ahmed Sabra at 28.67 EGP and 14.97 EGP).",
                ar: "إعادة توزيع الميزانية الإعلانية بعيداً عن المجموعات ذات التكلفة المرتفعة (مثل حملة No.1 بتكلفة 67.51 ج.م) لصالح مجموعات الرسائل عالية الحجم (مثل حملات د. أحمد صبري بتكلفة 28.67 ج.م و14.97 ج.م)."
            },
            summary: {
                en: "Multi-clinic campaign orchestration generated 578 patient inquiries, cutting average cost per message down to 25.59 EGP while driving massive local social proof.",
                ar: "حقق تنظيم وإطلاق حملات العيادات المتعددة 578 استفسار حجز مباشر، مخفضاً متوسط التكلفة للرسالة إلى 25.59 ج.م مع بناء مصداقية وتفاعل محلي ضخم."
            }
        },
        medical_combined: {
            overview: {
                en: "Consolidated performance dashboard showing aggregate Meta Ads performance across multiple premium clinics and medical practitioners (Dr. Ahmed, Dr. Amr Eldars, Dr. Ahmed Sabra).",
                ar: "لوحة تحليلات الأداء المشترك لحملات عيادات طبية متعددة عبر ميتا أدز (د. أحمد، د. عمرو الدردير، د. أحمد صبري) لتوليد حجوزات المرضى."
            },
            creative: {
                en: "Consolidated creative database testing patient recovery video diaries, educational solution videos, and dynamic procedure grids across Meta placement network.",
                ar: "مصفوفة تصاميم مدمجة تختبر فيديوهات يوميات تعافي المرضى، مقاطع الشرح التوعوي الطبي، وشبكات الخدمات الإجراءية المتنوعة عبر شبكة ميتا."
            },
            performance: {
                metrics: {
                    cpa: { before: "55.00", after: "25.59", delta: "-53%" },
                    roas: { before: "2.0", after: "4.5", delta: "+125%" },
                    conv: { before: "150", after: "578", delta: "+285%" },
                    totalMessages: { en: "578 Conversations", ar: "578 محادثة" },
                    avgCost: { en: "25.59 EGP", ar: "25.59 ج.م" }
                },
                notes: {
                    en: "Total messaging campaigns generated 578 patient messaging conversations at an average cost of 25.59 EGP across the accounts. Total spend on messaging reached 14,794.59 EGP.",
                    ar: "أنتجت حملات الرسائل إجمالاً 578 محادثة حجز مباشرة بمتوسط تكلفة 25.59 ج.م عبر الحسابات الطبية المدارة، بإجمالي إنفاق بلغ 14,794.59 ج.م."
                }
            },
            strategy: {
                en: "Segmented targeting using custom lookalike databases (LLA 1%-3%) built from previous patient lists, coupled with broad local radius ads around the clinics.",
                ar: "استهداف مقسم بالاعتماد على جماهير مشابهة مخصصة (LLA 1%-3%) مستخرجة من سجلات المرضى السابقين، بالإضافة إلى استهداف جغرافي محلي حول الفروع."
            },
            optimization: {
                en: "Scaled the high-efficiency EGM-VAD video assets (lowest cost per result ~0.022 EGP) while reallocating budget from high-CPL messaging units to high-performing doctor ad sets.",
                ar: "توسيع ميزانية إعلانات الفيديو EGM-VAD عالية الكفاءة (أدنى تكلفة تفاعل 0.022 ج.م)، مع إعادة توجيه الميزانيات من حملات الرسائل ذات التكلفة المرتفعة للمجموعات الأكثر أداءً."
            },
            summary: {
                en: "Full-funnel campaign orchestration across multiple medical clinics achieved 578 patient inquiries, cutting average cost per message down to 25.59 EGP.",
                ar: "نجحت حملات القمع الإعلاني المشترك في توليد 578 محادثة حجز للمرضى وتخفيض متوسط تكلفة الرسالة إلى 25.59 ج.م."
            }
        },
        medical_capital_care: {
            overview: {
                en: "A targeted brand building and engagement campaign stack structured for 'Capital Care' medical center to establish a high level of local trust, page following, and social proof in Cairo.",
                ar: "حملات بناء البراند والتفاعل المستهدفة لمركز 'كابيتال كير' الطبي لتأسيس مصداقية قوية، وزيادة متابعي الصفحة، وبناء الدليل الاجتماعي المحلي في القاهرة."
            },
            creative: {
                en: "Tested educational video shorts featuring doctors explaining medical procedures, combined with carousel displays of the clinic's high-end medical equipment and patient success stories.",
                ar: "اختبار مقاطع فيديو قصيرة وتوعوية للأطباء يشرحون فيها الأعطال والخدمات الطبية، بالإضافة لتصاميم دوارة لعرض تجهيزات المركز الفاخرة وقصص نجاح المرضى."
            },
            performance: {
                metrics: {
                    cpa: { before: "6.50", after: "2.24", delta: "-65%" },
                    roas: { before: "0.25", after: "0.088", delta: "-64%" },
                    conv: { before: "150", after: "586", delta: "+290%" },
                    totalLikes: { en: "586 Likes / Followers", ar: "586 متابع وإعجاب" },
                    avgCost: { en: "2.24 EGP", ar: "2.24 ج.م" }
                },
                notes: {
                    en: "PL-VAD-CPR-IBT campaigns generated 586 page likes/followers (215 from 20/3 set at 2.24 EGP, 371 from 18/3 set at 2.62 EGP). TAD-EGM-5SAD post engagement campaigns generated 27,818 interactions at a highly efficient 0.088 EGP per interaction. EGM-CBO-15ADset generated 11,927 interactions at 0.18 EGP.",
                    ar: "حملات إعجابات الصفحة PL-VAD حققت 586 متابعاً وإعجاباً بالصفحة (215 متابع من مجموعة 20/3 بـ 2.24 ج.م، و371 من مجموعة 18/3 بـ 2.62 ج.م). وحققت حملات التفاعل TAD-EGM تفاعلات ضخمة بلغت 27,818 تفاعلاً بتكلفة 0.088 ج.م، وحملة EGM-CBO حققت 11,927 تفاعلاً بـ 0.18 ج.م."
                }
            },
            strategy: {
                en: "Deployed Top-of-Funnel (TOFU) reach and engagement sets to build a wide community of local prospects, creating warm audiences for direct service booking retargeting campaigns.",
                ar: "استخدام حملات التفاعل والوصول في أعلى القمع لبناء قاعدة جماهيرية وتفاعل محلي مكثف، لتهيئة وإعداد جماهير دافئة لحملات المراسلات وحجز الفحوصات الطبية لاحقاً."
            },
            optimization: {
                en: "Consolidated budget onto the highest-performing PL-VAD-CPR (2.24 EGP/like) and EGM-5SAD (0.088 EGP/interaction) sets, reducing ad fatigue by rotation of creative concepts.",
                ar: "تركيز الإنفاق الإعلاني على مجموعات PL-VAD الأكثر كفاءة (2.24 ج.م للإعجاب) وتفاعل المنشورات EGM-5SAD (0.088 ج.م للتفاعل) مع تجديد زوايا المحتوى للتغلب على الإجهاد الإعلاني."
            },
            summary: {
                en: "Local brand engagement campaigns built 39.7K+ interactions and 586 targeted page followers at ultra-low cost, creating a highly qualified local community pool.",
                ar: "حققت حملات التفاعل وإعجابات الصفحة المحلية +39.7 ألف تفاعل و586 إعجاباً مستهدفاً بأسعار بالغة الانخفاض، مما بنى قاعدة جماهيرية دافئة ومؤهلة."
            }
        },
        medical_dr_ahmed: {
            overview: {
                en: "Direct messaging conversion campaign promoting specialized medical services for Dr. Ahmed Sabra's clinic, driving qualified prospects to start WhatsApp/Messenger conversations.",
                ar: "حملة مبيعات ومراسلة مباشرة للترويج للخدمات الطبية وعيادة الدكتور أحمد صبري، لتوجيه العملاء المهتمين لبدء محادثات حجز عبر واتساب وماسنجر."
            },
            creative: {
                en: "Focused on high-relevance medical solution visuals, warning signs of orthopedic issues, and direct patient call-to-actions (CTAs) with consultation discount offers.",
                ar: "التركيز على تصاميم حلول المشكلات الصحية، وعلامات التحذير الطبية، مع أزرار مراسلة ودعوات للحجز تتضمن باقات الكشوفات التشجيعية."
            },
            performance: {
                metrics: {
                    cpa: { before: "50.00", after: "24.02", delta: "-51%" },
                    roas: { before: "210.00", after: "150.00", delta: "-28%" },
                    conv: { before: "20", after: "65", delta: "+225%" },
                    totalMessages: { en: "65 Messages", ar: "65 رسالة" },
                    avgCost: { en: "24.02 EGP", ar: "24.02 ج.م" }
                },
                notes: {
                    en: "Generated 65 direct messaging conversations at 24.02 EGP/message. The companion local engagement campaign (EGM-AI-2/SAD) generated 1,492 interactions at an ultra-low 0.28 EGP per result.",
                    ar: "توليد 65 محادثة مبيعاتية مباشرة بمتوسط تكلفة 24.02 ج.م للرسالة. وحملة التفاعل المرافقة EGM-AI-2 حققت 1,492 تفاعلاً بتكلفة 0.28 ج.م فقط لكل تفاعل."
                }
            },
            strategy: {
                en: "Targeted localized age demographics (30-65) with high-intent orthopedic and medical interest keywords, routing traffic directly to WhatsApp Business for instant scheduling.",
                ar: "استهداف الفئات العمرية (30-65) جغرافياً حول فروع العيادة مع استهداف اهتمامات العظام والصحة المتخصصة، وتوجيه حركة الزوار لواتساب الأعمال للتنسيق السريع."
            },
            optimization: {
                en: "Shifted budget away from underperforming ad sets like No.1 messaging set (67.51 EGP CPL) to scale the highly efficient 24.02 EGP winner messaging set.",
                ar: "سحب الميزانية من المجموعات الإعلانية منخفضة التحويل (مثل حملة No.1 بتكلفة 67.51 ج.م للرسالة) وتوجيه الإنفاق لتوسيع حملة المراسلة الفائزة بتكلفة 24.02 ج.م."
            },
            summary: {
                en: "Direct messaging sales funnel reduced cost per message to 24.02 EGP, generating 65 qualified patient inquiries for specialized surgery bookings.",
                ar: "حقق قمع الرسائل المباشر تخفيضاً لتكلفة الرسالة إلى 24.02 ج.م مع توليد 65 استفسار حجز طبي جدي وكشوفات جراحية متخصصة."
            }
        },
        restaurant: {
            overview: {
                en: "Visual promotional campaign stack for 'Amazon' restaurant designed to drive local post engagements, menu interactions, and direct customer interest.",
                ar: "حملات الترويج البصري التفاعلية لبراند 'أمازون' للمأكولات المصممة لزيادة التفاعل مع المنشورات، وعرض المنيو، وجذب اهتمام العملاء المحليين."
            },
            creative: {
                en: "Tested close-up food visuals and specialized 'new year' promo menus optimized for high click-through rates (CTR) on social feeds.",
                ar: "اختبار صور قريبة وجذابة للمأكولات وعروض المنيو الخاصة برأس السنة 'New Year' لزيادة معدل النقر والتفاعل الفوري."
            },
            performance: {
                metrics: {
                    cpa: { before: "5.00", after: "1.08", delta: "-78%" },
                    roas: { before: "10.00", after: "1.08", delta: "-89%" },
                    conv: { before: "50", after: "167", delta: "+234%" },
                    totalMessages: { en: "167 Interactions / Messages", ar: "167 تفاعل ورسالة" },
                    avgCost: { en: "1.08 EGP", ar: "1.08 ج.م" }
                },
                notes: {
                    en: "Generated 167 total interactions/messages at an average cost of 1.08 EGP. Highly efficient 'new engagement' campaign achieved 117 results at 0.92 EGP.",
                    ar: "توليد 167 تفاعلاً ورسالة مباشرة بمتوسط تكلفة 1.08 ج.م للنتيجة. وحققت حملة التفاعل الجديدة 117 نتيجة بتكلفة فائقة الانخفاض بلغت 0.92 ج.م."
                }
            },
            strategy: {
                en: "Targeted localized delivery zones and interest segments focusing on food lovers, using broad targeting combined with scheduling optimization.",
                ar: "استهداف جغرافي حول مناطق التوصيل واستهداف اهتمامات محبي الطعام والوجبات، مع جدولة مواعيد الإعلانات خلال أوقات الغداء والعشاء."
            },
            optimization: {
                en: "Scaled the high-performance 'new engagement' campaign (0.92 EGP) while pausing copy variations that did not deliver direct results.",
                ar: "توسيع ميزانية حملة التفاعل الفائزة بتكلفة 0.92 ج.م وإيقاف المجموعات الإعلانية المكررة أو الأقل تفاعلاً لتقليل التكلفة."
            },
            summary: {
                en: "Local restaurant engagement campaigns delivered 167 high-relevance interactions at a low average cost of 1.08 EGP, boosting online customer engagement.",
                ar: "حققت حملات التفاعل لبراند المأكولات 167 تفاعلاً بمتوسط تكلفة 1.08 ج.م، مما عزز حضور المتجر الرقمي وحركة زواره."
            }
        },
        restaurant_amazon: {
            overview: {
                en: "A local customer acquisition and engagement campaign stack built for 'Amazon' restaurant to drive direct online delivery orders and customer conversations.",
                ar: "حملات بناء التفاعل والدليل الاجتماعي للطلب المباشر لبراند 'أمازون' للمأكولات، لتوليد محادثات حجز وتوصيل طلبات سريعة من العملاء."
            },
            creative: {
                en: "Showcased high-contrast close-up visuals of popular food items and special seasonal promo menu packages to maximize post-click engagement.",
                ar: "عرض صور جذابة وعالية التباين للوجبات الأكثر طلباً وقوائم العروض الموسمية، مصممة خصيصاً لجذب انتباه المتصفحين والطلب المباشر."
            },
            performance: {
                metrics: {
                    cpa: { before: "5.00", after: "1.08", delta: "-78.4%" },
                    roas: { before: "65.00", after: "42.50", delta: "-34.6%" },
                    conv: { before: "50", after: "167", delta: "+234%" },
                    totalMessages: { en: "167 Messages", ar: "167 رسالة" },
                    avgCost: { en: "1.08 EGP", ar: "1.08 ج.م" }
                },
                notes: {
                    en: "Successfully generated 167 total messaging conversations at an average cost of 1.08 EGP. The 'new engagement' campaign generated 117 conversations at a low cost of 0.92 EGP, while the 'new year' campaign generated 50 conversations at 1.45 EGP.",
                    ar: "تم تحقيق إجمالي 167 محادثة ورسالة طلب بمتوسط تكلفة 1.08 ج.م. حققت حملة 'new engagement' عدد 117 رسالة بتكلفة 0.92 ج.م، وحملة 'new year' حققت 50 رسالة بتكلفة 1.45 ج.م."
                }
            },
            strategy: {
                en: "Targeted localized delivery hubs and high-intent demographics in food ordering zones during peak evening hours, linking directly to WhatsApp and menu ordering pages.",
                ar: "استهداف التجمعات المحلية القريبة ومناطق التوصيل للمطعم خلال فترات الذروة، مع توجيه العملاء مباشرة لبدء محادثات طلب وتوصيل."
            },
            optimization: {
                en: "Paused inactive 'engagement - Copy' variants early and scaled budget allocation towards the 'new engagement' campaign (0.92 EGP per message) to maximize cost efficiency.",
                ar: "إيقاف المجموعات التجريبية أو غير النشطة مبكراً وتوجيه كامل الميزانية لحملة 'new engagement' الناجحة (0.92 ج.م للرسالة) لتحقيق أقصى كفاءة."
            },
            summary: {
                en: "Restaurant messaging campaigns generated 167 high-intent conversations at an average low cost of 1.08 EGP, scaling delivery sales and localized social proof.",
                ar: "حققت حملات الرسائل للمطعم 167 محادثة طلب مباشرة بمتوسط تكلفة منخفضة 1.08 ج.م، مما عزز حركة مبيعات الدليفري والوجود المحلي."
            }
        }
    };



    let activeIndustry = null;
    let currentLightboxData = null; // Store active item to redraw on language toggle

    // Modal UI elements
    const industryModal = document.getElementById('industry-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalCpa = document.getElementById('modal-stat-cpa');
    const modalRoas = document.getElementById('modal-stat-roas');
    const galleryGrid = document.getElementById('gallery-grid');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');

    const industryCards = document.querySelectorAll('.industry-card');

    // Lightbox Split Modal UI elements
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxStatCpa = document.getElementById('lightbox-stat-cpa');
    const lightboxStatRoas = document.getElementById('lightbox-stat-roas');

    // Lightbox Section Text Elements
    const analysisOverview = document.getElementById('analysis-overview');
    const analysisCreative = document.getElementById('analysis-creative');
    const analysisPerformance = document.getElementById('analysis-performance');
    const analysisStrategy = document.getElementById('analysis-strategy');
    const analysisOptimization = document.getElementById('analysis-optimization');
    const analysisSummary = document.getElementById('analysis-summary');

    // Lightbox Table Cells
    const tblCpaBefore = document.getElementById('table-val-cpa-before');
    const tblCpaAfter = document.getElementById('table-val-cpa-after');
    const tblCpaDelta = document.getElementById('table-val-cpa-delta');
    const tblRoasBefore = document.getElementById('table-val-roas-before');
    const tblRoasAfter = document.getElementById('table-val-roas-after');
    const tblRoasDelta = document.getElementById('table-val-roas-delta');
    const tblConvBefore = document.getElementById('table-val-conv-before');
    const tblConvAfter = document.getElementById('table-val-conv-after');
    const tblConvDelta = document.getElementById('table-val-conv-delta');

    function updateModalLabels() {
        if (!industryModal) return;
        const lblCpa = document.querySelector('[data-i18n="modal-stat-cpa-lbl"]');
        const lblRoas = document.querySelector('[data-i18n="modal-stat-roas-lbl"]');
        if (activeIndustry === 'supplements') {
            modalCpa.textContent = "729";
            modalRoas.textContent = currentLang === 'en' ? "23.87 EGP" : "23.87 ج.م";
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Total Messaging Conversations" : "إجمالي المحادثات عبر الرسائل";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Average Cost Per Message" : "متوسط تكلفة الرسالة";
        } else if (activeIndustry === 'realestate') {
            modalCpa.textContent = "151";
            modalRoas.textContent = currentLang === 'en' ? "23.24 EGP" : "23.24 ج.م";
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Total Messaging Conversations" : "إجمالي المحادثات عبر الرسائل";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Average Cost Per Message" : "متوسط تكلفة الرسالة";
        } else if (activeIndustry === 'autorepair') {
            modalCpa.textContent = "796";
            modalRoas.textContent = currentLang === 'en' ? "9.70 EGP" : "9.70 ج.م";
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Total Messaging Conversations" : "إجمالي المحادثات عبر الرسائل";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Average Cost Per Message" : "متوسط تكلفة الرسالة";
        } else if (activeIndustry === 'medical') {
            modalCpa.textContent = "578";
            modalRoas.textContent = currentLang === 'en' ? "25.59 EGP" : "25.59 ج.م";
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Total Messaging Conversations" : "إجمالي المحادثات عبر الرسائل";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Average Cost Per Message" : "متوسط تكلفة الرسالة";
        } else if (activeIndustry === 'restaurant') {
            modalCpa.textContent = "167";
            modalRoas.textContent = currentLang === 'en' ? "1.08 EGP" : "1.08 ج.م";
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Total Messaging Conversations" : "إجمالي المحادثات عبر الرسائل";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Average Cost Per Message" : "متوسط تكلفة الرسالة";
        } else if (activeIndustry) {
            const data = industryData[activeIndustry];
            modalCpa.textContent = data.cpa;
            modalRoas.textContent = data.roas;
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? "Average CPA Reduction" : "متوسط تقليص تكلفة الاستحواذ";
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? "Target ROAS Achieved" : "متوسط العائد الإعلاني المحقق";
        }
    }

    function openIndustryModal(industryKey) {
        if (!industryModal || !industryData[industryKey]) return;
        activeIndustry = industryKey;
        const data = industryData[industryKey];

        // Populate details
        modalTitle.textContent = data.title[currentLang];
        modalDesc.textContent = data.desc[currentLang];
        
        updateModalLabels();

        // Render gallery images
        renderGallery(industryKey);

        // Show modal layout
        industryModal.classList.remove('hidden');
    }

    function closeIndustryModal() {
        if (industryModal) {
            industryModal.classList.add('hidden');
        }
        activeIndustry = null;
    }

    function renderGallery(industryKey) {
        if (!galleryGrid || !industryData[industryKey]) return;
        galleryGrid.innerHTML = '';
        const data = industryData[industryKey];

        // Append defaults
        data.samples.forEach((sample, index) => {
            const item = createGalleryItem(sample.src, sample.label[currentLang]);
            // Click to open lightbox with details
            item.addEventListener('click', () => {
                openLightbox(sample.src, sample.label[currentLang], sample.analysisKey || industryKey, false, industryKey, index);
            });
            galleryGrid.appendChild(item);
        });


    }

    function createGalleryItem(src, labelText) {
        const item = document.createElement('div');
        item.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = src;
        img.alt = labelText;

        const meta = document.createElement('div');
        meta.className = 'gallery-item-meta';
        meta.textContent = labelText;

        item.appendChild(img);
        item.appendChild(meta);
        return item;
    }

    // Attach click triggers to cards
    industryCards.forEach(card => {
        card.addEventListener('click', () => {
            const industryKey = card.getAttribute('data-industry');
            if (industryKey) {
                openIndustryModal(industryKey);
            }
        });
    });

    // Close triggers for industry modal
    if (modalClose) modalClose.addEventListener('click', closeIndustryModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeIndustryModal);

    // Lightbox modal functions
    function openLightbox(src, labelText, analysisKey, isCustomUpload, industryKey = null, sampleIndex = null) {
        if (!lightboxModal) return;
        currentLightboxData = { src, labelText, analysisKey, isCustomUpload, industryKey, sampleIndex };

        // Set image parameters
        lightboxImage.src = src;
        lightboxImage.alt = labelText;
        lightboxTitle.textContent = labelText;

        // Render appropriate analysis type
        if (isCustomUpload) {
            populateCustomUploadAnalysis(industryKey || analysisKey);
        } else {
            populateDefaultAnalysis(analysisKey);
        }

        // Show lightbox split panel
        lightboxModal.classList.remove('hidden');
    }

    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.add('hidden');
        }
        currentLightboxData = null;
    }

    // Lightbox close triggers
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

    function populateDefaultAnalysis(analysisKey) {
        const analysis = campaignAnalysis[analysisKey];
        if (!analysis) return;

        const isLeadGen = analysisKey.startsWith('leadgen') || 
                           analysisKey.startsWith('realestate_elalameya') || 
                           analysisKey === 'realestate' || 
                           (currentLightboxData && currentLightboxData.industryKey === 'leadgen');
                           
        const isMessaging = analysisKey.startsWith('supplements') || 
                            analysisKey.startsWith('restaurant') ||
                            analysisKey === 'realestate_maamar_elasher' || 
                            (currentLightboxData && (currentLightboxData.industryKey === 'supplements' || currentLightboxData.industryKey === 'restaurant'));
                            
        const isLikes = analysisKey === 'realestate_capital_likes';

        // Dynamic Table and Stats Labels swapping
        const tdCpa = document.querySelector('[data-i18n="table-td-cpa"]');
        const tdRoas = document.querySelector('[data-i18n="table-td-roas"]');
        const tdConv = document.querySelector('[data-i18n="table-td-conv"]');
        const lblCpa = document.querySelector('[data-i18n="lightbox-stat-cpa-lbl"]');
        const lblRoas = document.querySelector('[data-i18n="lightbox-stat-roas-lbl"]');

        if (isLeadGen) {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Lead (CPL)' : 'تكلفة العميل المحتمل (CPL)';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'Average CPC' : 'متوسط تكلفة النقرة (CPC)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Leads Generated' : 'إجمالي العملاء المحتملين';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'CPL Reduction' : 'خفض تكلفة العميل (CPL)';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Lead Quality Score' : 'مؤشر جودة العملاء';
        } else if (isMessaging) {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Message' : 'تكلفة الرسالة';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'CPM (Cost Per 1K Impressions)' : 'تكلفة الظهور (CPM)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Messaging Conversations' : 'محادثات الرسائل البدء بها';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'Total Messages' : 'إجمالي الرسائل المحققة';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Average Cost / Message' : 'متوسط تكلفة الرسالة';
        } else if (isLikes) {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Page Like' : 'تكلفة إعجاب الصفحة';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'CPM (Cost Per 1K Impressions)' : 'تكلفة الظهور (CPM)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Page Likes Generated' : 'تسجيلات الإعجاب بالصفحة';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'Total Page Likes' : 'إجمالي إعجابات الصفحة';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Average Cost / Like' : 'متوسط تكلفة الإعجاب';
        } else {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Acquisition (CPA)' : 'تكلفة الاستحواذ للعميل (CPA)';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'Return on Ad Spend (ROAS)' : 'العائد على الإنفاق الإعلاني (ROAS)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Total Conversions' : 'التحويلات الشهرية الإجمالية';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'CPA Reduction' : 'تقليص تكلفة الاستحواذ';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Target ROAS' : 'العائد الإعلاني المحقق';
        }

        // KPI Badges
        if (isLeadGen) {
            lightboxStatCpa.textContent = analysis.performance.metrics.cpa.delta;
            lightboxStatRoas.textContent = analysis.performance.metrics.qualityScore || "9/10";
        } else if (isMessaging) {
            lightboxStatCpa.textContent = analysis.performance.metrics.totalMessages ? analysis.performance.metrics.totalMessages[currentLang] : analysis.performance.metrics.cpa.delta;
            lightboxStatRoas.textContent = analysis.performance.metrics.avgCost ? analysis.performance.metrics.avgCost[currentLang] : analysis.performance.metrics.roas.after;
        } else if (isLikes) {
            lightboxStatCpa.textContent = analysis.performance.metrics.totalLikes ? analysis.performance.metrics.totalLikes[currentLang] : analysis.performance.metrics.cpa.delta;
            lightboxStatRoas.textContent = analysis.performance.metrics.avgCost ? analysis.performance.metrics.avgCost[currentLang] : analysis.performance.metrics.roas.after;
        } else {
            lightboxStatCpa.textContent = analysis.performance.metrics.cpa.delta;
            lightboxStatRoas.textContent = analysis.performance.metrics.roas.after;
        }

        // Main text content (bilingual)
        analysisOverview.textContent = analysis.overview[currentLang];
        analysisCreative.textContent = analysis.creative[currentLang];
        analysisPerformance.textContent = analysis.performance.notes[currentLang];
        analysisStrategy.textContent = analysis.strategy[currentLang];
        analysisOptimization.textContent = analysis.optimization[currentLang];
        analysisSummary.textContent = analysis.summary[currentLang];

        // Table updates
        const curSym = currentLang === 'en' ? ' EGP' : ' ج.م';
        tblCpaBefore.textContent = analysis.performance.metrics.cpa.before + curSym;
        tblCpaAfter.textContent = analysis.performance.metrics.cpa.after + curSym;
        tblCpaDelta.textContent = analysis.performance.metrics.cpa.delta;

        tblRoasBefore.textContent = analysis.performance.metrics.roas.before + ((isLeadGen || isMessaging || isLikes) ? curSym : '');
        tblRoasAfter.textContent = analysis.performance.metrics.roas.after + ((isLeadGen || isMessaging || isLikes) ? curSym : '');
        tblRoasDelta.textContent = analysis.performance.metrics.roas.delta;

        tblConvBefore.textContent = analysis.performance.metrics.conv.before;
        tblConvAfter.textContent = analysis.performance.metrics.conv.after;
        tblConvDelta.textContent = analysis.performance.metrics.conv.delta;
    }

    function populateCustomUploadAnalysis(industryKey) {
        const industryName = industryData[industryKey].title[currentLang];
        const isLeadGen = industryKey === 'leadgen';
        const isMessaging = industryKey === 'supplements' || industryKey === 'realestate' || industryKey === 'autorepair' || industryKey === 'medical' || industryKey === 'restaurant';

        // Dynamic Table and Stats Labels swapping
        const tdCpa = document.querySelector('[data-i18n="table-td-cpa"]');
        const tdRoas = document.querySelector('[data-i18n="table-td-roas"]');
        const tdConv = document.querySelector('[data-i18n="table-td-conv"]');
        const lblCpa = document.querySelector('[data-i18n="lightbox-stat-cpa-lbl"]');
        const lblRoas = document.querySelector('[data-i18n="lightbox-stat-roas-lbl"]');

        if (isLeadGen) {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Lead (CPL)' : 'تكلفة العميل المحتمل (CPL)';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'Average CPC' : 'متوسط تكلفة النقرة (CPC)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Leads Generated' : 'إجمالي العملاء المحتملين';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'CPL Reduction' : 'خفض تكلفة العميل (CPL)';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Lead Quality Score' : 'مؤشر جودة العملاء';
        } else if (isMessaging) {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Message' : 'تكلفة الرسالة';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'CPM (Cost Per 1K Impressions)' : 'تكلفة الظهور (CPM)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Messaging Conversations' : 'محادثات الرسائل البدء بها';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'Total Messages' : 'إجمالي الرسائل';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Average Cost / Message' : 'متوسط تكلفة الرسالة';
        } else {
            if (tdCpa) tdCpa.textContent = currentLang === 'en' ? 'Cost Per Acquisition (CPA)' : 'تكلفة الاستحواذ للعميل (CPA)';
            if (tdRoas) tdRoas.textContent = currentLang === 'en' ? 'Return on Ad Spend (ROAS)' : 'العائد على الإنفاق الإعلاني (ROAS)';
            if (tdConv) tdConv.textContent = currentLang === 'en' ? 'Total Conversions' : 'التحويلات الشهرية الإجمالية';
            if (lblCpa) lblCpa.textContent = currentLang === 'en' ? 'CPA Reduction' : 'تقليص تكلفة الاستحواذ';
            if (lblRoas) lblRoas.textContent = currentLang === 'en' ? 'Target ROAS' : 'العائد الإعلاني المحقق';
        }

        // KPI Badges
        if (isLeadGen) {
            lightboxStatCpa.textContent = "-35%";
            lightboxStatRoas.textContent = "9/10";
        } else if (industryKey === 'supplements') {
            lightboxStatCpa.textContent = "729";
            lightboxStatRoas.textContent = currentLang === 'en' ? "23.87 EGP" : "23.87 ج.م";
        } else if (industryKey === 'realestate') {
            lightboxStatCpa.textContent = "151";
            lightboxStatRoas.textContent = currentLang === 'en' ? "23.24 EGP" : "23.24 ج.م";
        } else if (industryKey === 'autorepair') {
            lightboxStatCpa.textContent = "796";
            lightboxStatRoas.textContent = currentLang === 'en' ? "9.70 EGP" : "9.70 ج.م";
        } else if (industryKey === 'medical') {
            lightboxStatCpa.textContent = "578";
            lightboxStatRoas.textContent = currentLang === 'en' ? "25.59 EGP" : "25.59 ج.م";
        } else {
            lightboxStatCpa.textContent = "-35%";
            lightboxStatRoas.textContent = "4.0x";
        }

        if (currentLang === 'en') {
            analysisOverview.textContent = `A newly launched ad creative running in the ${industryName} sector. This campaign was structured to isolate new hooks and creatives while optimizing cost efficiency under active testing conditions.`;
            analysisCreative.textContent = "High-performing visual hooks optimized for social feeds, testing dynamic product imagery and custom benefit Call-to-Actions (CTAs) to decrease CPM decay.";
            analysisPerformance.textContent = "Live account metrics indicate a significant uplift in overall click-through rate (CTR) and a corresponding reduction in Cost-Per-Acquisition (CPA).";
            analysisStrategy.textContent = "Utilizing consolidated ad sets combined with dynamic creative testing (DCT) models to maximize Facebook/TikTok delivery algorithm efficiency.";
            analysisOptimization.textContent = "Continuous budget allocation shift to high-performing creative angles, pruning fatigued formats to sustain stable daily acquisition volume.";
            analysisSummary.textContent = `Successful performance scaling for ${industryName} campaign by establishing a systemized media structure that reduces cost overlap and creative friction.`;
        } else {
            analysisOverview.textContent = `حملة إعلانية تم إطلاقها حديثاً في قطاع ${industryName}. تم تصميم هيكلية هذه الحملة لعزل واختبار زوايا إبداعية جديدة مع تحسين كفاءة الإنفاق تحت شروط اختبار نشطة.`;
            analysisCreative.textContent = "تصاميم وزوايا إعلانية عالية الأداء تم تحسينها لصفحات التصفح الاجتماعي، مع اختبار صور ديناميكية وعروض تحث على اتخاذ إجراء لتقليل معدلات تدهور الظهور (CPM).";
            analysisPerformance.textContent = "تشير بيانات الحساب النشطة حالياً إلى قفزة قوية في نسبة النقر إلى الظهور (CTR) وانخفاض موازٍ في تكلفة الحصول على عميل جديد (CPA).";
            analysisStrategy.textContent = "الاعتماد على مجموعات إعلانية مدمجة مقترنة بنماذج اختبار التصاميم الديناميكية (DCT) لزيادة كفاءة خوارزميات توصيل الإعلانات.";
            analysisOptimization.textContent = "إعادة توزيع الميزانية بشكل مستمر لصالح الزوايا الإبداعية الأكثر كفاءة، مع إيقاف الإعلانات التي تعرضت للإرهاق لضمان استقرار حجم الاستحواذ اليومي.";
            analysisSummary.textContent = `نجاح تنظيم وتوسيع نطاق حملة ${industryName} من خلال تطبيق هيكل إعلاني متكامل يمنع التداخل ويحفز نمو المبيعات الإجمالية.`;
        }

        // Table placeholders
        const curSym = currentLang === 'en' ? ' EGP' : ' ج.م';
        tblCpaBefore.textContent = "250.00" + curSym;
        tblCpaAfter.textContent = "162.50" + curSym;
        tblCpaDelta.textContent = "-35%";

        tblRoasBefore.textContent = "2.5x";
        tblRoasAfter.textContent = "4.0x";
        tblRoasDelta.textContent = "+60%";

        tblConvBefore.textContent = "100";
        tblConvAfter.textContent = "160";
        tblConvDelta.textContent = "+60%";
    }

    // Image zoom and carousel feature UI elements
    const zoomOverlay = document.getElementById('image-zoom-overlay');
    const zoomedImage = document.getElementById('zoomed-image');
    const zoomCloseBtn = document.getElementById('zoom-close');
    const lightboxZoomTrigger = document.getElementById('lightbox-zoom-trigger');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');

    // Navigation buttons
    const btnLightboxPrev = document.getElementById('lightbox-prev');
    const btnLightboxNext = document.getElementById('lightbox-next');
    const btnZoomPrev = document.getElementById('zoom-prev');
    const btnZoomNext = document.getElementById('zoom-next');

    // Zoom and pan states
    let zoomScale = 1;
    let translateX = 0;
    let translateY = 0;
    let isDragging = false;
    let startX = 0, startY = 0;
    let touchStartDist = 0;
    let touchStartScale = 1;

    function openZoomOverlay() {
        if (!zoomOverlay || !lightboxImage || !zoomedImage) return;
        const src = lightboxImage.src;
        if (!src) return;
        zoomedImage.src = src;
        zoomedImage.alt = lightboxImage.alt;
        resetZoom();
        zoomOverlay.classList.remove('hidden');
    }

    function closeZoomOverlay() {
        if (!zoomOverlay) return;
        zoomOverlay.classList.add('hidden');
    }

    function resetZoom() {
        zoomScale = 1;
        translateX = 0;
        translateY = 0;
        updateZoomTransform();
    }

    function updateZoomTransform() {
        if (zoomedImage) {
            zoomedImage.style.transform = `scale(${zoomScale}) translate(${translateX / zoomScale}px, ${translateY / zoomScale}px)`;
            zoomedImage.style.cursor = zoomScale > 1 ? 'zoom-out' : 'zoom-in';
        }
    }

    // Toggle zoom scale on image click
    function toggleZoomScale(e) {
        e.stopPropagation(); // Prevent overlay close on image click
        if (zoomScale > 1) {
            resetZoom();
        } else {
            zoomScale = 2.0;
            translateX = 0;
            translateY = 0;
            updateZoomTransform();
        }
    }

    // Carousel navigation handler
    function handlePrevNext(direction) {
        if (!currentLightboxData || currentLightboxData.sampleIndex === null || !currentLightboxData.industryKey) return;
        
        const samples = industryData[currentLightboxData.industryKey].samples;
        let newIndex = currentLightboxData.sampleIndex + direction;
        if (newIndex < 0) newIndex = samples.length - 1;
        if (newIndex >= samples.length) newIndex = 0;
        
        const sample = samples[newIndex];
        
        // Update lightbox details
        openLightbox(sample.src, sample.label[currentLang], sample.analysisKey || currentLightboxData.industryKey, false, currentLightboxData.industryKey, newIndex);
        
        // If zoom is active, update zoomed image src
        if (zoomOverlay && !zoomOverlay.classList.contains('hidden')) {
            zoomedImage.src = sample.src;
            zoomedImage.alt = sample.label[currentLang];
            resetZoom();
        }
    }

    // Mouse Wheel Zoom
    if (zoomOverlay) {
        zoomOverlay.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.15 : 0.15;
            const newScale = Math.min(Math.max(1, zoomScale + delta), 4);
            if (newScale !== zoomScale) {
                zoomScale = newScale;
                if (zoomScale === 1) {
                    translateX = 0;
                    translateY = 0;
                }
                updateZoomTransform();
            }
        }, { passive: false });
    }

    // Mouse Drag to Pan
    if (zoomOverlay) {
        zoomOverlay.addEventListener('mousedown', (e) => {
            if (zoomScale > 1 && e.button === 0) {
                if (e.target.closest('#zoom-prev') || e.target.closest('#zoom-next') || e.target.closest('#zoom-close')) return;
                
                isDragging = true;
                startX = e.clientX - translateX;
                startY = e.clientY - translateY;
                if (zoomedImage) zoomedImage.style.cursor = 'grabbing';
            }
        });

        zoomOverlay.addEventListener('mousemove', (e) => {
            if (isDragging) {
                e.preventDefault();
                translateX = e.clientX - startX;
                translateY = e.clientY - startY;
                updateZoomTransform();
            }
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
            if (zoomedImage) {
                zoomedImage.style.cursor = zoomScale > 1 ? 'zoom-out' : 'zoom-in';
            }
        });
    }

    // Touch Gesture: Pinch-to-zoom & Swipe/Drag to Pan
    if (zoomOverlay) {
        zoomOverlay.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                touchStartDist = getTouchDist(e);
                touchStartScale = zoomScale;
            } else if (e.touches.length === 1) {
                isDragging = true;
                startX = e.touches[0].clientX - translateX;
                startY = e.touches[0].clientY - translateY;
            }
        });

        zoomOverlay.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2) {
                e.preventDefault();
                const dist = getTouchDist(e);
                const factor = dist / touchStartDist;
                zoomScale = Math.min(Math.max(1, touchStartScale * factor), 4);
                updateZoomTransform();
            } else if (e.touches.length === 1 && isDragging) {
                e.preventDefault();
                translateX = e.touches[0].clientX - startX;
                translateY = e.touches[0].clientY - startY;
                updateZoomTransform();
            }
        }, { passive: false });

        zoomOverlay.addEventListener('touchend', () => {
            isDragging = false;
        });
    }

    function getTouchDist(e) {
        return Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
    }

    // Attach event listeners for zoom modal and navigation buttons
    if (lightboxImage) {
        lightboxImage.addEventListener('click', openZoomOverlay);
    }
    if (lightboxZoomTrigger) {
        lightboxZoomTrigger.addEventListener('click', openZoomOverlay);
    }
    if (zoomCloseBtn) {
        zoomCloseBtn.addEventListener('click', closeZoomOverlay);
    }
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            zoomScale = Math.min(zoomScale + 0.5, 4);
            updateZoomTransform();
        });
    }
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            zoomScale = Math.max(zoomScale - 0.5, 1);
            if (zoomScale === 1) {
                translateX = 0;
                translateY = 0;
            }
            updateZoomTransform();
        });
    }
    if (zoomOverlay) {
        zoomOverlay.addEventListener('click', (e) => {
            if (e.target === zoomOverlay) {
                closeZoomOverlay();
            }
        });
    }
    if (zoomedImage) {
        zoomedImage.addEventListener('click', toggleZoomScale);
    }

    // Lightbox Nav triggers
    if (btnLightboxPrev) {
        btnLightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            handlePrevNext(-1);
        });
    }
    if (btnLightboxNext) {
        btnLightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            handlePrevNext(1);
        });
    }

    // Zoom Nav triggers
    if (btnZoomPrev) {
        btnZoomPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            handlePrevNext(-1);
        });
    }
    if (btnZoomNext) {
        btnZoomNext.addEventListener('click', (e) => {
            e.stopPropagation();
            handlePrevNext(1);
        });
    }

    // Keyboard support: Escape closes zoom/lightbox, Arrows navigate
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (zoomOverlay && !zoomOverlay.classList.contains('hidden')) {
                closeZoomOverlay();
            } else {
                closeLightbox();
            }
        } else if (e.key === 'ArrowLeft') {
            if ((lightboxModal && !lightboxModal.classList.contains('hidden')) || 
                (zoomOverlay && !zoomOverlay.classList.contains('hidden'))) {
                handlePrevNext(-1);
            }
        } else if (e.key === 'ArrowRight') {
            if ((lightboxModal && !lightboxModal.classList.contains('hidden')) || 
                (zoomOverlay && !zoomOverlay.classList.contains('hidden'))) {
                handlePrevNext(1);
            }
        }
    });

    // Magnifying Glass Lens interactive feature
    const lens = document.createElement('div');
    lens.id = 'lightbox-magnifier-lens';
    lens.className = 'magnifier-lens hidden';
    const imgWrapper = document.querySelector('.lightbox-img-wrapper');
    if (imgWrapper) {
        imgWrapper.appendChild(lens);
        const mainImg = document.getElementById('lightbox-image');
        
        mainImg.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768 && mainImg.src) {
                lens.classList.remove('hidden');
                lens.style.backgroundImage = `url('${mainImg.src}')`;
            }
        });
        
        mainImg.addEventListener('mouseleave', () => {
            lens.classList.add('hidden');
        });
        
        mainImg.addEventListener('mousemove', (e) => {
            if (lens.classList.contains('hidden')) return;
            
            const rect = mainImg.getBoundingClientRect();
            const wrapperRect = imgWrapper.getBoundingClientRect();
            
            // Mouse coordinates relative to target image
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Stop lens if cursor goes outside image boundary
            if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
                lens.classList.add('hidden');
                return;
            }
            
            // Positioning lens centered on cursor relative to wrapper
            const posX = e.clientX - wrapperRect.left - (lens.offsetWidth / 2);
            const posY = e.clientY - wrapperRect.top - (lens.offsetHeight / 2);
            
            lens.style.left = `${posX}px`;
            lens.style.top = `${posY}px`;
            
            // Calculate scale and position inside lens
            const zoom = 2.5;
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            
            lens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
            lens.style.backgroundPosition = `${percentX}% ${percentY}%`;
        });
    }

    // Initialize Language settings on page load
    setLanguage(currentLang);
});

