/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DEFAULT_STUDIO_CONFIG } from './data/defaultConfig';
import { TRANSLATIONS } from './i18n/translations';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { OverviewPage } from './components/OverviewPage';
import { ToolsWorkspace } from './components/ToolsWorkspace';
import { ResourcesPage } from './components/ResourcesPage';
import { AdminPage } from './components/AdminPage';
import { DeployGuidePage } from './components/DeployGuidePage';
import { AppView, Locale, StudioConfig, ToolId } from './types/studio';

const CONFIG_STORAGE_KEY = 'qavelyr_studio_config_v1';
const LOCALE_STORAGE_KEY = 'qavelyr_studio_locale_v1';

const VALID_VIEWS: AppView[] = ['overview', 'tools', 'resources', 'admin', 'deploy'];
const VALID_TOOLS: ToolId[] = [
  'business-name',
  'product-description',
  'social-caption',
  'hashtag-generator',
  'content-planner',
  'ad-headline',
  'video-script',
];

function loadSavedConfig(): StudioConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as StudioConfig;
    if (!parsed.tools || !parsed.packs || !parsed.aiProvider) {
      return DEFAULT_STUDIO_CONFIG;
    }
    return parsed;
  } catch {
    return DEFAULT_STUDIO_CONFIG;
  }
}

function loadInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

function readUrlRoute(): { view: AppView; toolId: ToolId } {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view') as AppView | null;
  const toolParam = params.get('tool') as ToolId | null;

  return {
    view: viewParam && VALID_VIEWS.includes(viewParam) ? viewParam : 'overview',
    toolId: toolParam && VALID_TOOLS.includes(toolParam) ? toolParam : 'business-name',
  };
}

export default function App() {
  const initialRoute = readUrlRoute();
  const [locale, setLocale] = useState<Locale>(loadInitialLocale);
  const [view, setView] = useState<AppView>(initialRoute.view);
  const [selectedToolId, setSelectedToolId] = useState<ToolId>(initialRoute.toolId);
  const [config, setConfig] = useState<StudioConfig>(loadSavedConfig);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[locale];

  // Sync URL query params for shareable SEO-friendly links
  const syncUrl = (nextView: AppView, nextToolId?: ToolId) => {
    const params = new URLSearchParams();
    if (nextView !== 'overview') {
      params.set('view', nextView);
    }
    if (nextView === 'tools' && nextToolId) {
      params.set('tool', nextToolId);
    }
    const queryString = params.toString();
    const nextUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;
    window.history.replaceState({}, '', nextUrl);
  };

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  const handleNavigate = (nextView: AppView, toolId?: ToolId) => {
    const targetTool = toolId || selectedToolId;
    setView(nextView);
    if (toolId) {
      setSelectedToolId(toolId);
    }
    setMobileMenuOpen(false);
    syncUrl(nextView, nextView === 'tools' ? targetTool : undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTool = (toolId: ToolId) => {
    setSelectedToolId(toolId);
    syncUrl('tools', toolId);
  };

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_STUDIO_CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Dynamic per-page SEO title & meta description
  const seoTitle =
    view === 'tools'
      ? `${config.tools[selectedToolId].name[locale]} – ${config.brandName}`
      : view === 'resources'
        ? `${t.nav.resources} – ${config.brandName}`
        : view === 'admin'
          ? `${t.nav.admin} – ${config.brandName}`
          : view === 'deploy'
            ? `${t.nav.deploy} – ${config.brandName}`
            : `${config.brandName} – ${config.tagline[locale]}`;

  const seoDescription =
    view === 'tools'
      ? config.tools[selectedToolId].description[locale]
      : view === 'resources'
        ? t.resources.subtitle
        : t.overview.heroSubtitle;

  useDocumentMeta({
    title: seoTitle,
    description: seoDescription,
    locale,
  });

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'overview', label: t.nav.overview },
    { id: 'tools', label: t.nav.tools },
    { id: 'resources', label: t.nav.resources },
    { id: 'admin', label: t.nav.admin },
    { id: 'deploy', label: t.nav.deploy },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#080C18] text-slate-100">
      {/* Strict 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-40 bg-[#080C18]/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer font-display"
          >
            {config.brandName}
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                    isActive
                      ? 'text-white border-violet-500'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('tools', selectedToolId)}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.openStudio}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg border border-slate-800 bg-[#0F172A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0B1120] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === item.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800/70'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavigate('tools', selectedToolId)}
              className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-violet-600 rounded-lg"
            >
              {t.nav.openStudio}
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6">
        {view === 'overview' && (
          <OverviewPage
            locale={locale}
            t={t}
            config={config}
            onNavigate={handleNavigate}
            onToggleLocale={handleToggleLocale}
          />
        )}

        {view === 'tools' && (
          <ToolsWorkspace
            locale={locale}
            t={t}
            config={config}
            selectedToolId={selectedToolId}
            onSelectTool={handleSelectTool}
            onToggleLocale={handleToggleLocale}
          />
        )}

        {view === 'resources' && (
          <ResourcesPage
            locale={locale}
            t={t}
            config={config}
            onNavigate={(v) => handleNavigate(v)}
            onToggleLocale={handleToggleLocale}
          />
        )}

        {view === 'admin' && (
          <AdminPage
            locale={locale}
            t={t}
            config={config}
            onUpdateConfig={setConfig}
            onResetConfig={handleResetConfig}
            onToggleLocale={handleToggleLocale}
          />
        )}

        {view === 'deploy' && (
          <DeployGuidePage
            locale={locale}
            t={t}
            onToggleLocale={handleToggleLocale}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800/80 bg-[#080C18] mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1">
            <p className="font-semibold text-slate-200">
              {config.brandName} · {t.footer.tagline}
            </p>
            <p>{t.footer.zeroBudgetNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleToggleLocale}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {t.nav.switchLang}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('deploy')}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {t.nav.deploy}
            </button>
            <span>{t.footer.copyright}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
