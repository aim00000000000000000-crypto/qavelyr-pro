# Qavelyr AI Studio

**Create Smarter. Grow Faster.**

Qavelyr AI Studio is a zero-budget, bilingual (English & Arabic RTL) content, branding, and marketing utility platform built with React, TypeScript, Vite, and Tailwind CSS. All seven core tools run **100% locally in the browser** using deterministic templates, industry lexicons, and customizable generation rules — requiring **zero paid APIs, zero databases, and zero credit cards**.

---

## Included Free Local Tools

1. **Business Name Generator** — Brandable name combinations, Arabic/English patterns, custom prefixes/suffixes, and domain pattern suggestions.
2. **Product Description Generator** — Structured e-commerce copy using AIDA, PAS, and Feature-to-Benefit frameworks.
3. **Social Media Caption Generator** — Platform-calibrated drafts for Instagram, LinkedIn, X, TikTok, and Facebook with live character-count checks.
4. **Hashtag Generator** — Broad discovery, mid-tier relevance, and long-tail niche hashtag tiers with instant copy.
5. **Monthly Content Planner** — 4-week content calendar table and text planner with `.CSV`, `.MD`, and `.TXT` export.
6. **Advertising Headline Generator** — Direct-response ad headlines and descriptions with strict character-limit indicators.
7. **Video Script Template Generator** — Time-coded spoken scripts and visual B-roll cues with estimated read times.

---

## Zero-Budget Architecture

- **No Paid API Required:** All tools work immediately via `src/engines/localGenerators.ts`.
- **Honest Labeling:** Template-based local tools are transparently labeled as **Free Local Tools** rather than pretending to call a live LLM.
- **Optional Serverless AI Interface:** `src/services/aiProvider.ts` provides an optional hook (`/.netlify/functions/ai-generate`) you can activate later when you have a free-tier API quota. API keys are **never** stored in frontend code.
- **No Paid Database Needed:** Built-in **Admin** page saves tool/pack customizations in `localStorage` and lets you export `qavelyr-studio-config.json` to commit directly to GitHub.
- **Monetization Ready (No Fake Payments):** The **Resources** page supports immediate free `.MD` sample downloads and configurable external checkout links (Gumroad, Payhip, Lemon Squeezy) managed in Admin.

---

## Deploying Free to GitHub & Netlify

### 1. Local Development
```bash
npm install
npm run dev
```

### 2. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Qavelyr AI Studio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/qavelyr-ai-studio.git
git push -u origin main
```

### 3. Deploy on Netlify (Free Starter Plan)
1. Log in to [Netlify](https://www.netlify.com/) and click **Add new site → Import an existing project**.
2. Connect your GitHub repository.
3. Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**.

### 4. Post-Deploy SEO Checklist
- Update the domain URLs inside `public/sitemap.xml` from `https://qavelyr-studio.netlify.app/` to your live Netlify or custom domain.
- Submit `/sitemap.xml` in Google Search Console.
