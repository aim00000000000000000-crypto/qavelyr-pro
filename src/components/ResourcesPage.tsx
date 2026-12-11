import React, { useState } from 'react';
import { Download, ExternalLink, Check, Globe, FolderKanban } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppView, Locale, StudioConfig } from '../types/studio';
import { downloadTextFile } from '../utils/exportFiles';

interface ResourcesPageProps {
  locale: Locale;
  t: Translations;
  config: StudioConfig;
  onNavigate: (view: AppView) => void;
  onToggleLocale: () => void;
}

const PACK_IMAGE = '/src/assets/images/pack_digital_templates_1797010484941.jpg';

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  locale,
  t,
  config,
  onNavigate,
  onToggleLocale,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="py-10 space-y-14">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800/80">
        <div className="space-y-3 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.resources.title}
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            {t.resources.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleLocale}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 rounded-lg hover:border-violet-500/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer w-fit"
        >
          <Globe className="w-3.5 h-3.5 text-violet-400" />
          <span>{t.nav.switchLang}</span>
        </button>
      </div>

      {/* Transparency Notice + Showcase Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 p-6 rounded-xl bg-[#0F172A] border border-slate-800 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white">
              {locale === 'ar' ? 'الشفافية في التنزيل والمدفوعات' : 'Transparent Download & Checkout Model'}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.resources.honestyBanner}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.nav.admin}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tools')}
              className="px-4 py-2 text-xs font-medium text-slate-200 bg-[#161F33] border border-slate-700 hover:border-slate-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.overview.primaryCta}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-56 lg:h-full rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
            {!imgFailed ? (
              <img
                src={PACK_IMAGE}
                alt={t.resources.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] flex items-center justify-center p-6">
                <FolderKanban className="w-10 h-10 text-violet-400" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resource Packs Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {config.packs.map((pack) => {
          const isFreeSample = pack.monetizationModel === 'free-sample';
          const hasExternalLink = Boolean(pack.externalUrl && pack.externalUrl.trim().length > 0);

          return (
            <article
              key={pack.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-[#0F172A] border border-slate-800 gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span>{pack.formatLabel[locale]}</span>
                  <span className="font-mono tabular-nums text-violet-300">
                    {pack.priceLabel[locale]}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-white">
                    {pack.title[locale]}
                  </h3>
                  <p className="text-xs text-slate-400">{pack.subtitle[locale]}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {pack.description[locale]}
                </p>

                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <p className="text-xs font-medium text-slate-300">
                    {t.resources.includedHeading} ({pack.itemsCount}):
                  </p>
                  <ul className="space-y-1.5">
                    {pack.includedTemplates[locale].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                {isFreeSample ? (
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `qavelyr-${pack.id}-${locale}.md`,
                        pack.sampleContent[locale],
                        'text/markdown;charset=utf-8'
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.resources.downloadSample}</span>
                  </button>
                ) : hasExternalLink ? (
                  <a
                    href={pack.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors"
                  >
                    <span>{t.resources.openExternalLink}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="w-full px-4 py-2.5 text-xs font-medium text-slate-300 bg-[#161F33] border border-slate-700 hover:border-violet-500/50 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.resources.notConfiguredYet}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Platform Tier Architecture */}
      <section className="space-y-6 pt-6 border-t border-slate-800/80">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl font-bold text-white">{t.resources.tiersTitle}</h2>
          <p className="text-sm text-slate-400">{t.resources.tiersSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: t.resources.tierFreeTitle,
              audience: t.resources.tierFreeAudience,
              price: t.resources.tierFreePrice,
              items: t.resources.tierFreeItems,
              highlight: true,
            },
            {
              title: t.resources.tierPacksTitle,
              audience: t.resources.tierPacksAudience,
              price: t.resources.tierPacksPrice,
              items: t.resources.tierPacksItems,
              highlight: false,
            },
            {
              title: t.resources.tierFutureTitle,
              audience: t.resources.tierFutureAudience,
              price: t.resources.tierFuturePrice,
              items: t.resources.tierFutureItems,
              highlight: false,
            },
          ].map((tier, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl border space-y-4 ${
                tier.highlight
                  ? 'bg-[#121B33] border-violet-500/50'
                  : 'bg-[#0F172A] border-slate-800'
              }`}
            >
              <div className="space-y-1">
                <p className="text-xs text-slate-400">{tier.audience}</p>
                <h3 className="text-lg font-semibold text-white">{tier.title}</h3>
                <p className="text-sm font-mono tabular-nums text-violet-300 pt-1">
                  {tier.price}
                </p>
              </div>
              <ul className="space-y-2 pt-3 border-t border-slate-800/80">
                {tier.items.map((item, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
