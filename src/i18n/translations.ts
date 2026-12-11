import { Locale, ToolCategory } from '../types/studio';

export interface Translations {
  nav: {
    overview: string;
    tools: string;
    resources: string;
    admin: string;
    deploy: string;
    openStudio: string;
    switchLang: string;
  };
  common: {
    freeLocalTool: string;
    optionalAiLabel: string;
    localEngineNote: string;
    copy: string;
    copied: string;
    regenerate: string;
    downloadTxt: string;
    downloadMd: string;
    downloadCsv: string;
    generate: string;
    resetDefaults: string;
    searchPlaceholder: string;
    allCategories: string;
    featured: string;
    noToolsFound: string;
    clearFilters: string;
    characters: string;
    words: string;
    estimatedDuration: string;
    outputPlaceholderTitle: string;
    outputPlaceholderBody: string;
    customRulesLabel: string;
    outputLanguage: string;
    english: string;
    arabic: string;
    honestyNotice: string;
  };
  categories: Record<ToolCategory, string>;
  overview: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    architectureTitle: string;
    architectureLead: string;
    pillar1Title: string;
    pillar1Body: string;
    pillar2Title: string;
    pillar2Body: string;
    pillar3Title: string;
    pillar3Body: string;
    toolsSectionTitle: string;
    toolsSectionSubtitle: string;
    openTool: string;
    roadmapTitle: string;
    roadmapSubtitle: string;
  };
  toolsWorkspace: {
    title: string;
    subtitle: string;
    toolListHeading: string;
    inputHeading: string;
    outputHeading: string;
    engineBadgeLocal: string;
    engineBadgeRemote: string;
    customPrefixHint: string;
    customSuffixHint: string;
  };
  resources: {
    title: string;
    subtitle: string;
    honestyBanner: string;
    downloadSample: string;
    openExternalLink: string;
    notConfiguredYet: string;
    includedHeading: string;
    tiersTitle: string;
    tiersSubtitle: string;
    tierFreeTitle: string;
    tierFreeAudience: string;
    tierFreePrice: string;
    tierFreeItems: string[];
    tierPacksTitle: string;
    tierPacksAudience: string;
    tierPacksPrice: string;
    tierPacksItems: string[];
    tierFutureTitle: string;
    tierFutureAudience: string;
    tierFuturePrice: string;
    tierFutureItems: string[];
  };
  admin: {
    title: string;
    subtitle: string;
    savedNotice: string;
    exportConfig: string;
    importConfig: string;
    resetConfig: string;
    tabTools: string;
    tabPacks: string;
    tabAi: string;
    toolEnabled: string;
    toolFeatured: string;
    toolNameEn: string;
    toolNameAr: string;
    toolDescEn: string;
    toolDescAr: string;
    prefixesLabel: string;
    suffixesLabel: string;
    packTitleEn: string;
    packTitleAr: string;
    packExternalUrl: string;
    packStatus: string;
    aiModeLabel: string;
    aiModeLocal: string;
    aiModeProxy: string;
    aiEndpointLabel: string;
    aiProviderLabel: string;
    aiSecurityWarning: string;
    addPack: string;
    deletePack: string;
  };
  deploy: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
    step4Title: string;
    step4Body: string;
    seoHeading: string;
    seoBody: string;
    checklistItems: string[];
  };
  footer: {
    tagline: string;
    zeroBudgetNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    nav: {
      overview: 'Overview',
      tools: 'Tools',
      resources: 'Resources',
      admin: 'Admin',
      deploy: 'Deploy Guide',
      openStudio: 'Open Studio',
      switchLang: 'العربية',
    },
    common: {
      freeLocalTool: 'Free Local Tool',
      optionalAiLabel: 'Optional Serverless AI Hook',
      localEngineNote:
        'Generated locally in your browser using deterministic templates and customizable rules. Zero API cost and no data leaves your device.',
      copy: 'Copy',
      copied: 'Copied',
      regenerate: 'Regenerate',
      downloadTxt: 'Download .TXT',
      downloadMd: 'Download .MD',
      downloadCsv: 'Download .CSV',
      generate: 'Generate Output',
      resetDefaults: 'Reset Form',
      searchPlaceholder: 'Search tools by name or purpose...',
      allCategories: 'All Tools',
      featured: 'Core',
      noToolsFound: 'No tools match your search query.',
      clearFilters: 'Clear filters',
      characters: 'chars',
      words: 'words',
      estimatedDuration: 'est. read',
      outputPlaceholderTitle: 'Ready to generate structured copy',
      outputPlaceholderBody:
        'Adjust your inputs and click Generate Output to assemble tailored templates immediately in your browser.',
      customRulesLabel: 'Custom Rules & Overrides',
      outputLanguage: 'Output Language',
      english: 'English',
      arabic: 'Arabic (العربية)',
      honestyNotice:
        'Honest local engine: These tools run rule-based templates locally without pretending to call a paid LLM.',
    },
    categories: {
      naming: 'Naming & Brand',
      copywriting: 'Copywriting',
      social: 'Social & Growth',
      planning: 'Planning & Video',
    },
    overview: {
      kicker: 'Zero-Budget Creator & Marketing Studio · English & Arabic',
      heroTitle: 'Create Smarter. Grow Faster.',
      heroSubtitle:
        'Seven fast, free content and marketing generators built with transparent local templates and customizable rules. No subscriptions, no credit card, and ready for free static hosting.',
      primaryCta: 'Launch Free Tools',
      secondaryCta: 'View Resource Packs',
      architectureTitle: 'Built for zero upfront cost and real utility',
      architectureLead:
        'Every workflow in Qavelyr AI Studio runs cleanly in the browser today, while preparing a clean structure for digital packs and optional free-tier APIs later.',
      pillar1Title: '01. Transparent Local Generation',
      pillar1Body:
        'Instead of fake AI claims, each tool combines structured copywriting frameworks (AIDA, PAS, time-coded video beats) with bilingual lexicons and your own custom rules.',
      pillar2Title: '02. Bilingual English & Arabic RTL',
      pillar2Body:
        'Switch the entire interface and generator outputs seamlessly between left-to-right English and right-to-left Arabic with tailored grammar and cultural phrasing.',
      pillar3Title: '03. Ready for GitHub & Netlify',
      pillar3Body:
        'Static build output, clean SEO metadata, sitemap.xml, robots.txt, and a built-in Admin config exporter let you publish and update on free Netlify hosting in minutes.',
      toolsSectionTitle: 'Seven Free Local Tools',
      toolsSectionSubtitle:
        'Search by category or launch any generator directly. Every tool includes Copy, Regenerate, and Download actions.',
      openTool: 'Open Tool',
      roadmapTitle: 'Prepared Monetization Architecture',
      roadmapSubtitle:
        'No fake checkout forms or fabricated metrics. Connect real external links for digital packs whenever you are ready.',
    },
    toolsWorkspace: {
      title: 'Studio Workspace',
      subtitle: 'Select a generator, customize inputs and rules, then copy or export your results.',
      toolListHeading: 'Available Tools',
      inputHeading: 'Configuration & Inputs',
      outputHeading: 'Generated Output',
      engineBadgeLocal: 'Local Template Engine · Active',
      engineBadgeRemote: 'Optional Serverless AI · Configured',
      customPrefixHint: 'Optional prefix override',
      customSuffixHint: 'Optional suffix override',
    },
    resources: {
      title: 'Resource Packs & Monetization Architecture',
      subtitle:
        'Download the included free starter kit today, or configure external links for paid downloadable packs and future tiers.',
      honestyBanner:
        'Transparency notice: No payment processor is wired inside this static site. Free sample packs download directly as local files; paid packs open external checkout URLs that you configure in the Admin panel.',
      downloadSample: 'Download Sample Pack (.MD)',
      openExternalLink: 'Open Pack Link',
      notConfiguredYet: 'External link not configured yet (set in Admin)',
      includedHeading: 'Included in this pack',
      tiersTitle: 'Platform Tier Architecture',
      tiersSubtitle: 'Designed for zero-budget launch today and gradual digital product growth.',
      tierFreeTitle: 'Free Local Studio',
      tierFreeAudience: 'Active right now for every visitor',
      tierFreePrice: '$0 forever',
      tierFreeItems: [
        'All 7 local content & marketing generators',
        'Full English & Arabic RTL support',
        'Copy, Regenerate, TXT / MD / CSV export',
        'Zero login or credit card required',
      ],
      tierPacksTitle: 'Downloadable Content Packs',
      tierPacksAudience: 'One-time digital downloads via external checkout',
      tierPacksPrice: 'Configurable per pack',
      tierPacksItems: [
        'Link directly to Gumroad, Payhip, or Lemon Squeezy',
        'Manage titles, descriptions, and URLs in Admin',
        'Export updated config JSON straight to GitHub',
        'No server or payment database fees',
      ],
      tierFutureTitle: 'Optional AI & Pro Workspace',
      tierFutureAudience: 'Roadmap when free API quota or revenue exists',
      tierFuturePrice: 'Roadmap (not active)',
      tierFutureItems: [
        'Connect serverless AI endpoint without exposing keys',
        'Keep local template tools working as instant fallback',
        'Add user accounts only when justified by demand',
        'Zero upfront subscription liabilities',
      ],
    },
    admin: {
      title: 'Studio Configuration & Admin',
      subtitle:
        'Edit tool descriptions, custom template rules, resource packs, and optional AI endpoint settings. Stored locally in your browser with JSON export for GitHub.',
      savedNotice: 'Changes saved automatically to browser storage.',
      exportConfig: 'Download Config JSON',
      importConfig: 'Import Config JSON',
      resetConfig: 'Restore Factory Defaults',
      tabTools: 'Tools & Templates',
      tabPacks: 'Resource Packs',
      tabAi: 'Optional AI Interface',
      toolEnabled: 'Tool Enabled',
      toolFeatured: 'Featured on Overview',
      toolNameEn: 'Title (English)',
      toolNameAr: 'Title (Arabic)',
      toolDescEn: 'Description (English)',
      toolDescAr: 'Description (Arabic)',
      prefixesLabel: 'Custom Prefixes (comma separated)',
      suffixesLabel: 'Custom Suffixes (comma separated)',
      packTitleEn: 'Pack Title (English)',
      packTitleAr: 'Pack Title (Arabic)',
      packExternalUrl: 'External Checkout / Download URL',
      packStatus: 'Display Status',
      aiModeLabel: 'Generation Engine Mode',
      aiModeLocal: 'Local Template Engine Only (Zero-Budget Default)',
      aiModeProxy: 'Optional Serverless AI Endpoint (with Local Fallback)',
      aiEndpointLabel: 'Serverless Proxy Endpoint URL',
      aiProviderLabel: 'Provider Display Name',
      aiSecurityWarning:
        'Security rule: Never paste secret API keys into frontend settings or browser code. Point this URL only to a serverless function (such as /.netlify/functions/ai-generate) that reads keys from server environment variables.',
      addPack: 'Add Resource Pack',
      deletePack: 'Remove Pack',
    },
    deploy: {
      title: 'GitHub & Netlify Deployment Guide',
      subtitle:
        'Publish Qavelyr AI Studio at zero cost using GitHub and Netlify free static hosting.',
      step1Title: '01. Push Project to GitHub',
      step1Body:
        'Initialize a Git repository, commit all files including netlify.toml, public/robots.txt, and public/sitemap.xml, and push to a free public or private GitHub repository.',
      step2Title: '02. Connect Repository to Netlify',
      step2Body:
        'Sign in to Netlify (free Starter plan), choose "Add new site" -> "Import an existing project", and select your GitHub repository. Netlify automatically reads netlify.toml.',
      step3Title: '03. Verify Build Settings',
      step3Body:
        'Confirm Build Command is "npm run build" and Publish Directory is "dist". No environment variables are required for the local template tools.',
      step4Title: '04. Optional Future Free AI Quota',
      step4Body:
        'When you later wish to connect an AI API with a free quota, add a Netlify Function at netlify/functions/ai-generate.mjs, store your key in Netlify Environment Variables, and enter the endpoint path in Admin.',
      seoHeading: 'Built-In SEO & Static Optimization',
      seoBody:
        'After deploying to your Netlify domain, update the URLs in public/sitemap.xml to match your live domain and submit the sitemap in Google Search Console.',
      checklistItems: [
        'Build command: npm run build',
        'Publish directory: dist',
        'SPA fallback routing enabled via netlify.toml and public/_redirects',
        'Zero paid databases or external runtime dependencies',
      ],
    },
    footer: {
      tagline: 'Create Smarter. Grow Faster.',
      zeroBudgetNote: 'Zero-budget static architecture · Local template generators · English & Arabic RTL',
      copyright: 'Qavelyr AI Studio. Built for zero-cost deployment.',
    },
  },
  ar: {
    nav: {
      overview: 'الرئيسية',
      tools: 'الأدوات',
      resources: 'الموارد',
      admin: 'الإدارة',
      deploy: 'دليل النشر',
      openStudio: 'افتح الاستوديو',
      switchLang: 'English',
    },
    common: {
      freeLocalTool: 'أداة محلية مجانية',
      optionalAiLabel: 'واجهة ذكاء اصطناعي اختيارية',
      localEngineNote:
        'يتم التوليد محلياً داخل متصفحك عبر قوالب منظمة وقواعد قابلة للتخصيص. بدون تكلفة API وبدون إرسال بياناتك لخوادم خارجية.',
      copy: 'نسخ',
      copied: 'تم النسخ',
      regenerate: 'إعادة التوليد',
      downloadTxt: 'تنزيل .TXT',
      downloadMd: 'تنزيل .MD',
      downloadCsv: 'تنزيل .CSV',
      generate: 'توليد النتائج',
      resetDefaults: 'إعادة تعيين النموذج',
      searchPlaceholder: 'ابحث عن أداة بالاسم أو الوظيفة...',
      allCategories: 'جميع الأدوات',
      featured: 'أساسية',
      noToolsFound: 'لا توجد أدوات مطابقة لبحثك.',
      clearFilters: 'مسح الفلاتر',
      characters: 'حرف',
      words: 'كلمة',
      estimatedDuration: 'مدة القراءة',
      outputPlaceholderTitle: 'جاهز لتوليد نصوص منظمة',
      outputPlaceholderBody:
        'اضبط المدخلات واضغط على توليد النتائج لإنشاء مسودات جاهزة فوراً داخل المتصفح.',
      customRulesLabel: 'قواعد وتخصيصات إضافية',
      outputLanguage: 'لغة المخرجات',
      english: 'الإنجليزية (English)',
      arabic: 'العربية',
      honestyNotice:
        'محرك محلي صادق: تعتمد هذه الأدوات على قوالب وقواعد برمجية محلية ولا تدّعي استخدام نماذج ذكاء اصطناعي مدفوعة.',
    },
    categories: {
      naming: 'التسمية والهوية',
      copywriting: 'كتابة الإعلانات والأوصاف',
      social: 'التواصل والنمو',
      planning: 'التخطيط والفيديو',
    },
    overview: {
      kicker: 'استوديو محتوى وتسويق بميزانية صفرية · عربي وإنجليزي',
      heroTitle: 'ابتكر بذكاء. انمُ بشكل أسرع.',
      heroSubtitle:
        'سبع أدوات سريعة ومجانية لصناعة المحتوى والتسويق مبنية على قوالب محلية شفافة وقواعد قابلة للتخصيص. بدون اشتراكات أو بطاقة ائتمان، وجاهزة للاستضافة المجانية.',
      primaryCta: 'افتح الأدوات المجانية',
      secondaryCta: 'استعرض حزم الموارد',
      architectureTitle: 'مصمم للانطلاق بدون تكلفة وبفائدة حقيقية',
      architectureLead:
        'تعمل جميع مسارات العمل في استوديو كافيلير محلياً في المتصفح اليوم، مع بنية جاهزة لإضافة حزم رقمية أو ربط واجهات API مجانية مستقبلاً.',
      pillar1Title: '01. توليد محلي شفاف وموثوق',
      pillar1Body:
        'بعيداً عن الوعود الوهمية، تجمع كل أداة بين أطر الكتابة التسويقية المعتمدة (AIDA وPAS وهيكل الفيديو الزمني) وقواميس ثنائية اللغة وقواعدك الخاصة.',
      pillar2Title: '02. دعم كامل للعربية RTL والإنجليزية',
      pillar2Body:
        'بدّل الواجهة ومخرجات الأدوات بسلاسة بين العربية من اليمين إلى اليسار والإنجليزية بصياغات طبيعية ومناسبة لكل لغة.',
      pillar3Title: '03. جاهز للنشر عبر GitHub وNetlify',
      pillar3Body:
        'مخرجات ثابتة سريعة التحميل، وبيانات SEO متكاملة، وملفات sitemap.xml وrobots.txt، مع تصدير إعدادات الإدارة بصيغة JSON لرفعها مباشرة إلى GitHub.',
      toolsSectionTitle: 'سبع أدوات محلية مجانية',
      toolsSectionSubtitle:
        'ابحث حسب التصنيف أو افتح أي أداة مباشرة. تشمل كل أداة أزرار النسخ وإعادة التوليد والتنزيل.',
      openTool: 'فتح الأداة',
      roadmapTitle: 'بنية تحقيق الدخل المستقبلية',
      roadmapSubtitle:
        'بدون نماذج دفع وهمية أو أرقام مختلقة. اربط روابط الشراء الخارجية لحزمك الرقمية وقتما تكون جاهزاً.',
    },
    toolsWorkspace: {
      title: 'مساحة عمل الاستوديو',
      subtitle: 'اختر الأداة، واضبط المدخلات والقواعد، ثم انسخ النتائج أو صدّرها مباشرة.',
      toolListHeading: 'الأدوات المتاحة',
      inputHeading: 'الإعدادات والمدخلات',
      outputHeading: 'المخرجات المولّدة',
      engineBadgeLocal: 'محرك القوالب المحلي · نشط',
      engineBadgeRemote: 'نقطة نهاية ذكاء اصطناعي اختيارية · مهيأة',
      customPrefixHint: 'بادئة مخصصة اختيارية',
      customSuffixHint: 'لاحقة مخصصة اختيارية',
    },
    resources: {
      title: 'حزم الموارد وبنية المنتجات الرقمية',
      subtitle:
        'حمّل حزمة البداية المجانية الآن، أو جهّز روابط خارجية لحزم القوالب المدفوعة والخطط المستقبلية.',
      honestyBanner:
        'تنويه الشفافية: لا يحتوي هذا الموقع الثابت على بوابة دفع مدمجة. الحزم التجريبية المجانية تُحمّل مباشرة كملفات محلية، والحزم المدفوعة تفتح روابط الدفع الخارجية التي تضبطها من لوحة الإدارة.',
      downloadSample: 'تنزيل الحزمة التجريبية (.MD)',
      openExternalLink: 'فتح رابط الحزمة',
      notConfiguredYet: 'لم يتم تعيين رابط خارجي بعد (اضبطه من الإدارة)',
      includedHeading: 'محتويات الحزمة',
      tiersTitle: 'هيكلة باقات المنصة',
      tiersSubtitle: 'مصممة للإطلاق بتكلفة صفرية اليوم والتوسع التدريجي بالمنتجات الرقمية.',
      tierFreeTitle: 'الاستوديو المحلي المجاني',
      tierFreeAudience: 'متاح ومفعّل الآن لجميع الزوار',
      tierFreePrice: 'مجاني دائماً ($0)',
      tierFreeItems: [
        'جميع أدوات المحتوى والتسويق السبع محلياً',
        'دعم كامل للغتين العربية RTL والإنجليزية',
        'نسخ وإعادة توليد وتصدير TXT / MD / CSV',
        'بدون تسجيل دخول أو بطاقة بنكية',
      ],
      tierPacksTitle: 'حزم القوالب القابلة للتنزيل',
      tierPacksAudience: 'مشتريات رقمية لمرة واحدة عبر رابط خارجي',
      tierPacksPrice: 'يُحدد لكل حزمة',
      tierPacksItems: [
        'اربط مباشرة مع Gumroad أو Payhip أو Lemon Squeezy',
        'تعديل العناوين والأوصاف والروابط من لوحة الإدارة',
        'تصدير ملف الإعدادات JSON لرفعه إلى GitHub',
        'بدون خوادم دفع أو قواعد بيانات مكلفة',
      ],
      tierFutureTitle: 'الذكاء الاصطناعي الاختياري والباقة المتقدمة',
      tierFutureAudience: 'خطة مستقبلية عند توفر حصة API مجانية أو عوائد',
      tierFuturePrice: 'مخطط مستقبلاً (غير مفعّل)',
      tierFutureItems: [
        'ربط دالة خادمية آمنة دون كشف المفاتيح في الواجهة',
        'استمرار عمل الأدوات المحلية كبديل فوري مضمون',
        'إضافة حسابات مستخدمين فقط عند وجود حاجة فعلية',
        'صفر التزامات شهرية مسبقة',
      ],
    },
    admin: {
      title: 'لوحة الإدارة وإعدادات الاستوديو',
      subtitle:
        'عدّل أوصاف الأدوات، وقواعد القوالب المخصصة، وحزم الموارد، وإعدادات واجهة الذكاء الاصطناعي الاختيارية. تُحفظ التعديلات في متصفحك مع إمكانية التصدير لـ GitHub.',
      savedNotice: 'يتم حفظ التعديلات تلقائياً في ذاكرة المتصفح.',
      exportConfig: 'تصدير الإعدادات JSON',
      importConfig: 'استيراد الإعدادات JSON',
      resetConfig: 'استعادة الإعدادات الافتراضية',
      tabTools: 'الأدوات والقوالب',
      tabPacks: 'حزم الموارد',
      tabAi: 'واجهة الذكاء الاصطناعي الاختيارية',
      toolEnabled: 'تفعيل الأداة',
      toolFeatured: 'عرض في الرئيسية',
      toolNameEn: 'العنوان (بالإنجليزية)',
      toolNameAr: 'العنوان (بالعربية)',
      toolDescEn: 'الوصف (بالإنجليزية)',
      toolDescAr: 'الوصف (بالعربية)',
      prefixesLabel: 'بوادئ مخصصة (مفصولة بفاصلة)',
      suffixesLabel: 'لواحق مخصصة (مفصولة بفاصلة)',
      packTitleEn: 'عنوان الحزمة (بالإنجليزية)',
      packTitleAr: 'عنوان الحزمة (بالعربية)',
      packExternalUrl: 'رابط الدفع أو التنزيل الخارجي',
      packStatus: 'حالة العرض',
      aiModeLabel: 'وضع محرك التوليد',
      aiModeLocal: 'محرك القوالب المحلي فقط (الوضع الصفري الافتراضي)',
      aiModeProxy: 'نقطة نهاية خادمية اختيارية (مع الرجوع التلقائي للمحلي)',
      aiEndpointLabel: 'رابط نقطة النهاية الخادمية',
      aiProviderLabel: 'اسم المزوّد المعروض',
      aiSecurityWarning:
        'قاعدة أمان: لا تضع مفاتيح API السرية في كود الواجهة أو إعدادات المتصفح أبداً. وجّه هذا الرابط فقط إلى دالة خادمية مثل /.netlify/functions/ai-generate تقرأ المفاتيح من متغيرات البيئة.',
      addPack: 'إضافة حزمة موارد',
      deletePack: 'حذف الحزمة',
    },
    deploy: {
      title: 'دليل النشر على GitHub وNetlify',
      subtitle: 'انشر Qavelyr AI Studio مجاناً بالكامل باستخدام GitHub وخطة Netlify المجانية.',
      step1Title: '01. ارفع المشروع إلى GitHub',
      step1Body:
        'أنشئ مستودع Git وارفع جميع الملفات بما في ذلك netlify.toml وpublic/robots.txt وpublic/sitemap.xml إلى مستودع GitHub مجاني.',
      step2Title: '02. اربط المستودع بمنصة Netlify',
      step2Body:
        'سجّل الدخول في Netlify، واختر Add new site ثم Import an existing project، وحدد مستودع GitHub الخاص بك ليقرأ إعدادات netlify.toml تلقائياً.',
      step3Title: '03. تحقق من إعدادات البناء',
      step3Body:
        'تأكد من أن أمر البناء هو npm run build ومجلد النشر هو dist. لا يلزم إضافة أي متغيرات بيئة لتشغيل الأدوات المحلية.',
      step4Title: '04. ربط حصة ذكاء اصطناعي مجانية مستقبلاً',
      step4Body:
        'عندما تتوفر لديك حصة API مجانية لاحقاً، أضف دالة في netlify/functions/ai-generate.mjs، وخزّن المفتاح في متغيرات بيئة Netlify، ثم أدخل مسار الدالة في لوحة الإدارة.',
      seoHeading: 'تحسين محركات البحث والأداء الثابت',
      seoBody:
        'بعد النشر على نطاقك في Netlify، حدّث الروابط داخل public/sitemap.xml لتطابق نطاقك الفعلي وأضف خريطة الموقع في Google Search Console.',
      checklistItems: [
        'أمر البناء: npm run build',
        'مجلد النشر: dist',
        'توجيه SPA مفعّل تلقائياً عبر netlify.toml وpublic/_redirects',
        'بدون قواعد بيانات مدفوعة أو اعتماديات خارجية مكلفة',
      ],
    },
    footer: {
      tagline: 'ابتكر بذكاء. انمُ بشكل أسرع.',
      zeroBudgetNote: 'بنية ثابتة بتكلفة صفرية · أدوات قوالب محلية · دعم العربية RTL والإنجليزية',
      copyright: 'Qavelyr AI Studio. مصمم للنشر المجاني الكامل.',
    },
  },
};
