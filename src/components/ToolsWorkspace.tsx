import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Globe,
  FileSpreadsheet,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import { runLocalGenerator } from '../engines/localGenerators';
import { tryOptionalAIProvider } from '../services/aiProvider';
import {
  GenerationResult,
  Locale,
  StudioConfig,
  ToolCategory,
  ToolId,
} from '../types/studio';
import {
  copyToClipboard,
  downloadCsvFile,
  downloadTextFile,
} from '../utils/exportFiles';

interface ToolsWorkspaceProps {
  locale: Locale;
  t: Translations;
  config: StudioConfig;
  selectedToolId: ToolId;
  onSelectTool: (id: ToolId) => void;
  onToggleLocale: () => void;
}

type FormState = Record<string, string | number | boolean>;

function getInitialFormState(toolId: ToolId, locale: Locale): FormState {
  const isAr = locale === 'ar';
  switch (toolId) {
    case 'business-name':
      return {
        keyword: isAr ? 'أفق' : 'Lumen',
        industry: 'saas',
        style: 'modern-compound',
        customPrefix: '',
        customSuffix: '',
        includeDomains: true,
        outputLang: locale,
      };
    case 'product-description':
      return {
        productName: isAr ? 'منظم المكتب المعدني' : 'Modular Desk Caddy',
        category: isAr ? 'مستلزمات المكتب' : 'Workspace Hardware',
        audience: isAr ? 'العاملين عن بعد والمصممين' : 'remote engineers and designers',
        primaryBenefit: isAr
          ? 'تنظيم الأدوات اليومية وتقليل الفوضى'
          : 'keep cables and daily tools organized in one place',
        features: isAr
          ? 'ألمنيوم مطفي مقاوم للخدش\nفواصل داخلية قابلة للتعديل\nقاعدة مانعة للانزلاق'
          : 'Anodized matte aluminum shell\nAdjustable internal dividers\nWeighted non-slip base',
        framework: 'aida',
        tone: 'professional',
        outputLang: locale,
      };
    case 'social-caption':
      return {
        platform: 'instagram',
        topic: isAr ? 'إطلاق نظام أسبوعي لإدارة المحتوى' : 'building a weekly content workflow',
        audience: isAr ? 'أصحاب المتاجر المستقلين' : 'bootstrapped founders',
        hookStyle: 'question',
        cta: '',
        emojiLevel: 'subtle',
        includeHashtags: true,
        outputLang: locale,
      };
    case 'hashtag-generator':
      return {
        topic: isAr ? 'التجارة الإلكترونية' : 'ecommerce growth',
        platform: 'instagram',
        mix: 'balanced',
        count: 20,
        brandedTag: '',
        outputLang: locale,
      };
    case 'content-planner':
      return {
        niche: isAr ? 'الأدوات الرقمية والإنتاجية' : 'Solo Creator Productivity',
        goal: 'growth',
        frequency: '3x',
        pillars: isAr
          ? 'دروس عملية, استعراض قوالب, أخطاء شائعة, كواليس العمل'
          : 'How-To Guides, Template Walkthroughs, Common Mistakes, Behind the Scenes',
        startMonth: isAr ? 'الشهر القادم' : 'Next Month',
        outputLang: locale,
      };
    case 'ad-headline':
      return {
        product: isAr ? 'استوديو كافيلير للقوالب' : 'Qavelyr Template Studio',
        painPoint: isAr ? 'إضاعة ساعات في الكتابة المتكررة' : 'spending hours on repetitive drafts',
        outcome: isAr ? 'جهّز نصوصك في دقائق' : 'Ship Clear Copy in Minutes',
        platform: 'google-search',
        angle: 'direct-benefit',
        outputLang: locale,
      };
    case 'video-script':
      return {
        topic: isAr ? 'كتابة خطة نشر شهرية في 20 دقيقة' : 'planning 30 days of posts in 20 minutes',
        format: 'short-60',
        audience: isAr ? 'صنّاع المحتوى والمسوقين' : 'small business marketers',
        takeaway: isAr
          ? 'البدء بهيكل ثابت يضاعف سرعة الإنجاز'
          : 'starting from a reusable skeleton cuts drafting time in half',
        pacing: 'conversational',
        outputLang: locale,
      };
  }
}

export const ToolsWorkspace: React.FC<ToolsWorkspaceProps> = ({
  locale,
  t,
  config,
  selectedToolId,
  onSelectTool,
  onToggleLocale,
}) => {
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToolCategory>('all');
  const [formState, setFormState] = useState<FormState>(() =>
    getInitialFormState(selectedToolId, locale)
  );
  const [seed, setSeed] = useState(0);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCustomRules, setShowCustomRules] = useState(false);

  const activeTool = config.tools[selectedToolId];

  const filteredTools = useMemo(() => {
    return Object.values(config.tools).filter((tool) => {
      if (!tool.enabled) return false;
      const catOk = categoryFilter === 'all' || tool.category === categoryFilter;
      const q = sidebarSearch.trim().toLowerCase();
      if (!q) return catOk;
      return (
        catOk &&
        (tool.name[locale].toLowerCase().includes(q) ||
          tool.description[locale].toLowerCase().includes(q))
      );
    });
  }, [config.tools, categoryFilter, sidebarSearch, locale]);

  // Reset form defaults and immediately generate first sample output when switching tool
  useEffect(() => {
    const initial = getInitialFormState(selectedToolId, locale);
    setFormState(initial);
    setSeed(0);
    setStatusNotice(null);
    const initialOutput = runLocalGenerator(selectedToolId, initial, config.tools[selectedToolId], 0);
    setResult(initialOutput);
  }, [selectedToolId, locale, config.tools]);

  const executeGeneration = async (nextSeed: number, stateOverride?: FormState) => {
    const payload = stateOverride || formState;
    const outputLang = (payload.outputLang as Locale) || locale;
    setIsGenerating(true);
    setStatusNotice(null);

    if (config.aiProvider.mode === 'serverless-proxy') {
      const aiAttempt = await tryOptionalAIProvider(
        config.aiProvider,
        selectedToolId,
        payload,
        outputLang
      );
      if (aiAttempt.handled && aiAttempt.result) {
        setResult(aiAttempt.result);
        setIsGenerating(false);
        return;
      }
      if (aiAttempt.fallbackReason) {
        setStatusNotice(aiAttempt.fallbackReason);
      }
    }

    const localOutput = runLocalGenerator(selectedToolId, payload, activeTool, nextSeed);
    setResult(localOutput);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeGeneration(seed);
  };

  const handleRegenerate = () => {
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    executeGeneration(nextSeed);
  };

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(key);
      window.setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 1800);
    }
  };

  const updateField = (name: string, value: string | number | boolean) => {
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-[#0B1120] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:outline-none';
  const labelClass = 'block text-xs font-medium text-slate-300 mb-1.5';

  return (
    <div className="py-8 space-y-6">
      {/* Workspace Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{t.toolsWorkspace.title}</span>
            <span aria-hidden="true">/</span>
            <span className="text-violet-300">{activeTool.name[locale]}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {activeTool.name[locale]}
          </h1>
          <p className="text-sm text-slate-400">{activeTool.description[locale]}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs text-slate-400">
            {config.aiProvider.mode === 'serverless-proxy' && config.aiProvider.endpointUrl
              ? t.toolsWorkspace.engineBadgeRemote
              : t.toolsWorkspace.engineBadgeLocal}
          </span>
          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 rounded-lg hover:border-violet-500/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-violet-400" />
            <span>{t.nav.switchLang}</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Tool Navigation */}
        <aside className="lg:col-span-3 space-y-4 p-4 rounded-xl bg-[#0F172A] border border-slate-800">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full ps-9 pe-3 py-2 text-xs bg-[#0B1120] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {(['all', 'naming', 'copywriting', 'social', 'planning'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {cat === 'all' ? t.common.allCategories : t.categories[cat]}
              </button>
            ))}
          </div>

          <nav className="space-y-1 pt-2 border-t border-slate-800/80" aria-label={t.toolsWorkspace.toolListHeading}>
            {filteredTools.length === 0 ? (
              <p className="text-xs text-slate-400 py-3">{t.common.noToolsFound}</p>
            ) : (
              filteredTools.map((tool) => {
                const isSelected = tool.id === selectedToolId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onSelectTool(tool.id)}
                    className={`w-full text-start px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer flex flex-col gap-0.5 ${
                      isSelected
                        ? 'bg-violet-600/20 text-white border border-violet-500/40'
                        : 'text-slate-300 hover:bg-slate-800/50 border border-transparent'
                    }`}
                  >
                    <span className="font-medium leading-snug">{tool.name[locale]}</span>
                    <span className="text-[11px] text-slate-400">
                      {t.categories[tool.category]} · {t.common.freeLocalTool}
                    </span>
                  </button>
                );
              })
            )}
          </nav>
        </aside>

        {/* Center/Right Generator Workspace */}
        <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Input Form Panel */}
          <form
            onSubmit={handleSubmit}
            className="xl:col-span-5 p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h2 className="text-sm font-semibold text-white">
                {t.toolsWorkspace.inputHeading}
              </h2>
              <button
                type="button"
                onClick={() => {
                  const reset = getInitialFormState(selectedToolId, locale);
                  setFormState(reset);
                  executeGeneration(0, reset);
                }}
                className="text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                {t.common.resetDefaults}
              </button>
            </div>

            {/* Output Language Toggle */}
            <div>
              <label className={labelClass}>{t.common.outputLanguage}</label>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0B1120] border border-slate-800 rounded-lg">
                {(['en', 'ar'] as const).map((langOpt) => (
                  <button
                    key={langOpt}
                    type="button"
                    onClick={() => updateField('outputLang', langOpt)}
                    className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      formState.outputLang === langOpt
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {langOpt === 'en' ? t.common.english : t.common.arabic}
                  </button>
                ))}
              </div>
            </div>

            {/* Tool-specific fields */}
            {selectedToolId === 'business-name' && (
              <>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'الكلمة المفتاحية / الجذر' : 'Core Keyword or Theme'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.keyword || '')}
                    onChange={(e) => updateField('keyword', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'المجال / القطاع' : 'Industry'}
                    </label>
                    <select
                      value={String(formState.industry || 'saas')}
                      onChange={(e) => updateField('industry', e.target.value)}
                      className={inputClass}
                    >
                      <option value="saas">{locale === 'ar' ? 'تقنية وبرمجيات' : 'SaaS & Tech'}</option>
                      <option value="ecommerce">{locale === 'ar' ? 'تجارة إلكترونية' : 'E-Commerce'}</option>
                      <option value="agency">{locale === 'ar' ? 'وكالة وخدمات' : 'Agency & Studio'}</option>
                      <option value="wellness">{locale === 'ar' ? 'صحة وعافية' : 'Wellness & Care'}</option>
                      <option value="education">{locale === 'ar' ? 'تعليم وتدريب' : 'Education'}</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'أسلوب التسمية' : 'Naming Style'}
                    </label>
                    <select
                      value={String(formState.style || 'modern-compound')}
                      onChange={(e) => updateField('style', e.target.value)}
                      className={inputClass}
                    >
                      <option value="modern-compound">{locale === 'ar' ? 'مركب حديث' : 'Modern Compound'}</option>
                      <option value="tech-short">{locale === 'ar' ? 'مختصر تقني' : 'Short Tech'}</option>
                      <option value="classic-trust">{locale === 'ar' ? 'كلاسيكي رصين' : 'Classic Trust'}</option>
                    </select>
                  </div>
                </div>
                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(formState.includeDomains)}
                    onChange={(e) => updateField('includeDomains', e.target.checked)}
                    className="rounded border-slate-700 bg-[#0B1120] text-violet-600 focus:ring-violet-500"
                  />
                  <span>
                    {locale === 'ar'
                      ? 'تضمين صيغ نطاقات مقترحة (.com / .io)'
                      : 'Include domain pattern suggestions (.com / .io)'}
                  </span>
                </label>
              </>
            )}

            {selectedToolId === 'product-description' && (
              <>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'اسم المنتج' : 'Product Name'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.productName || '')}
                    onChange={(e) => updateField('productName', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'الفئة' : 'Category'}
                    </label>
                    <input
                      type="text"
                      value={String(formState.category || '')}
                      onChange={(e) => updateField('category', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'الجمهور المستهدف' : 'Target Buyer'}
                    </label>
                    <input
                      type="text"
                      value={String(formState.audience || '')}
                      onChange={(e) => updateField('audience', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'الفائدة الأساسية' : 'Primary Benefit'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.primaryBenefit || '')}
                    onChange={(e) => updateField('primaryBenefit', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'أهم المميزات (سطر لكل ميزة)' : 'Key Features (one per line or comma)'}
                  </label>
                  <textarea
                    rows={3}
                    value={String(formState.features || '')}
                    onChange={(e) => updateField('features', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'الهيكل' : 'Framework'}
                    </label>
                    <select
                      value={String(formState.framework || 'aida')}
                      onChange={(e) => updateField('framework', e.target.value)}
                      className={inputClass}
                    >
                      <option value="aida">AIDA</option>
                      <option value="pas">PAS (Problem-Agitate-Solve)</option>
                      <option value="feature-benefit">
                        {locale === 'ar' ? 'الميزة إلى فائدة' : 'Feature-to-Benefit'}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'النبرة' : 'Tone'}</label>
                    <select
                      value={String(formState.tone || 'professional')}
                      onChange={(e) => updateField('tone', e.target.value)}
                      className={inputClass}
                    >
                      <option value="professional">{locale === 'ar' ? 'مهنية' : 'Professional'}</option>
                      <option value="warm">{locale === 'ar' ? 'ودودة' : 'Warm'}</option>
                      <option value="bold">{locale === 'ar' ? 'مباشرة قوية' : 'Direct & Bold'}</option>
                      <option value="minimal">{locale === 'ar' ? 'موجزة' : 'Minimalist'}</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {selectedToolId === 'social-caption' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'المنصة' : 'Platform'}</label>
                    <select
                      value={String(formState.platform || 'instagram')}
                      onChange={(e) => updateField('platform', e.target.value)}
                      className={inputClass}
                    >
                      <option value="instagram">Instagram</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="x">X / Twitter</option>
                      <option value="tiktok">TikTok</option>
                      <option value="facebook">Facebook</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'نوع الافتتاحية' : 'Hook Style'}
                    </label>
                    <select
                      value={String(formState.hookStyle || 'question')}
                      onChange={(e) => updateField('hookStyle', e.target.value)}
                      className={inputClass}
                    >
                      <option value="question">{locale === 'ar' ? 'سؤال' : 'Question'}</option>
                      <option value="bold">{locale === 'ar' ? 'تصريح مباشر' : 'Bold Statement'}</option>
                      <option value="story">{locale === 'ar' ? 'ملاحظة واقعية' : 'Observation'}</option>
                      <option value="tip">{locale === 'ar' ? 'نصيحة عملية' : 'Actionable Tip'}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'الموضوع أو العرض' : 'Topic or Offer'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.topic || '')}
                    onChange={(e) => updateField('topic', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'الجمهور المستهدف' : 'Target Audience'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.audience || '')}
                    onChange={(e) => updateField('audience', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'الرموز التعبيرية' : 'Marker / Emoji Style'}
                    </label>
                    <select
                      value={String(formState.emojiLevel || 'subtle')}
                      onChange={(e) => updateField('emojiLevel', e.target.value)}
                      className={inputClass}
                    >
                      <option value="none">{locale === 'ar' ? 'بدون رموز' : 'None (Text Only)'}</option>
                      <option value="subtle">{locale === 'ar' ? 'رموز نصية هادئة' : 'Subtle Markers'}</option>
                      <option value="expressive">{locale === 'ar' ? 'واضحة' : 'Expressive'}</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'دعوة مخصصة (اختياري)' : 'Custom CTA (optional)'}
                    </label>
                    <input
                      type="text"
                      value={String(formState.cta || '')}
                      onChange={(e) => updateField('cta', e.target.value)}
                      placeholder={locale === 'ar' ? 'اتركه فارغاً للافتراضي' : 'Leave blank for default'}
                      className={inputClass}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(formState.includeHashtags)}
                    onChange={(e) => updateField('includeHashtags', e.target.checked)}
                    className="rounded border-slate-700 bg-[#0B1120] text-violet-600"
                  />
                  <span>
                    {locale === 'ar' ? 'إضافة 3 وسوم أساسية في النهاية' : 'Append 3 starter hashtags'}
                  </span>
                </label>
              </>
            )}

            {selectedToolId === 'hashtag-generator' && (
              <>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'المجال أو الموضوع' : 'Core Niche or Topic'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.topic || '')}
                    onChange={(e) => updateField('topic', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'المنصة' : 'Platform'}</label>
                    <select
                      value={String(formState.platform || 'instagram')}
                      onChange={(e) => updateField('platform', e.target.value)}
                      className={inputClass}
                    >
                      <option value="instagram">Instagram</option>
                      <option value="tiktok">TikTok</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="youtube">YouTube</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'العدد' : 'Tag Count'}</label>
                    <select
                      value={Number(formState.count || 20)}
                      onChange={(e) => updateField('count', Number(e.target.value))}
                      className={inputClass}
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={30}>30</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'توزيع الوسوم' : 'Reach Mix'}</label>
                    <select
                      value={String(formState.mix || 'balanced')}
                      onChange={(e) => updateField('mix', e.target.value)}
                      className={inputClass}
                    >
                      <option value="balanced">{locale === 'ar' ? 'متوازن' : 'Balanced Mix'}</option>
                      <option value="niche">{locale === 'ar' ? 'تركيز متخصص' : 'Niche Focused'}</option>
                      <option value="community">{locale === 'ar' ? 'مجتمعي' : 'Community'}</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>
                      {locale === 'ar' ? 'وسم علامتك (اختياري)' : 'Branded Tag (optional)'}
                    </label>
                    <input
                      type="text"
                      value={String(formState.brandedTag || '')}
                      onChange={(e) => updateField('brandedTag', e.target.value)}
                      placeholder="#Qavelyr"
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {selectedToolId === 'content-planner' && (
              <>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'مجال العلامة أو الحساب' : 'Brand / Account Niche'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.niche || '')}
                    onChange={(e) => updateField('niche', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'الهدف الأساسي' : 'Primary Goal'}</label>
                    <select
                      value={String(formState.goal || 'growth')}
                      onChange={(e) => updateField('goal', e.target.value)}
                      className={inputClass}
                    >
                      <option value="growth">{locale === 'ar' ? 'نمو الجمهور' : 'Audience Growth'}</option>
                      <option value="launch">{locale === 'ar' ? 'إطلاق منتج' : 'Product Launch'}</option>
                      <option value="authority">{locale === 'ar' ? 'ترسيخ الخبرة' : 'Authority & Trust'}</option>
                      <option value="engagement">{locale === 'ar' ? 'رفع التفاعل' : 'Engagement'}</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'معدل النشر' : 'Cadence'}</label>
                    <select
                      value={String(formState.frequency || '3x')}
                      onChange={(e) => updateField('frequency', e.target.value)}
                      className={inputClass}
                    >
                      <option value="3x">{locale === 'ar' ? '3 مرات / أسبوع (12)' : '3x / week (12 posts)'}</option>
                      <option value="5x">{locale === 'ar' ? '5 مرات / أسبوع (20)' : '5x / week (20 posts)'}</option>
                      <option value="daily">{locale === 'ar' ? 'يومياً (28)' : 'Daily (28 posts)'}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'ركائز المحتوى (مفصولة بفاصلة)' : 'Content Pillars (comma separated)'}
                  </label>
                  <textarea
                    rows={2}
                    value={String(formState.pillars || '')}
                    onChange={(e) => updateField('pillars', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{locale === 'ar' ? 'الشهر' : 'Month Label'}</label>
                  <input
                    type="text"
                    value={String(formState.startMonth || '')}
                    onChange={(e) => updateField('startMonth', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {selectedToolId === 'ad-headline' && (
              <>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'المنتج أو الخدمة' : 'Product or Service'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.product || '')}
                    onChange={(e) => updateField('product', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'المشكلة التي يحلها' : 'Target Pain Point'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.painPoint || '')}
                    onChange={(e) => updateField('painPoint', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'النتيجة أو العرض الأساسي' : 'Main Outcome / Offer'}
                  </label>
                  <input
                    type="text"
                    value={String(formState.outcome || '')}
                    onChange={(e) => updateField('outcome', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'المنصة' : 'Ad Channel'}</label>
                    <select
                      value={String(formState.platform || 'google-search')}
                      onChange={(e) => updateField('platform', e.target.value)}
                      className={inputClass}
                    >
                      <option value="google-search">Google Search (30ch)</option>
                      <option value="meta-ads">Meta / Instagram (40ch)</option>
                      <option value="linkedin-ads">LinkedIn / Hero (70ch)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'الزاوية' : 'Angle'}</label>
                    <select
                      value={String(formState.angle || 'direct-benefit')}
                      onChange={(e) => updateField('angle', e.target.value)}
                      className={inputClass}
                    >
                      <option value="direct-benefit">{locale === 'ar' ? 'فائدة مباشرة' : 'Direct Benefit'}</option>
                      <option value="urgency">{locale === 'ar' ? 'إلحاح عملي' : 'Timely Action'}</option>
                      <option value="risk-free">{locale === 'ar' ? 'بدون مخاطرة' : 'Zero-Cost / Risk-Free'}</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {selectedToolId === 'video-script' && (
              <>
                <div>
                  <label className={labelClass}>{locale === 'ar' ? 'موضوع الفيديو' : 'Video Topic'}</label>
                  <input
                    type="text"
                    value={String(formState.topic || '')}
                    onChange={(e) => updateField('topic', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'الصيغة والمدة' : 'Format'}</label>
                    <select
                      value={String(formState.format || 'short-60')}
                      onChange={(e) => updateField('format', e.target.value)}
                      className={inputClass}
                    >
                      <option value="short-60">{locale === 'ar' ? 'فيديو قصير (60ث)' : 'Reels / Shorts (60s)'}</option>
                      <option value="explainer-3m">{locale === 'ar' ? 'شرح يوتيوب (3د)' : 'YouTube Explainer (3m)'}</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{locale === 'ar' ? 'الإيقاع' : 'Pacing'}</label>
                    <select
                      value={String(formState.pacing || 'conversational')}
                      onChange={(e) => updateField('pacing', e.target.value)}
                      className={inputClass}
                    >
                      <option value="conversational">{locale === 'ar' ? 'حواري طبيعي' : 'Conversational'}</option>
                      <option value="fast">{locale === 'ar' ? 'سريع الإيقاع' : 'Fast-Paced'}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>{locale === 'ar' ? 'الجمهور' : 'Target Viewer'}</label>
                  <input
                    type="text"
                    value={String(formState.audience || '')}
                    onChange={(e) => updateField('audience', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {locale === 'ar' ? 'الرسالة الأساسية' : 'Core Takeaway'}
                  </label>
                  <textarea
                    rows={2}
                    value={String(formState.takeaway || '')}
                    onChange={(e) => updateField('takeaway', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {/* Collapsible Custom Rules Override */}
            {selectedToolId === 'business-name' && (
              <div className="pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowCustomRules((v) => !v)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-violet-400" />
                  <span>{t.common.customRulesLabel}</span>
                </button>
                {showCustomRules && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <label className={labelClass}>{t.toolsWorkspace.customPrefixHint}</label>
                      <input
                        type="text"
                        value={String(formState.customPrefix || '')}
                        onChange={(e) => updateField('customPrefix', e.target.value)}
                        placeholder="Qav"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>{t.toolsWorkspace.customSuffixHint}</label>
                      <input
                        type="text"
                        value={String(formState.customSuffix || '')}
                        onChange={(e) => updateField('customSuffix', e.target.value)}
                        placeholder="Studio"
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {t.common.generate}
            </button>

            <p className="text-xs text-slate-400 leading-relaxed">
              {t.common.localEngineNote}
            </p>
          </form>

          {/* Output Panel */}
          <div className="xl:col-span-7 p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {result ? result.title : t.toolsWorkspace.outputHeading}
                </h2>
                {result?.note && (
                  <p className="text-xs text-slate-400 font-mono tabular-nums mt-0.5">
                    {result.note}
                  </p>
                )}
              </div>

              {result && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#161F33] border border-slate-700 hover:border-violet-500/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.common.regenerate}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('all', result.rawText)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedId === 'all' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === 'all' ? t.common.copied : t.common.copy}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(`qavelyr-${selectedToolId}.txt`, result.rawText)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#161F33] border border-slate-700 hover:border-slate-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.common.downloadTxt}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `qavelyr-${selectedToolId}.md`,
                        `# ${result.title}\n\n${result.rawText}`,
                        'text/markdown;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#161F33] border border-slate-700 hover:border-slate-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.common.downloadMd}</span>
                  </button>

                  {result.csvRows && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadCsvFile(`qavelyr-${selectedToolId}.csv`, result.csvRows!)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-violet-200 bg-violet-950/60 border border-violet-700/60 hover:border-violet-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>{t.common.downloadCsv}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {statusNotice && (
              <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-800/60 text-xs text-amber-200">
                {statusNotice}
              </div>
            )}

            {!result ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-medium text-slate-200">
                  {t.common.outputPlaceholderTitle}
                </p>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  {t.common.outputPlaceholderBody}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Spreadsheet Preview Table for Monthly Content Planner */}
                {result.csvRows && result.csvRows.length > 1 && (
                  <div className="overflow-x-auto rounded-lg border border-slate-800">
                    <table className="w-full text-xs text-start border-collapse">
                      <thead className="bg-[#0B1120] text-slate-300 border-b border-slate-800">
                        <tr>
                          {result.csvRows[0].map((col, idx) => (
                            <th key={idx} className="py-2.5 px-3 font-semibold text-start whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {result.csvRows.slice(1).map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-800/30">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-2.5 px-3 text-slate-200 ${
                                  cIdx === 1 ? 'font-mono tabular-nums text-slate-400' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Structured Copy Blocks */}
                <div className="space-y-3">
                  {result.blocks.map((block, index) => {
                    const blockKey = `block-${index}`;
                    return (
                      <div
                        key={blockKey}
                        className="p-4 rounded-lg bg-[#0B1120] border border-slate-800/90 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-0.5">
                            <h3 className="text-sm font-semibold text-white">
                              {block.heading}
                            </h3>
                            {block.meta && (
                              <p className="text-xs text-violet-300 font-mono tabular-nums">
                                {block.meta}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(blockKey, block.content)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-slate-300 hover:text-white bg-[#111827] border border-slate-800 rounded-md transition-colors cursor-pointer shrink-0"
                          >
                            {copiedId === blockKey ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedId === blockKey ? t.common.copied : t.common.copy}</span>
                          </button>
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                          {block.content}
                        </pre>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
