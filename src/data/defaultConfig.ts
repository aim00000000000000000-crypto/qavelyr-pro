import { StudioConfig } from '../types/studio';

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  brandName: 'Qavelyr AI Studio',
  tagline: {
    en: 'Create Smarter. Grow Faster.',
    ar: 'ابتكر بذكاء. انمُ بشكل أسرع.',
  },
  aiProvider: {
    mode: 'local-only',
    providerLabel: 'Local Rule & Template Engine',
    endpointUrl: '',
    modelHint: 'Optional serverless endpoint (e.g. /.netlify/functions/ai-generate)',
  },
  tools: {
    'business-name': {
      id: 'business-name',
      category: 'naming',
      enabled: true,
      featured: true,
      name: {
        en: 'Business Name Generator',
        ar: 'مولّد أسماء المشاريع',
      },
      description: {
        en: 'Combine roots, industry lexicons, and custom prefix/suffix rules to brainstorm brand names and domain patterns.',
        ar: 'ادمج الجذور اللغوية ومفردات مجالك وقواعد البوادئ واللواحق لتوليد أسماء علامات تجارية ومقترحات نطاقات.',
      },
      customPrefixes: ['Nova', 'Velo', 'Qav', 'Peak', 'Pure'],
      customSuffixes: ['Lab', 'Flow', 'Craft', 'Studio', 'Nest'],
      customCtas: {
        en: ['Verify registrar availability before registering'],
        ar: ['تحقق من توفر النطاق لدى مسجّل النطاقات قبل الحجز'],
      },
    },
    'product-description': {
      id: 'product-description',
      category: 'copywriting',
      enabled: true,
      featured: true,
      name: {
        en: 'Product Description Generator',
        ar: 'مولّد أوصاف المنتجات',
      },
      description: {
        en: 'Structure product copy using proven AIDA, PAS, or feature-to-benefit templates tailored for online stores.',
        ar: 'صُغ أوصاف المنتجات باستخدام قوالب AIDA وPAS وتحويل المزايا إلى فوائد واضحة للمتاجر الإلكترونية.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: [
          'Order today with fast shipping and clear support.',
          'Add to your daily workflow and feel the difference.',
        ],
        ar: [
          'اطلبه اليوم مع شحن سريع ودعم واضح.',
          'أضفه إلى روتينك اليومي ولاحظ الفرق من الاستخدام الأول.',
        ],
      },
    },
    'social-caption': {
      id: 'social-caption',
      category: 'social',
      enabled: true,
      featured: true,
      name: {
        en: 'Social Media Caption Generator',
        ar: 'مولّد نصوص منصات التواصل',
      },
      description: {
        en: 'Draft platform-ready captions with customizable hooks, pacing, emoji density, and live character counters.',
        ar: 'اكتب منشورات جاهزة لكل منصة مع جمل افتتاحية مخصصة وإيقاع قراءة واضح وعدّاد أحرف فوري.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: [
          'Save this post for your next launch.',
          'Share your thoughts in the comments below.',
        ],
        ar: [
          'احفظ هذا المنشور للرجوع إليه في إطلاقك القادم.',
          'شاركنا رأيك وتجربتك في التعليقات.',
        ],
      },
    },
    'hashtag-generator': {
      id: 'hashtag-generator',
      category: 'social',
      enabled: true,
      featured: false,
      name: {
        en: 'Hashtag Generator',
        ar: 'مولّد الوسوم (الهاشتاغات)',
      },
      description: {
        en: 'Organize broad discovery, mid-tier relevance, and long-tail niche hashtags with instant tier-by-tier copy.',
        ar: 'نظّم الوسوم بين الوسوم الواسعة والمتوسطة والمتخصصة مع إمكانية نسخ كل فئة بضغطة واحدة.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: [],
        ar: [],
      },
    },
    'content-planner': {
      id: 'content-planner',
      category: 'planning',
      enabled: true,
      featured: true,
      name: {
        en: 'Monthly Content Planner',
        ar: 'مخطط المحتوى الشهري',
      },
      description: {
        en: 'Build a full 4-week editorial calendar across your content pillars and export directly to CSV or Markdown.',
        ar: 'أنشئ جدول نشر متكامل لأربعة أسابيع عبر ركائز المحتوى الخاصة بك مع التصدير المباشر بصيغة CSV أو Markdown.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: [
          'Reply with your biggest question on this topic.',
          'Bookmark this checklist for your weekly review.',
        ],
        ar: [
          'أخبرنا بأهم سؤال لديك حول هذا الموضوع.',
          'احفظ هذه القائمة لمراجعتها الأسبوعية.',
        ],
      },
    },
    'ad-headline': {
      id: 'ad-headline',
      category: 'copywriting',
      enabled: true,
      featured: false,
      name: {
        en: 'Advertising Headline Generator',
        ar: 'مولّد عناوين الإعلانات',
      },
      description: {
        en: 'Produce direct-response ad headlines and primary copy variations with strict character-limit checks.',
        ar: 'أنشئ عناوين إعلانية ونصوصاً أساسية وفق زوايا تسويقية متعددة مع فحص دقيق لحدود الأحرف.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: ['Start Free Today', 'Explore the Collection', 'Get Instant Access'],
        ar: ['ابدأ مجاناً اليوم', 'استكشف المجموعة الآن', 'احصل على نسختك فوراً'],
      },
    },
    'video-script': {
      id: 'video-script',
      category: 'planning',
      enabled: true,
      featured: false,
      name: {
        en: 'Video Script Template Generator',
        ar: 'مولّد قوالب نصوص الفيديو',
      },
      description: {
        en: 'Generate time-coded video scripts with spoken narration, visual B-roll cues, and estimated speaking duration.',
        ar: 'أنشئ نصوص فيديو مقسّمة زمنياً تشمل النص المنطوق ومشاهد التصوير المقترحة والمدة التقديرية للإلقاء.',
      },
      customPrefixes: [],
      customSuffixes: [],
      customCtas: {
        en: ['Follow for part two and check the link in bio.'],
        ar: ['تابع الحساب للجزء الثاني وتفقد الرابط في الوصف.'],
      },
    },
  },
  packs: [
    {
      id: 'starter-bilingual-kit',
      title: {
        en: 'Bilingual Launch Copy Kit (Sample Pack)',
        ar: 'حزمة نصوص الإطلاق ثنائية اللغة (عينة مجانية)',
      },
      subtitle: {
        en: 'Free Downloadable Reference · Markdown & CSV',
        ar: 'ملف مرجعي قابل للتنزيل مجاناً · Markdown وCSV',
      },
      description: {
        en: 'A ready-to-use local starter bundle containing product page blueprints, 15 landing page headline formulas, and a blank editorial calendar template you can download immediately.',
        ar: 'حزمة بداية عملية قابلة للتنزيل الفوري تتضمن قوالب صفحات المنتجات و15 صيغة لعناوين الصفحات الرئيسية وقالب جدول محتوى جاهز.',
      },
      formatLabel: {
        en: 'Instant .MD Download',
        ar: 'تنزيل فوري بصيغة .MD',
      },
      itemsCount: 25,
      monetizationModel: 'free-sample',
      priceLabel: {
        en: 'Free',
        ar: 'مجاني',
      },
      status: 'template-preview',
      externalUrl: '',
      includedTemplates: {
        en: [
          '10 Bilingual Product Page Blueprints',
          '15 Landing Hero Headline Formulas',
          'Monthly Editorial Calendar Structure',
        ],
        ar: [
          '10 هياكل جاهزة لصفحات المنتجات بالعربية والإنجليزية',
          '15 صيغة مجرّبة لعناوين الصفحات الرئيسية',
          'هيكل عملي لجدول النشر الشهري',
        ],
      },
      sampleContent: {
        en: `# Qavelyr AI Studio – Bilingual Launch Copy Kit (Free Starter Pack)

## 1. Product Page Structure (AIDA)
- Headline: [Outcome] without [Common Friction]
- Subheadline: Built for [Target Audience] who want [Primary Benefit].
- 3 Proof Bullets:
  1. [Feature] -> so you can [Measurable Result]
  2. [Feature] -> saving [Time/Effort] every week
  3. [Feature] -> designed for [Specific Use Case]
- Honest CTA: Explore Details / Start Using Today

## 2. Landing Hero Headline Formulas
1. Get [Outcome] in [Timeframe] with [Product/Method]
2. Stop [Pain Point]. Switch to [Solution].
3. Everything [Audience] needs to [Core Goal] — in one place.
4. Simple [Category] built for [Specific Niche].

## 3. Monthly Content Cadence (4 Pillars)
- Week 1: Educational Breakdown + Common Mistake Fix
- Week 2: Product Walkthrough + Behind-the-Scenes Process
- Week 3: Customer/User Scenario + Comparison Guide
- Week 4: Checklist Download + Next-Month Preview
`,
        ar: `# استوديو كافيلير (Qavelyr AI Studio) – حزمة نصوص الإطلاق ثنائية اللغة (عينة مجانية)

## 1. هيكل صفحة المنتج (نموذج AIDA)
- العنوان الرئيسي: [النتيجة المطلوبة] بدون [العقبة الشائعة]
- العنوان الفرعي: مصمم خصيصاً لـ [الجمهور المستهدف] الباحثين عن [الفائدة الأساسية].
- 3 نقاط تحويل المزايا إلى فوائد:
  1. [الميزة] ← لتتمكن من [النتيجة العملية]
  2. [الميزة] ← مما يوفر [الوقت أو الجهد] أسبوعياً
  3. [الميزة] ← مناسب لـ [حالة الاستخدام المحددة]
- دعوة لاتخاذ إجراء: استكشف التفاصيل / ابدأ الاستخدام اليوم

## 2. صيغ عناوين الصفحات الرئيسية
1. حقق [النتيجة] خلال [المدة] باستخدام [المنتج/المنهجية]
2. توقف عن [المشكلة اليومية]. انتقل إلى [الحل العملي].
3. كل ما يحتاجه [الجمهور] لتحقيق [الهدف الأساسي] في مكان واحد.

## 3. وتيرة المحتوى الشهرية (4 ركائز)
- الأسبوع 1: شرح تعليمي + تصحيح خطأ شائع
- الأسبوع 2: استعراض عملي للمنتج + كواليس العمل
- الأسبوع 3: سيناريو استخدام واقعي + دليل مقارنة
- الأسبوع 4: قائمة تحقق جاهزة + نظرة على الشهر القادم
`,
      },
    },
    {
      id: 'ecommerce-growth-pack',
      title: {
        en: 'E-Commerce Conversion & Ad Copy Pack',
        ar: 'حزمة نصوص المتاجر الإلكترونية والإعلانات',
      },
      subtitle: {
        en: 'One-Time Digital Pack Architecture · Configurable Link',
        ar: 'منتج رقمي يُشترى مرة واحدة · رابط خارجي قابل للتهيئة',
      },
      description: {
        en: 'Designed for store owners: 60 modular product description blocks, 45 Meta & Google ad angles, and seasonal campaign planners ready to connect to your external checkout page.',
        ar: 'مصممة لأصحاب المتاجر: 60 قالب وصف منتجات مرن، و45 زاوية إعلانية لمنصات Meta وGoogle، ومخططات حملات موسمية جاهزة للربط مع رابط الدفع الخارجي.',
      },
      formatLabel: {
        en: 'Notion + CSV + Markdown',
        ar: 'Notion + CSV + Markdown',
      },
      itemsCount: 105,
      monetizationModel: 'one-time',
      priceLabel: {
        en: 'One-Time Pack (Configure Link in Admin)',
        ar: 'شراء لمرة واحدة (اضبط الرابط من الإدارة)',
      },
      status: 'coming-soon',
      externalUrl: '',
      includedTemplates: {
        en: [
          '60 Modular Storefront Copy Blocks',
          '45 Direct-Response Ad Angles (EN & AR)',
          'Seasonal Launch & Discount Email Sequences',
        ],
        ar: [
          '60 قالباً معيارياً لأوصاف المتاجر',
          '45 زاوية إعلانية مباشرة (عربي وإنجليزي)',
          'تسلسلات رسائل الإطلاق والعروض الموسمية',
        ],
      },
      sampleContent: {
        en: 'Configure your Gumroad, Payhip, or Lemon Squeezy URL in the Admin panel to activate external checkout for this pack.',
        ar: 'أضف رابط Gumroad أو Payhip أو Lemon Squeezy من لوحة الإدارة لتفعيل رابط الشراء الخارجي لهذه الحزمة.',
      },
    },
    {
      id: 'creator-calendar-vault',
      title: {
        en: '90-Day Creator & Short-Video Script Vault',
        ar: 'مكتبة 90 يوماً لصنّاع المحتوى ونصوص الفيديو',
      },
      subtitle: {
        en: 'One-Time Pack or Future Workspace Tier',
        ar: 'حزمة رقمية أو باقة مستقبلية متقدمة',
      },
      description: {
        en: 'A structured 90-day short-form video hook library, B-roll shot lists, and multi-platform repurposing workflows for solo creators and small agencies.',
        ar: 'مكتبة منظمة تغطي 90 يوماً من جمل الخطاف للفيديو القصير، وقوائم لقطات التصوير، وتدفقات إعادة تدوير المحتوى عبر المنصات.',
      },
      formatLabel: {
        en: 'CSV + Script Workbook',
        ar: 'CSV + كتيّب نصوص',
      },
      itemsCount: 90,
      monetizationModel: 'subscription-roadmap',
      priceLabel: {
        en: 'Future Pro Tier / Pack',
        ar: 'مخطط مستقبلاً (اشتراك أو حزمة)',
      },
      status: 'coming-soon',
      externalUrl: '',
      includedTemplates: {
        en: [
          '90 Short-Video Opening Hooks (EN & AR)',
          '30 Storyboard Shot Lists',
          'Cross-Platform Repurposing Matrix',
        ],
        ar: [
          '90 جملة افتتاحية للفيديو القصير (عربي وإنجليزي)',
          '30 قائمة مشاهد ولقطات B-Roll',
          'مصفوفة إعادة توزيع المحتوى عبر المنصات',
        ],
      },
      sampleContent: {
        en: 'Prepared slot for future subscription workspace or downloadable bundle once your audience validates demand.',
        ar: 'مساحة مجهزة لخطة اشتراك مستقبلية أو حزمة قابلة للتنزيل بعد التحقق من طلب الجمهور.',
      },
    },
  ],
};
