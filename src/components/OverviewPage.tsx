import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Search, Layers, Globe, Sparkles } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppView, Locale, StudioConfig, ToolCategory, ToolId } from '../types/studio';

interface OverviewPageProps {
  locale: Locale;
  t: Translations;
  config: StudioConfig;
  onNavigate: (view: AppView, toolId?: ToolId) => void;
  onToggleLocale: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_studio_abstract_1797010484138.jpg';

export const OverviewPage: React.FC<OverviewPageProps> = ({
  locale,
  t,
  config,
  onNavigate,
  onToggleLocale,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ToolCategory>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const DirectionArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const enabledTools = useMemo(() => {
    const list = Object.values(config.tools).filter((tool) => tool.enabled);
    return list.filter((tool) => {
      const matchesCat = activeCategory === 'all' || tool.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat;
      return (
        matchesCat &&
        (tool.name[locale].toLowerCase().includes(q) ||
          tool.description[locale].toLowerCase().includes(q) ||
          t.categories[tool.category].toLowerCase().includes(q))
      );
    });
  }, [config.tools, activeCategory, searchQuery, locale, t.categories]);

  const categories: Array<{ id: 'all' | ToolCategory; label: string }> = [
    { id: 'all', label: t.common.allCategories },
    { id: 'naming', label: t.categories.naming },
    { id: 'copywriting', label: t.categories.copywriting },
    { id: 'social', label: t.categories.social },
    { id: 'planning', label: t.categories.planning },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="pt-8 lg:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <p className="text-xs font-medium tracking-wide text-slate-400">
            {t.overview.kicker}
          </p>
          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 rounded-lg hover:border-violet-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-violet-400" />
            <span>{t.nav.switchLang}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1]">
                {t.overview.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {t.overview.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('tools', 'business-name')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.overview.primaryCta}</span>
                <DirectionArrow className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('resources')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-200 bg-[#111827] border border-slate-800 hover:border-slate-700 hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.overview.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt={config.brandName}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#080C18] flex flex-col items-center justify-center p-6 text-center">
                  <Layers className="w-10 h-10 text-violet-400 mb-3" />
                  <span className="text-sm font-semibold text-slate-200">{config.brandName}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-xs text-slate-300">
                <span>{config.brandName}</span>
                <span className="text-slate-400">{t.common.freeLocalTool}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Pillars */}
      <section className="space-y-8 pt-4 border-t border-slate-800/80">
        <div className="max-w-2xl space-y-2 pt-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {t.overview.architectureTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            {t.overview.architectureLead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-[#0F172A]/80 border border-slate-800/90 space-y-3">
            <h3 className="text-base font-semibold text-white">{t.overview.pillar1Title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{t.overview.pillar1Body}</p>
          </div>

          <div className="p-6 rounded-xl bg-[#0F172A]/80 border border-slate-800/90 space-y-3">
            <h3 className="text-base font-semibold text-white">{t.overview.pillar2Title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{t.overview.pillar2Body}</p>
          </div>

          <div className="p-6 rounded-xl bg-[#0F172A]/80 border border-slate-800/90 space-y-3">
            <h3 className="text-base font-semibold text-white">{t.overview.pillar3Title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{t.overview.pillar3Body}</p>
          </div>
        </div>
      </section>

      {/* Interactive Tools Directory */}
      <section className="space-y-8 pt-4 border-t border-slate-800/80">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {t.overview.toolsSectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              {t.overview.toolsSectionSubtitle}
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 text-sm bg-[#111827] border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0F172A] border border-slate-800 rounded-xl w-fit max-w-full">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {enabledTools.length === 0 ? (
          <div className="p-10 rounded-xl border border-slate-800 bg-[#0F172A]/60 text-center space-y-4">
            <p className="text-sm text-slate-300">{t.common.noToolsFound}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer"
            >
              {t.common.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {enabledTools.map((tool) => (
              <div
                key={tool.id}
                className="flex flex-col justify-between p-6 rounded-xl bg-[#0F172A]/90 border border-slate-800 hover:border-violet-500/50 transition-colors gap-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{t.categories[tool.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-violet-300">{t.common.freeLocalTool}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {tool.name[locale]}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {tool.description[locale]}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('tools', tool.id)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.overview.openTool}</span>
                    <DirectionArrow className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Honest Monetization & AI Architecture Callout */}
      <section className="p-8 rounded-xl bg-[#0F172A] border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.common.optionalAiLabel}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            {t.overview.roadmapTitle}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t.overview.roadmapSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="px-5 py-2.5 text-sm font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.overview.secondaryCta}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('deploy')}
            className="px-5 py-2.5 text-sm font-medium text-slate-200 bg-[#161F33] border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.deploy}
          </button>
        </div>
      </section>
    </div>
  );
};
