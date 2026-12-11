import React, { useState } from 'react';
import { Check, Copy, Globe } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { Locale } from '../types/studio';
import { copyToClipboard } from '../utils/exportFiles';

interface DeployGuidePageProps {
  locale: Locale;
  t: Translations;
  onToggleLocale: () => void;
}

const NETLIFY_FUNCTION_SAMPLE = `// Optional file: netlify/functions/ai-generate.mjs
// Add your free-tier API key ONLY inside Netlify Site Environment Variables (never in frontend code).
export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  const apiKey = process.env.FREE_AI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "No server key configured" }, { status: 503 });
  }
  const body = await req.json();
  // Forward body.toolId, body.inputs, and body.locale to your chosen free provider
  // and return { title, blocks: [{ heading, content }], rawText }.
  return Response.json({
    title: "Optional AI Output",
    blocks: [{ heading: "Result", content: JSON.stringify(body.inputs) }],
    rawText: JSON.stringify(body.inputs)
  });
};`;

export const DeployGuidePage: React.FC<DeployGuidePageProps> = ({
  t,
  onToggleLocale,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopySnippet = async () => {
    const ok = await copyToClipboard(NETLIFY_FUNCTION_SAMPLE);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="py-10 space-y-12 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.deploy.title}</h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.deploy.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onToggleLocale}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#111827] border border-slate-800 rounded-lg hover:border-violet-500/60 transition-colors cursor-pointer whitespace-nowrap w-fit shrink-0"
        >
          <Globe className="w-3.5 h-3.5 text-violet-400" />
          <span>{t.nav.switchLang}</span>
        </button>
      </div>

      {/* 4 Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { title: t.deploy.step1Title, body: t.deploy.step1Body },
          { title: t.deploy.step2Title, body: t.deploy.step2Body },
          { title: t.deploy.step3Title, body: t.deploy.step3Body },
          { title: t.deploy.step4Title, body: t.deploy.step4Body },
        ].map((step, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-2.5"
          >
            <h2 className="text-base font-semibold text-white">{step.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>

      {/* Checklist & SEO */}
      <div className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-4">
        <h2 className="text-lg font-semibold text-white">{t.deploy.seoHeading}</h2>
        <p className="text-sm text-slate-300 leading-relaxed">{t.deploy.seoBody}</p>
        <ul className="space-y-2 pt-2">
          {t.deploy.checklistItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
              <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <span className="font-mono text-xs sm:text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Optional Serverless AI Function Pattern */}
      <div className="p-6 rounded-xl bg-[#0F172A] border border-slate-800 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-white">
            netlify/functions/ai-generate.mjs
          </h2>
          <button
            type="button"
            onClick={handleCopySnippet}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.common.copied : t.common.copy}</span>
          </button>
        </div>
        <pre
          dir="ltr"
          className="p-4 rounded-lg bg-[#080C18] border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed"
        >
          {NETLIFY_FUNCTION_SAMPLE}
        </pre>
      </div>
    </div>
  );
};
