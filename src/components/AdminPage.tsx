import React, { useRef, useState } from 'react';
import { Download, Upload, RotateCcw, Plus, Trash2, Globe } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { ContentPack, Locale, StudioConfig, ToolConfig, ToolId } from '../types/studio';
import { downloadTextFile } from '../utils/exportFiles';

interface AdminPageProps {
  locale: Locale;
  t: Translations;
  config: StudioConfig;
  onUpdateConfig: (next: StudioConfig) => void;
  onResetConfig: () => void;
  onToggleLocale: () => void;
}

type AdminTab = 'tools' | 'packs' | 'ai';

export const AdminPage: React.FC<AdminPageProps> = ({
  locale,
  t,
  config,
  onUpdateConfig,
  onResetConfig,
  onToggleLocale,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('tools');
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateTool = (toolId: ToolId, patch: Partial<ToolConfig>) => {
    onUpdateConfig({
      ...config,
      tools: {
        ...config.tools,
        [toolId]: {
          ...config.tools[toolId],
          ...patch,
        },
      },
    });
  };

  const updatePack = (packId: string, patch: Partial<ContentPack>) => {
    onUpdateConfig({
      ...config,
      packs: config.packs.map((p) => (p.id === packId ? { ...p, ...patch } : p)),
    });
  };

  const handleAddPack = () => {
    const newPack: ContentPack = {
      id: `pack-${Date.now()}`,
      title: {
        en: 'New Downloadable Template Pack',
        ar: 'حزمة قوالب جديدة قابلة للتنزيل',
      },
      subtitle: {
        en: 'One-Time Digital Download',
        ar: 'منتج رقمي يُشترى مرة واحدة',
      },
      description: {
        en: 'Describe what buyers receive in this pack and paste your checkout URL below.',
        ar: 'صف ما سيحصل عليه المستخدم في هذه الحزمة وأضف رابط الدفع الخارجي أدناه.',
      },
      formatLabel: {
        en: 'Markdown + CSV',
        ar: 'Markdown + CSV',
      },
      itemsCount: 30,
      monetizationModel: 'one-time',
      priceLabel: {
        en: '$9 One-Time (Configure URL)',
        ar: '9$ لمرة واحدة (أضف الرابط)',
      },
      status: 'coming-soon',
      externalUrl: '',
      includedTemplates: {
        en: ['Editable templates', 'Bilingual examples'],
        ar: ['قوالب قابلة للتعديل', 'أمثلة باللغتين'],
      },
      sampleContent: {
        en: 'External checkout URL configured in Admin.',
        ar: 'رابط الدفع الخارجي مُعدّ من لوحة الإدارة.',
      },
    };

    onUpdateConfig({
      ...config,
      packs: [...config.packs, newPack],
    });
  };

  const handleDeletePack = (packId: string) => {
    onUpdateConfig({
      ...config,
      packs: config.packs.filter((p) => p.id !== packId),
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StudioConfig;
      if (!parsed || !parsed.tools || !parsed.packs || !parsed.aiProvider) {
        setImportMessage(
          locale === 'ar'
            ? 'ملف JSON غير مطابق لبنية إعدادات الاستوديو.'
            : 'Invalid configuration JSON structure.'
        );
        return;
      }
      onUpdateConfig(parsed);
      setImportMessage(
        locale === 'ar' ? 'تم استيراد الإعدادات بنجاح.' : 'Configuration imported successfully.'
      );
    } catch {
      setImportMessage(
        locale === 'ar' ? 'تعذّر قراءة ملف JSON.' : 'Could not parse JSON file.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-sm bg-[#0B1120] border border-slate-800 rounded-lg text-slate-100 focus:border-violet-500 focus:outline-none';
  const labelClass = 'block text-xs font-medium text-slate-300 mb-1';

  return (
    <div className="py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-800/80">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.admin.title}</h1>
          <p className="text-sm text-slate-300 leading-relaxed">{t.admin.subtitle}</p>
          <p className="text-xs text-violet-300">{t.admin.savedNotice}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                'qavelyr-studio-config.json',
                JSON.stringify(config, null, 2),
                'application/json;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.admin.exportConfig}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 hover:border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t.admin.importConfig}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={onResetConfig}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 bg-[#111827] border border-slate-800 hover:border-rose-500/50 hover:text-rose-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.admin.resetConfig}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 rounded-lg hover:border-violet-500/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-violet-400" />
            <span>{t.nav.switchLang}</span>
          </button>
        </div>
      </div>

      {importMessage && (
        <div className="p-3 rounded-lg bg-[#0F172A] border border-violet-500/40 text-xs text-slate-200">
          {importMessage}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-[#0F172A] border border-slate-800 rounded-xl w-fit">
        {(
          [
            { id: 'tools', label: t.admin.tabTools },
            { id: 'packs', label: t.admin.tabPacks },
            { id: 'ai', label: t.admin.tabAi },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Tools & Templates */}
      {activeTab === 'tools' && (
        <div className="space-y-4">
          {Object.values(config.tools).map((tool) => (
            <div
              key={tool.id}
              className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-800/80">
                <div>
                  <h2 className="text-base font-semibold text-white">{tool.name[locale]}</h2>
                  <p className="text-xs text-slate-400 font-mono">{tool.id}</p>
                </div>

                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tool.enabled}
                      onChange={(e) => updateTool(tool.id, { enabled: e.target.checked })}
                      className="rounded border-slate-700 bg-[#0B1120] text-violet-600"
                    />
                    <span>{t.admin.toolEnabled}</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tool.featured}
                      onChange={(e) => updateTool(tool.id, { featured: e.target.checked })}
                      className="rounded border-slate-700 bg-[#0B1120] text-violet-600"
                    />
                    <span>{t.admin.toolFeatured}</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>{t.admin.toolNameEn}</label>
                  <input
                    type="text"
                    value={tool.name.en}
                    onChange={(e) =>
                      updateTool(tool.id, { name: { ...tool.name, en: e.target.value } })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.toolNameAr}</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={tool.name.ar}
                    onChange={(e) =>
                      updateTool(tool.id, { name: { ...tool.name, ar: e.target.value } })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.toolDescEn}</label>
                  <textarea
                    rows={2}
                    value={tool.description.en}
                    onChange={(e) =>
                      updateTool(tool.id, {
                        description: { ...tool.description, en: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.toolDescAr}</label>
                  <textarea
                    rows={2}
                    dir="rtl"
                    value={tool.description.ar}
                    onChange={(e) =>
                      updateTool(tool.id, {
                        description: { ...tool.description, ar: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {tool.id === 'business-name' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800/70">
                  <div>
                    <label className={labelClass}>{t.admin.prefixesLabel}</label>
                    <input
                      type="text"
                      value={tool.customPrefixes.join(', ')}
                      onChange={(e) =>
                        updateTool(tool.id, {
                          customPrefixes: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>{t.admin.suffixesLabel}</label>
                    <input
                      type="text"
                      value={tool.customSuffixes.join(', ')}
                      onChange={(e) =>
                        updateTool(tool.id, {
                          customSuffixes: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Resource Packs */}
      {activeTab === 'packs' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleAddPack}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.admin.addPack}</span>
            </button>
          </div>

          {config.packs.map((pack) => (
            <div
              key={pack.id}
              className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-4"
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-800/80">
                <h2 className="text-base font-semibold text-white">{pack.title[locale]}</h2>
                {pack.monetizationModel !== 'free-sample' && (
                  <button
                    type="button"
                    onClick={() => handleDeletePack(pack.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-300 hover:text-rose-200 bg-rose-950/30 border border-rose-900/50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.admin.deletePack}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>{t.admin.packTitleEn}</label>
                  <input
                    type="text"
                    value={pack.title.en}
                    onChange={(e) =>
                      updatePack(pack.id, { title: { ...pack.title, en: e.target.value } })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.packTitleAr}</label>
                  <input
                    type="text"
                    dir="rtl"
                    value={pack.title.ar}
                    onChange={(e) =>
                      updatePack(pack.id, { title: { ...pack.title, ar: e.target.value } })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.packExternalUrl}</label>
                  <input
                    type="url"
                    value={pack.externalUrl}
                    onChange={(e) => updatePack(pack.id, { externalUrl: e.target.value })}
                    placeholder="https://gumroad.com/l/your-pack"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t.admin.packStatus}</label>
                  <select
                    value={pack.status}
                    onChange={(e) =>
                      updatePack(pack.id, {
                        status: e.target.value as ContentPack['status'],
                      })
                    }
                    className={inputClass}
                  >
                    <option value="template-preview">Local Free Sample</option>
                    <option value="coming-soon">Coming Soon</option>
                    <option value="external-link">External Checkout Active</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Optional AI Provider Interface */}
      {activeTab === 'ai' && (
        <div className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-6 max-w-3xl">
          <div className="p-4 rounded-lg bg-[#161F33] border border-violet-500/30 text-xs text-slate-200 leading-relaxed">
            {t.admin.aiSecurityWarning}
          </div>

          <div>
            <label className={labelClass}>{t.admin.aiModeLabel}</label>
            <select
              value={config.aiProvider.mode}
              onChange={(e) =>
                onUpdateConfig({
                  ...config,
                  aiProvider: {
                    ...config.aiProvider,
                    mode: e.target.value as StudioConfig['aiProvider']['mode'],
                  },
                })
              }
              className={inputClass}
            >
              <option value="local-only">{t.admin.aiModeLocal}</option>
              <option value="serverless-proxy">{t.admin.aiModeProxy}</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t.admin.aiProviderLabel}</label>
              <input
                type="text"
                value={config.aiProvider.providerLabel}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    aiProvider: { ...config.aiProvider, providerLabel: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>{t.admin.aiEndpointLabel}</label>
              <input
                type="text"
                value={config.aiProvider.endpointUrl}
                onChange={(e) =>
                  onUpdateConfig({
                    ...config,
                    aiProvider: { ...config.aiProvider, endpointUrl: e.target.value },
                  })
                }
                placeholder="/.netlify/functions/ai-generate"
                className={inputClass}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
