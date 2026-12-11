import { GenerationResult, Locale, OutputBlock, ToolConfig, ToolId } from '../types/studio';

function rotatePick<T>(arr: T[], seed: number, offset = 0): T {
  if (arr.length === 0) {
    throw new Error('Cannot pick from empty array');
  }
  const index = Math.abs(seed + offset) % arr.length;
  return arr[index];
}

function cleanKeyword(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function splitList(raw: string): string[] {
  return raw
    .split(/[\n,،]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function toCamelSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .join('');
}

function toArabicHashtag(text: string): string {
  return text
    .trim()
    .replace(/[^\u0600-\u06FFa-zA-Z0-9\s_]/g, '')
    .replace(/\s+/g, '_');
}

function estimateWordsAndReadTime(text: string, locale: Locale): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(5, Math.round((words / 135) * 60));
  if (locale === 'ar') {
    return `${words} كلمة · ~${seconds} ثانية`;
  }
  return `${words} words · ~${seconds}s read`;
}

// ---------------------------------------------------------------------------
// 1. Business Name Generator
// ---------------------------------------------------------------------------
export function generateBusinessNames(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const keyword = cleanKeyword(
    String(inputs.keyword || ''),
    lang === 'ar' ? 'نور' : 'Bright'
  );
  const industry = String(inputs.industry || 'saas');
  const style = String(inputs.style || 'modern-compound');
  const customPrefix = String(inputs.customPrefix || '').trim();
  const customSuffix = String(inputs.customSuffix || '').trim();
  const includeDomains = Boolean(inputs.includeDomains ?? true);

  const enPrefixes = [
    ...toolConfig.customPrefixes,
    'Velo',
    'Kinet',
    'North',
    'Lumen',
    'Strata',
    'Cura',
    'Aven',
    'Verge',
  ];
  const enSuffixes = [
    ...toolConfig.customSuffixes,
    'Works',
    'Forge',
    'Grid',
    'Pulse',
    'Base',
    'Harbor',
    'Point',
    'Stack',
  ];
  const industryNounEn: Record<string, string[]> = {
    saas: ['Cloud', 'Sync', 'Logic', 'Desk', 'Core'],
    ecommerce: ['Goods', 'Supply', 'Market', 'Cart', 'Vault'],
    agency: ['Collective', 'Partners', 'Media', 'House', 'Group'],
    wellness: ['Balance', 'Roots', 'Haven', 'Vital', 'Calm'],
    education: ['Academy', 'Path', 'Learn', 'Guide', 'Bench'],
  };

  const arPrefixes = ['دار', 'منصة', 'نواة', 'أفق', 'مسار', 'ركيزة', 'نبض', 'رواد'];
  const arSuffixes = ['لاب', 'برو', 'ستوديو', 'بلس', 'هب', 'تك', 'كوم', 'أونلاين'];
  const industryNounAr: Record<string, string[]> = {
    saas: ['للتقنية', 'الذكية', 'للأنظمة', 'السحابية'],
    ecommerce: ['للتجارة', 'ماركت', 'ستور', 'بوتيـك'],
    agency: ['الإبداعية', 'للحلول', 'ميديا', 'للنمو'],
    wellness: ['للعافية', 'الطبيعية', 'توازن', 'نقاء'],
    education: ['التعليمية', 'أكاديمي', 'للمعرفة', 'الرقمية'],
  };

  const candidates: Array<{ name: string; angle: string; domains: string }> = [];

  if (lang === 'ar') {
    const cleanRoot = keyword.replace(/\s+/g, ' ');
    const indList = industryNounAr[industry] || industryNounAr.saas;
    const patterns: Array<() => { name: string; angle: string }> = [
      () => ({
        name: `${customPrefix || rotatePick(arPrefixes, seed, 0)} ${cleanRoot}`,
        angle: 'تركيب عربي حديث يبرز الثقة والوضوح',
      }),
      () => ({
        name: `${cleanRoot} ${customSuffix || rotatePick(arSuffixes, seed, 1)}`,
        angle: 'اسم تقني مرن سهل النطق والتذكر',
      }),
      () => ({
        name: `${cleanRoot} ${rotatePick(indList, seed, 2)}`,
        angle: 'اسم وصفي مباشر يوضح المجال فوراً',
      }),
      () => ({
        name: `${rotatePick(arPrefixes, seed, 3)} ${cleanRoot} ${rotatePick(arSuffixes, seed, 4)}`,
        angle: 'صيغة ثلاثية قوية للعلامات الرقمية',
      }),
      () => ({
        name: `${cleanRoot}ي`,
        angle: 'نسبة عربية مختصرة قابلة للتوسع كعلامة تجارية',
      }),
      () => ({
        name: `${rotatePick(arPrefixes, seed, 5)} ${rotatePick(indList, seed, 1)}`,
        angle: 'اسم قطاعي رصين مناسب للشركات والخدمات',
      }),
      () => ({
        name: `${cleanRoot} ستور`,
        angle: 'موجه للمتاجر الإلكترونية والبيع المباشر',
      }),
      () => ({
        name: `${cleanRoot} هاوس`,
        angle: 'اسم استوديو أو وكالة بطابع معاصر',
      }),
    ];

    patterns.forEach((fn, i) => {
      const built = fn();
      const slug = toCamelSlug(keyword) || 'brand';
      candidates.push({
        name: built.name.trim(),
        angle: built.angle,
        domains: includeDomains
          ? `${slug}${i + 1}.com · ${slug}.io · ${slug}studio.com`
          : '',
      });
    });
  } else {
    const rootCap = keyword.charAt(0).toUpperCase() + keyword.slice(1).replace(/\s+/g, '');
    const shortRoot = rootCap.slice(0, Math.min(5, rootCap.length));
    const indList = industryNounEn[industry] || industryNounEn.saas;

    const candidatesRaw: Array<{ name: string; angle: string }> = [
      {
        name: `${customPrefix || rotatePick(enPrefixes, seed, 0)}${rootCap}`,
        angle: style === 'tech-short' ? 'Compact blended brand wordmark' : 'Modern compound identity',
      },
      {
        name: `${rootCap} ${customSuffix || rotatePick(enSuffixes, seed, 1)}`,
        angle: 'Clear two-word commercial brand',
      },
      {
        name: `${shortRoot}ly`,
        angle: 'Short phonetic SaaS/app style name',
      },
      {
        name: `${shortRoot}ra`,
        angle: 'Smooth vowel-ending global brandable name',
      },
      {
        name: `${rootCap} ${rotatePick(indList, seed, 2)}`,
        angle: 'Descriptive industry-anchored name',
      },
      {
        name: `${rotatePick(enPrefixes, seed, 3)} ${rootCap} ${rotatePick(enSuffixes, seed, 4)}`,
        angle: 'Editorial agency / studio signature',
      },
      {
        name: `${shortRoot}Grid`,
        angle: 'Structured systems & productivity angle',
      },
      {
        name: `${rootCap}Mint`,
        angle: 'Fresh growth & commerce orientation',
      },
      {
        name: `${rotatePick(enPrefixes, seed, 6)}${shortRoot}`,
        angle: 'Symmetric portmanteau blend',
      },
      {
        name: `${rootCap} & Co.`,
        angle: 'Classic trust & boutique craft positioning',
      },
    ];

    candidatesRaw.forEach((item) => {
      const slug = toCamelSlug(item.name);
      candidates.push({
        name: item.name.trim(),
        angle: item.angle,
        domains: includeDomains ? `${slug}.com · ${slug}.io · ${slug}.co` : '',
      });
    });
  }

  const blocks: OutputBlock[] = candidates.map((c, idx) => ({
    heading: `${String(idx + 1).padStart(2, '0')}. ${c.name}`,
    content: c.domains ? `${c.angle}\nDomain ideas: ${c.domains}` : c.angle,
    meta: lang === 'ar' ? 'تحقق من توفر النطاق لدى المسجّل' : 'Check availability at a domain registrar',
  }));

  const rawText = blocks
    .map((b) => `${b.heading}\n${b.content}`)
    .join('\n\n');

  return {
    title:
      lang === 'ar'
        ? `مقترحات أسماء مشاريع لـ «${keyword}»`
        : `Business Name Ideas for "${keyword}"`,
    blocks,
    rawText,
    engineUsed: 'local-template',
  };
}

// ---------------------------------------------------------------------------
// 2. Product Description Generator
// ---------------------------------------------------------------------------
export function generateProductDescription(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const productName = cleanKeyword(
    String(inputs.productName || ''),
    lang === 'ar' ? 'حقيبة العمل الذكية' : 'Modular Desk Organizer'
  );
  const category = cleanKeyword(
    String(inputs.category || ''),
    lang === 'ar' ? 'أدوات مكتبية' : 'Workspace Accessories'
  );
  const audience = cleanKeyword(
    String(inputs.audience || ''),
    lang === 'ar' ? 'المصممين والعاملين عن بُعد' : 'remote creators and small teams'
  );
  const benefit = cleanKeyword(
    String(inputs.primaryBenefit || ''),
    lang === 'ar' ? 'ترتيب مساحة العمل وتقليل التشتت' : 'keep your daily essentials organized without clutter'
  );
  const rawFeatures = splitList(String(inputs.features || ''));
  const features =
    rawFeatures.length > 0
      ? rawFeatures
      : lang === 'ar'
        ? ['تصميم متين وخفيف الوزن', 'تقسيمات مرنة قابلة للتعديل', 'مواد سهلة التنظيف']
        : ['Durable matte finish', 'Configurable internal dividers', 'Compact footprint'];

  const framework = String(inputs.framework || 'aida');
  const tone = String(inputs.tone || 'professional');

  const ctas = toolConfig.customCtas[lang]?.length
    ? toolConfig.customCtas[lang]
    : lang === 'ar'
      ? ['اطلبه الآن وابدأ بتجربة أكثر تنظيماً.']
      : ['Order today and simplify your daily routine.'];
  const pickedCta = rotatePick(ctas, seed, 0);

  const blocks: OutputBlock[] = [];

  if (lang === 'ar') {
    const tonePrefix =
      tone === 'bold'
        ? 'نتائج ملموسة من اليوم الأول:'
        : tone === 'warm'
          ? 'مصمم بعناية ليلائم يومك:'
          : 'حل عملي وموثوق:';

    const headline = `${productName} — ${benefit}`;
    const opener =
      framework === 'pas'
        ? `هل تسبب الفوضى وتشتت الأدوات بطئاً في إنجازك؟ صُمم ${productName} في فئة ${category} خصيصاً لـ ${audience} لتجاوز هذه العقبة وتوفير بيئة عمل واضحة.`
        : `${tonePrefix} يقدّم ${productName} تجربة عملية ضمن فئة ${category} مخصصة لـ ${audience}، حيث يساعدك على ${benefit} دون تعقيد.`;

    const bullets = features
      .map((f, idx) => `• ${f}: تمنحك موثوقية أعلى وتدعم هدفك في ${benefit}${idx === 0 ? ' بشكل فوري' : ''}.`)
      .join('\n');

    const idealFor = `مناسب تماماً لـ ${audience} الذين يبحثون عن جودة ثابتة في ${category} وسهولة استخدام يومية.`;

    blocks.push(
      { heading: 'العنوان التسويقي', content: headline },
      { heading: 'المقدمة (Hook & Value)', content: opener },
      { heading: 'المزايا والفوائد العملية', content: bullets },
      { heading: 'الفئة المستهدفة والدعوة للإجراء', content: `${idealFor}\n\n${pickedCta}` }
    );
  } else {
    const toneIntro =
      tone === 'bold'
        ? 'Built for immediate clarity:'
        : tone === 'warm'
          ? 'Thoughtfully crafted for everyday use:'
          : tone === 'minimal'
            ? 'Simple, reliable, purposeful:'
            : 'Practical performance without friction:';

    const headline = `${productName} — Designed to ${benefit}`;
    const opener =
      framework === 'pas'
        ? `Wasting time sorting through cluttered tools slows down every project. ${productName} solves that problem for ${audience}, giving you a dependable ${category.toLowerCase()} solution built to ${benefit}.`
        : `${toneIntro} ${productName} is a purpose-built ${category.toLowerCase()} option tailored for ${audience} who want to ${benefit}.`;

    const bullets = features
      .map((f) => `• ${f} — engineered for dependable everyday use so you can ${benefit}.`)
      .join('\n');

    const closing = `Ideal for ${audience} seeking reliable ${category.toLowerCase()} value.\n\n${pickedCta}`;

    blocks.push(
      { heading: 'Product Headline', content: headline },
      { heading: 'Opening Copy', content: opener },
      { heading: 'Feature-to-Benefit Bullets', content: bullets },
      { heading: 'Ideal Buyer & Call to Action', content: closing }
    );
  }

  const rawText = blocks.map((b) => `## ${b.heading}\n${b.content}`).join('\n\n');
  return {
    title: lang === 'ar' ? `وصف المنتج: ${productName}` : `Product Copy: ${productName}`,
    blocks,
    rawText,
    engineUsed: 'local-template',
    note: estimateWordsAndReadTime(rawText, lang),
  };
}

// ---------------------------------------------------------------------------
// 3. Social Media Caption Generator
// ---------------------------------------------------------------------------
export function generateSocialCaptions(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const platform = String(inputs.platform || 'instagram');
  const topic = cleanKeyword(
    String(inputs.topic || ''),
    lang === 'ar' ? 'إطلاق خدمة تصميم الهويات' : 'launching a repeatable weekly workflow'
  );
  const audience = cleanKeyword(
    String(inputs.audience || ''),
    lang === 'ar' ? 'رواد الأعمال المستقلين' : 'independent founders'
  );
  const hookStyle = String(inputs.hookStyle || 'question');
  const ctaInput = String(inputs.cta || '').trim();
  const emojiLevel = String(inputs.emojiLevel || 'subtle');
  const includeHashtags = Boolean(inputs.includeHashtags ?? true);

  const defaultCtas = toolConfig.customCtas[lang]?.length
    ? toolConfig.customCtas[lang]
    : lang === 'ar'
      ? ['شاركنا رأيك في التعليقات.']
      : ['Save this post and share what you would add.'];
  const cta = ctaInput || rotatePick(defaultCtas, seed, 0);

  const e1 = emojiLevel === 'none' ? '' : emojiLevel === 'expressive' ? '✨ ' : '→ ';
  const e2 = emojiLevel === 'none' ? '' : emojiLevel === 'expressive' ? '📌 ' : '• ';

  const platformLimits: Record<string, number> = {
    instagram: 2200,
    linkedin: 3000,
    x: 280,
    tiktok: 2200,
    facebook: 2000,
  };
  const limit = platformLimits[platform] || 2200;

  const tags = includeHashtags
    ? lang === 'ar'
      ? `\n\n#${toArabicHashtag(topic)} #صناعة_المحتوى #نمو_رقمي`
      : `\n\n#${toCamelSlug(topic) || 'contentstrategy'} #CreatorWorkflow #GrowthTips`
    : '';

  const drafts: Array<{ label: string; body: string }> = [];

  if (lang === 'ar') {
    const hookMap: Record<string, string> = {
      question: `${e1}ما أكبر عائق يواجه ${audience} عند العمل على ${topic}؟`,
      bold: `${e1}النتائج الثابتة في ${topic} لا تحتاج تعقيداً، بل خطة واضحة.`,
      story: `${e1}عندما يبدأ ${audience} في ${topic}، غالباً ما يضيع الوقت في التفاصيل الثانوية.`,
      tip: `${e1}قاعدة عملية لـ ${audience} حول ${topic}:`,
    };
    const hook = hookMap[hookStyle] || hookMap.question;

    drafts.push(
      {
        label: 'المسودة 01 · مباشر ومنظم',
        body: `${hook}\n\n${e2}ابدأ بتحديد هدف واحد قابل للقياس.\n${e2}استخدم قالباً ثابتاً يختصر وقت التحضير للنصف.\n${e2}قيّم التفاعل أسبوعياً وعدّل ما يلزم.\n\n${cta}${tags}`,
      },
      {
        label: 'المسودة 02 · مختصر وسريع القراءة',
        body: `${topic} لـ ${audience} في 3 خطوات:\n1) حدد الرسالة الأساسية.\n2) قدّم قيمة عملية قبل البيع.\n3) اختم بدعوة واضحة: ${cta}${tags}`,
      },
      {
        label: 'المسودة 03 · تعليمي وبناء ثقة',
        body: `لماذا ينجح بعض ${audience} في ${topic} بشكل أسرع؟\nلأنهم يركّزون على الاستمرارية والوضوح بدلاً من الانتظار للكمال.\n\n${cta}${tags}`,
      }
    );
  } else {
    const hookMap: Record<string, string> = {
      question: `${e1}What is the biggest bottleneck for ${audience} when tackling ${topic}?`,
      bold: `${e1}Consistent results in ${topic} come from structure, not guesswork.`,
      story: `${e1}Most ${audience} overcomplicate ${topic} during their first month.`,
      tip: `${e1}A practical playbook for ${audience} working on ${topic}:`,
    };
    const hook = hookMap[hookStyle] || hookMap.question;

    drafts.push(
      {
        label: 'Draft 01 · Structured Value Post',
        body: `${hook}\n\n${e2}Pick one clear outcome for this week.\n${e2}Reuse a proven template instead of starting from a blank page.\n${e2}Review what resonated and iterate.\n\n${cta}${tags}`,
      },
      {
        label: 'Draft 02 · Tight Micro-Caption',
        body: `${topic} for ${audience} in 3 steps:\n1. Clarify the core message.\n2. Lead with a useful takeaway.\n3. Close clearly: ${cta}${tags}`,
      },
      {
        label: 'Draft 03 · Authority & Perspective',
        body: `Progress with ${topic} rarely comes from doing more at once. For ${audience}, repeating a simple, honest system beats chasing trends.\n\n${cta}${tags}`,
      }
    );
  }

  // Respect X/Twitter 280 char awareness
  const blocks: OutputBlock[] = drafts.map((d) => {
    const charCount = d.body.length;
    const statusText =
      charCount > limit
        ? lang === 'ar'
          ? `${charCount} / ${limit} حرف (يتجاوز الحد الموصى به)`
          : `${charCount} / ${limit} chars (exceeds platform limit)`
        : `${charCount} / ${limit} ${lang === 'ar' ? 'حرف' : 'chars'}`;

    return {
      heading: d.label,
      content: d.body,
      meta: statusText,
    };
  });

  return {
    title:
      lang === 'ar'
        ? `مسودات منشورات (${platform.toUpperCase()})`
        : `Social Caption Drafts (${platform.toUpperCase()})`,
    blocks,
    rawText: blocks.map((b) => `### ${b.heading} (${b.meta})\n${b.content}`).join('\n\n'),
    engineUsed: 'local-template',
  };
}

// ---------------------------------------------------------------------------
// 4. Hashtag Generator
// ---------------------------------------------------------------------------
export function generateHashtags(
  inputs: Record<string, string | number | boolean>,
  _toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const topic = cleanKeyword(
    String(inputs.topic || ''),
    lang === 'ar' ? 'التسويق الرقمي' : 'digital marketing'
  );
  const platform = String(inputs.platform || 'instagram');
  const mix = String(inputs.mix || 'balanced');
  const count = Number(inputs.count || 20);
  const branded = String(inputs.brandedTag || '').trim();

  let broad: string[] = [];
  let mid: string[] = [];
  let niche: string[] = [];

  if (lang === 'ar') {
    const root = toArabicHashtag(topic);
    broad = [
      `#${root}`,
      '#تسويق',
      '#محتوى',
      '#ريادة_الأعمال',
      '#نجاح',
      '#تطوير',
      '#مشاريع',
      '#تجارة_إلكترونية',
      '#إبداع',
      '#أعمال',
    ];
    mid = [
      `#استراتيجية_${root}`,
      `#نصائح_${root}`,
      '#صناعة_المحتوى',
      '#التسويق_بالمحتوى',
      '#نمو_المشاريع',
      '#تسويق_رقمي',
      '#إدارة_حسابات',
      '#علامة_تجارية',
      '#متاجر_إلكترونية',
      '#خطة_محتوى',
    ];
    niche = [
      `#تعلم_${root}`,
      `#أدوات_${root}`,
      `#أفكار_${root}`,
      `#قوالب_${root}`,
      '#رواد_الأعمال_العرب',
      '#محتوى_عربي_هادف',
      '#تطوير_المتاجر',
      '#تحسين_المبيعات',
      '#أفكار_مشاريع_صغيرة',
      '#إدارة_المحتوى',
    ];
  } else {
    const words = topic
      .trim()
      .split(/\s+/)
      .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
      .filter(Boolean);
    const camel = words
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('') || 'Growth';
    const first = (words[0] || 'brand').charAt(0).toUpperCase() + (words[0] || 'brand').slice(1).toLowerCase();

    broad = [
      `#${camel}`,
      `#${first}`,
      '#Marketing',
      '#SmallBusiness',
      '#ContentCreation',
      '#Entrepreneurship',
      '#DigitalGrowth',
      '#Branding',
      '#OnlineBusiness',
      '#CreatorEconomy',
    ];
    mid = [
      `#${camel}Tips`,
      `#${camel}Strategy`,
      `#${first}Growth`,
      '#ContentMarketingTips',
      '#BrandBuilding',
      '#SocialMediaStrategy',
      '#BootstrappedFounder',
      '#AudienceGrowth',
      '#CopywritingTips',
      '#MarketingWorkflow',
    ];
    niche = [
      `#${camel}ForBeginners`,
      `#${camel}Templates`,
      `#${camel}Playbook`,
      `#${first}Checklist`,
      '#ZeroBudgetMarketing',
      '#OrganicReachTips',
      '#ContentCalendarIdeas',
      '#SoloCreatorTools',
      '#BilingualMarketing',
      '#ConsistentContent',
    ];
  }

  // Rotate slightly on regenerate
  const shift = <T,>(list: T[]) => {
    const offset = seed % list.length;
    return [...list.slice(offset), ...list.slice(0, offset)];
  };

  broad = shift(broad);
  mid = shift(mid);
  niche = shift(niche);

  const ratio =
    mix === 'niche'
      ? [0.15, 0.35, 0.5]
      : mix === 'community'
        ? [0.25, 0.45, 0.3]
        : [0.3, 0.4, 0.3];

  const bCount = Math.max(2, Math.round(count * ratio[0]));
  const mCount = Math.max(3, Math.round(count * ratio[1]));
  const nCount = Math.max(2, count - bCount - mCount);

  const selectedBroad = broad.slice(0, bCount);
  const selectedMid = mid.slice(0, mCount);
  const selectedNiche = niche.slice(0, nCount);

  const cleanBrandTag = branded
    ? `#${branded.replace(/^#/, '').replace(/\s+/g, lang === 'ar' ? '_' : '')}`
    : '';

  const allCombined = [
    ...(cleanBrandTag ? [cleanBrandTag] : []),
    ...selectedBroad,
    ...selectedMid,
    ...selectedNiche,
  ].join(' ');

  const blocks: OutputBlock[] = [
    {
      heading: lang === 'ar' ? 'جميع الوسوم مجمّعة (جاهزة للنسخ)' : 'All Selected Hashtags (Ready to Paste)',
      content: allCombined,
      meta: `${platform.toUpperCase()} · ${count} ${lang === 'ar' ? 'وسم' : 'tags'}`,
    },
    {
      heading: lang === 'ar' ? 'الفئة 1 · وسوم واسعة الانتشار' : 'Tier 1 · Broad Discovery',
      content: selectedBroad.join(' '),
      meta: `${selectedBroad.length} ${lang === 'ar' ? 'وسم' : 'tags'}`,
    },
    {
      heading: lang === 'ar' ? 'الفئة 2 · وسوم متوسطة الصلة' : 'Tier 2 · Mid-Tier Relevance',
      content: selectedMid.join(' '),
      meta: `${selectedMid.length} ${lang === 'ar' ? 'وسم' : 'tags'}`,
    },
    {
      heading: lang === 'ar' ? 'الفئة 3 · وسوم متخصصة طويلة الذيل' : 'Tier 3 · Long-Tail Niche',
      content: selectedNiche.join(' '),
      meta: `${selectedNiche.length} ${lang === 'ar' ? 'وسم' : 'tags'}`,
    },
  ];

  return {
    title: lang === 'ar' ? `حزمة وسوم لـ «${topic}»` : `Hashtag Set for "${topic}"`,
    blocks,
    rawText: allCombined,
    engineUsed: 'local-template',
  };
}

// ---------------------------------------------------------------------------
// 5. Monthly Content Planner
// ---------------------------------------------------------------------------
export function generateMonthlyPlan(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const niche = cleanKeyword(
    String(inputs.niche || ''),
    lang === 'ar' ? 'التجارة الإلكترونية' : 'Digital Products & SaaS'
  );
  const goal = String(inputs.goal || 'growth');
  const frequency = String(inputs.frequency || '3x');
  const startMonth = cleanKeyword(
    String(inputs.startMonth || ''),
    lang === 'ar' ? 'الشهر القادم' : 'Next Month'
  );

  const rawPillars = splitList(String(inputs.pillars || ''));
  const pillars =
    rawPillars.length > 0
      ? rawPillars
      : lang === 'ar'
        ? ['شروحات تعليمية', 'استعراض المنتجات', 'حل المشكلات الشائعة', 'كواليس العمل']
        : ['Educational How-To', 'Product Showcase', 'Myth Busting', 'Behind the Scenes'];

  const postsPerWeek = frequency === 'daily' ? 7 : frequency === '5x' ? 5 : 3;

  const formatsEn = ['Carousel Post', 'Short Video / Reel', 'Text Thread', 'Checklist Graphic', 'Mini Case Breakdown'];
  const formatsAr = ['منشور شرائح (Carousel)', 'فيديو قصير / Reel', 'سلسلة نصية (Thread)', 'بطاقة قائمة تحقق', 'تحليل حالة عملي'];

  const anglesByGoalEn: Record<string, string[]> = {
    growth: [
      '3 common mistakes beginners make in',
      'The step-by-step starter checklist for',
      'What nobody tells you about starting',
      'Quick comparison: manual vs structured',
    ],
    launch: [
      'Why we built our solution for',
      'Live walkthrough of solving',
      'Early adopter FAQ on',
      'Before vs after using our approach for',
    ],
    authority: [
      'Framework breakdown: how to audit',
      'Deep-dive lesson from working on',
      'Metrics that actually matter in',
      'How to avoid wasted effort in',
    ],
    engagement: [
      'Unpopular opinion on',
      'Which approach do you prefer for',
      'Community Q&A: solving your blockers in',
      'Share your current setup for',
    ],
  };

  const anglesByGoalAr: Record<string, string[]> = {
    growth: [
      '3 أخطاء شائعة يقع فيها المبتدئون في',
      'قائمة البدء السريع لـ',
      'ما لا يخبرك به أحد عند العمل على',
      'مقارنة عملية: الطريقة العشوائية مقابل المنظمة في',
    ],
    launch: [
      'لماذا طوّرنا هذا الحل لمجال',
      'جولة عملية توضح طريقة معالجة',
      'أبرز الأسئلة الشائعة حول',
      'الفرق قبل وبعد تطبيق منهجية',
    ],
    authority: [
      'تحليل منهجي: كيف تقيّم أداء',
      'درس عملي مستخلص من تجربة',
      'المؤشرات الحقيقية التي تهم في',
      'كيف تتجنب هدر الوقت في',
    ],
    engagement: [
      'رأي قد يبدو مختلفاً حول',
      'أي أسلوب تفضّل في التعامل مع',
      'سؤال وجواب مع المتابعين حول',
      'شاركنا أدواتك المفضلة لإنجاز',
    ],
  };

  const ctas = toolConfig.customCtas[lang]?.length
    ? toolConfig.customCtas[lang]
    : lang === 'ar'
      ? ['احفظ المنشور للرجوع إليه', 'أرسل سؤالك في التعليقات']
      : ['Save for your weekly review', 'Comment your question below'];

  const csvRows: string[][] = [
    lang === 'ar'
      ? ['الأسبوع', 'اليوم', 'الركيزة', 'الصيغة', 'فكرة المنشور', 'الدعوة للإجراء']
      : ['Week', 'Post #', 'Content Pillar', 'Format', 'Working Angle', 'Suggested CTA'],
  ];

  const blocks: OutputBlock[] = [];

  for (let week = 1; week <= 4; week++) {
    const lines: string[] = [];
    for (let p = 1; p <= postsPerWeek; p++) {
      const idx = (week - 1) * postsPerWeek + (p - 1);
      const pillar = rotatePick(pillars, idx, seed);
      const format = lang === 'ar' ? rotatePick(formatsAr, idx, seed) : rotatePick(formatsEn, idx, seed);
      const anglePool = lang === 'ar' ? anglesByGoalAr[goal] || anglesByGoalAr.growth : anglesByGoalEn[goal] || anglesByGoalEn.growth;
      const angleStem = rotatePick(anglePool, idx, seed);
      const cta = rotatePick(ctas, idx, seed);
      const title = `${angleStem} ${pillar} (${niche})`;

      csvRows.push([
        lang === 'ar' ? `الأسبوع ${week}` : `Week ${week}`,
        String(p),
        pillar,
        format,
        title,
        cta,
      ]);

      lines.push(
        lang === 'ar'
          ? `• منشور ${p} [${format}] — ${pillar}\n  الفكرة: ${title}\n  الإجراء: ${cta}`
          : `• Post ${p} [${format}] — ${pillar}\n  Angle: ${title}\n  CTA: ${cta}`
      );
    }

    blocks.push({
      heading: lang === 'ar' ? `الأسبوع 0${week} · ${startMonth}` : `Week 0${week} · ${startMonth}`,
      content: lines.join('\n\n'),
      meta: `${postsPerWeek} ${lang === 'ar' ? 'منشورات' : 'posts'}`,
    });
  }

  return {
    title:
      lang === 'ar'
        ? `خطة المحتوى الشهرية: ${niche} (${postsPerWeek * 4} منشوراً)`
        : `Monthly Content Plan: ${niche} (${postsPerWeek * 4} Posts)`,
    blocks,
    csvRows,
    rawText: blocks.map((b) => `## ${b.heading}\n${b.content}`).join('\n\n'),
    engineUsed: 'local-template',
  };
}

// ---------------------------------------------------------------------------
// 6. Advertising Headline Generator
// ---------------------------------------------------------------------------
export function generateAdHeadlines(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const product = cleanKeyword(
    String(inputs.product || ''),
    lang === 'ar' ? 'حزمة القوالب التسويقية' : 'Starter Template Kit'
  );
  const painPoint = cleanKeyword(
    String(inputs.painPoint || ''),
    lang === 'ar' ? 'ساعات من الكتابة المتكررة' : 'hours of repetitive copywriting'
  );
  const outcome = cleanKeyword(
    String(inputs.outcome || ''),
    lang === 'ar' ? 'جهّز حملاتك في دقائق' : 'Launch Campaigns in Minutes'
  );
  const platform = String(inputs.platform || 'google-search');
  const angle = String(inputs.angle || 'direct-benefit');

  const headlineLimit = platform === 'google-search' ? 30 : platform === 'meta-ads' ? 40 : 70;
  const ctas = toolConfig.customCtas[lang]?.length
    ? toolConfig.customCtas[lang]
    : lang === 'ar'
      ? ['ابدأ الآن مجاناً']
      : ['Start Free Today'];

  const variants: Array<{ headline: string; description: string }> = [];

  if (lang === 'ar') {
    const raw = [
      { headline: `${outcome} مع ${product}`, description: `تخلص من ${painPoint} واعتمد على قوالب عملية واضحة. ${rotatePick(ctas, seed, 0)}.` },
      { headline: `وداعاً لـ ${painPoint}`, description: `اكتشف كيف يساعدك ${product} على تحقيق ${outcome} بخطوات بسيطة.` },
      { headline: `${product}: ${outcome}`, description: `مصمم للفرق والمشاريع التي تبحث عن نتائج مباشرة دون تعقيد.` },
      { headline: `هل تواجه ${painPoint}؟`, description: `جرّب ${product} وابدأ بتنظيم عملك اليوم. ${rotatePick(ctas, seed, 1)}.` },
      { headline: `${outcome} بدون تكلفة إضافية`, description: `أدوات وقوالب جاهزة للاستخدام الفوري عبر ${product}.` },
      { headline: `حوّل فكرتك إلى ${outcome}`, description: `انطلق بثقة مع ${product} وتفادَ ${painPoint} من البداية.` },
    ];
    variants.push(...raw);
  } else {
    const raw = [
      { headline: `${outcome}`, description: `Skip ${painPoint}. Use ${product} to ship clean work faster. ${rotatePick(ctas, seed, 0)}.` },
      { headline: `End ${painPoint.slice(0, 20)}`, description: `Switch to ${product} and ${outcome.toLowerCase()} with structured workflows.` },
      { headline: `${product} — ${angle === 'risk-free' ? 'Zero Cost Start' : 'Built for Speed'}`, description: `Practical templates engineered to help you ${outcome.toLowerCase()} without guesswork.` },
      { headline: `Ready to ${outcome.slice(0, 21)}?`, description: `Replace ${painPoint} with repeatable systems inside ${product}.` },
      { headline: `Faster ${product}`, description: `Stop spending evenings on ${painPoint}. ${rotatePick(ctas, seed, 1)}.` },
      { headline: `${angle === 'urgency' ? 'Start Today:' : 'Simple'} ${outcome.slice(0, 18)}`, description: `Everything you need inside ${product} — clear, honest, and ready right now.` },
    ];
    variants.push(...raw);
  }

  const blocks: OutputBlock[] = variants.map((v, i) => {
    const len = v.headline.length;
    const limitStatus =
      len <= headlineLimit
        ? `${len}/${headlineLimit} ${lang === 'ar' ? 'حرف · مطابق للحد' : 'chars · fits limit'}`
        : `${len}/${headlineLimit} ${lang === 'ar' ? 'حرف · يحتاج اختصار' : 'chars · trim for strict slot'}`;
    return {
      heading: `${lang === 'ar' ? 'نسخة إعلان' : 'Ad Variant'} ${String(i + 1).padStart(2, '0')}`,
      content: `${lang === 'ar' ? 'العنوان' : 'Headline'}: ${v.headline}\n${lang === 'ar' ? 'الوصف' : 'Description'}: ${v.description}`,
      meta: limitStatus,
    };
  });

  return {
    title:
      lang === 'ar'
        ? `عناوين إعلانية (${platform})`
        : `Ad Headlines & Copy (${platform})`,
    blocks,
    rawText: blocks.map((b) => `${b.heading} [${b.meta}]\n${b.content}`).join('\n\n'),
    engineUsed: 'local-template',
  };
}

// ---------------------------------------------------------------------------
// 7. Video Script Template Generator
// ---------------------------------------------------------------------------
export function generateVideoScript(
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  const lang = (inputs.outputLang as Locale) || 'en';
  const topic = cleanKeyword(
    String(inputs.topic || ''),
    lang === 'ar' ? 'تخطيط محتوى أسبوع كامل في ساعة' : 'planning a full week of content in 30 minutes'
  );
  const format = String(inputs.format || 'short-60');
  const audience = cleanKeyword(
    String(inputs.audience || ''),
    lang === 'ar' ? 'صنّاع المحتوى وأصحاب المشاريع' : 'solo creators and store owners'
  );
  const takeaway = cleanKeyword(
    String(inputs.takeaway || ''),
    lang === 'ar' ? 'الاعتماد على قوالب متكررة يضاعف الإنتاجية' : 'a repeatable 3-step template beats staring at a blank screen'
  );
  const pacing = String(inputs.pacing || 'conversational');

  const ctas = toolConfig.customCtas[lang]?.length
    ? toolConfig.customCtas[lang]
    : lang === 'ar'
      ? ['احفظ الفيديو وتفقد الرابط في الوصف.']
      : ['Save this video and check the link in bio.'];
  const cta = rotatePick(ctas, seed, 0);

  const isLong = format === 'explainer-3m';
  const blocks: OutputBlock[] = [];

  if (lang === 'ar') {
    blocks.push(
      {
        heading: '[0:00 – 0:04] الجملة الافتتاحية (Hook)',
        content:
          `الصوت: إذا كنت من ${audience} وتعاني عند ${topic}، فهذه الطريقة ستختصر عليك الكثير.\n` +
          `المشهد: لقطة قريبة للمتحدث مع عنوان نصي واضح على الشاشة: «${topic}».`,
        meta: pacing === 'fast' ? 'إيقاع سريع' : 'مباشر وواضح',
      },
      {
        heading: '[0:04 – 0:15] المشكلة والسياق',
        content:
          `الصوت: معظم الناس يبدأون من الصفر كل مرة، وهذا يستهلك الوقت والتركيز قبل كتابة أول سطر.\n` +
          `المشهد: لقطة B-Roll لصفحة فارغة ثم الانتقال إلى جدول منظم.`,
      },
      {
        heading: isLong ? '[0:15 – 2:30] النقاط العملية الأساسية' : '[0:15 – 0:45] الفكرة العملية',
        content:
          `الصوت: إليك القاعدة الأهم: ${takeaway}.\n` +
          `1) حدد الجمهور والهدف أولاً.\n` +
          `2) قسّم الفكرة إلى عنوان، فائدة، ودعوة واضحة.\n` +
          `3) صدّر القالب وكرّر استخدامه أسبوعياً.\n` +
          `المشهد: تسجيل شاشة سريع أو استعراض 3 بطاقات مرقمة على الشاشة.`,
      },
      {
        heading: isLong ? '[2:30 – 3:00] الخلاصة والدعوة للإجراء' : '[0:45 – 0:60] الخاتمة والدعوة للإجراء',
        content: `الصوت: جرّب هذه الخطوات اليوم. ${cta}\nالمشهد: العودة للمتحدث مع ظهور بطاقة الختام.`,
      }
    );
  } else {
    blocks.push(
      {
        heading: '[0:00 – 0:04] Opening Hook',
        content:
          `Spoken: If you are part of ${audience} struggling with ${topic}, stop starting from a blank page.\n` +
          `Visual: Direct-to-camera frame with clean on-screen title: "${topic}".`,
        meta: pacing === 'fast' ? 'Fast cut' : 'Steady conversational',
      },
      {
        heading: '[0:04 – 0:15] Setup & Friction',
        content:
          `Spoken: The real bottleneck is not creativity — it is rebuilding the same structure from scratch every week.\n` +
          `Visual: B-roll of messy notes switching to a structured 3-column template.`,
      },
      {
        heading: isLong ? '[0:15 – 2:30] Core Walkthrough' : '[0:15 – 0:45] Core Value Beat',
        content:
          `Spoken: Here is the core shift: ${takeaway}.\n` +
          `Step 1: Lock in your audience and single goal.\n` +
          `Step 2: Fill in a proven hook, benefit, and example block.\n` +
          `Step 3: Export and reuse the skeleton across channels.\n` +
          `Visual: Screen recording or numbered kinetic text callouts for Steps 1–3.`,
      },
      {
        heading: isLong ? '[2:30 – 3:00] Recap & CTA' : '[0:45 – 0:60] Closing CTA',
        content:
          `Spoken: Try this structure on your next piece of content. ${cta}\n` +
          `Visual: Return to speaker with clean end-screen prompt.`,
      }
    );
  }

  const rawText = blocks.map((b) => `${b.heading}\n${b.content}`).join('\n\n');
  return {
    title: lang === 'ar' ? `نص فيديو: ${topic}` : `Video Script: ${topic}`,
    blocks,
    rawText,
    engineUsed: 'local-template',
    note: estimateWordsAndReadTime(rawText, lang),
  };
}

// ---------------------------------------------------------------------------
// Dispatcher
// ---------------------------------------------------------------------------
export function runLocalGenerator(
  toolId: ToolId,
  inputs: Record<string, string | number | boolean>,
  toolConfig: ToolConfig,
  seed: number
): GenerationResult {
  switch (toolId) {
    case 'business-name':
      return generateBusinessNames(inputs, toolConfig, seed);
    case 'product-description':
      return generateProductDescription(inputs, toolConfig, seed);
    case 'social-caption':
      return generateSocialCaptions(inputs, toolConfig, seed);
    case 'hashtag-generator':
      return generateHashtags(inputs, toolConfig, seed);
    case 'content-planner':
      return generateMonthlyPlan(inputs, toolConfig, seed);
    case 'ad-headline':
      return generateAdHeadlines(inputs, toolConfig, seed);
    case 'video-script':
      return generateVideoScript(inputs, toolConfig, seed);
  }
}
