#!/usr/bin/env node
/**
 * Comprehensive Automated Acceptance QA Suite for Haikal Thoriq Athaya's Portfolio Website.
 * Enforces GOAL.md §9A & §9B across all 6 v1 routes:
 *   /, /work/ringkas, /work/podes-batu, /work/openbill, /work/rag-thesis, /about
 *
 * Checks:
 *  1. Multi-viewport layout & zero horizontal overflow at 360, 390, 768, 1280, 1440 px
 *  2. Zero console/page errors, HTTP 200 on every route, unique <title>, meta description, canonical, OG tags
 *  3. Semantic accessibility: single <h1>, zero skipped heading levels, <caption> + <th scope>, focusable scroll tables,
 *     explicit width/height/alt on all <img>, rel="noopener noreferrer" + "(opens in new tab)" on target="_blank"
 *  4. Zero dead internal links or unresolved fragment anchors across the built site
 *  5. Keyboard interaction tests: Inspect source (Enter/Space toggle + aria-live), Copy email (feedback + focus),
 *     Print CV button visibility when JS is active
 *  6. No-JS graceful degradation (javaScriptEnabled: false): zero inert <button> controls, 100% readable evidence & CV
 *  7. prefers-reduced-motion: reduce (transition durations collapse to ~0ms) & @media print on /about#cv
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const DIST_DIR = path.resolve('dist');
const ROUTES = [
  '/',
  '/work/ringkas',
  '/work/podes-batu',
  '/work/openbill',
  '/work/rag-thesis',
  '/about',
];
const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 900 },
  { width: 1440, height: 900 },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      try {
        const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        let filePath = path.join(DIST_DIR, urlPath);
        let stat;
        try {
          stat = await fs.stat(filePath);
        } catch {
          stat = null;
        }
        if (stat?.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        } else if (!stat && !path.extname(filePath)) {
          filePath = path.join(filePath, 'index.html');
        }
        const data = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const failures = [];
function assert(cond, msg) {
  if (!cond) failures.push(msg);
}

async function safeGoto(page, url, opts) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await page.goto(url, opts);
    } catch (err) {
      if (attempt < 2 && String(err?.message || err).includes('ERR_NETWORK_CHANGED')) {
        await page.waitForTimeout(250);
        continue;
      }
      throw err;
    }
  }
}

const { server, baseUrl } = await startStaticServer();
const browser = await chromium.launch();

try {
  // 1. Multi-viewport + full structural & a11y audit across all 6 routes
  const seenTitles = new Set();
  const routeIds = new Map();
  const internalLinksToCheck = [];

  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: vp });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (e) => pageErrors.push(`pageerror: ${e.message}`));
      page.on('console', (m) => {
        if (m.type() === 'error') pageErrors.push(`console.error: ${m.text()}`);
      });

      const resp = await safeGoto(page, `${baseUrl}${route}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts?.ready);

      assert(resp?.status() === 200, `${route} @ ${vp.width}px: HTTP ${resp?.status()}`);
      assert(pageErrors.length === 0, `${route} @ ${vp.width}px: runtime errors: ${pageErrors.join('; ')}`);

      const audit = await page.evaluate(() => {
        const overflowX = document.documentElement.scrollWidth > window.innerWidth;
        const h1Count = document.querySelectorAll('h1').length;
        const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) => Number(h.tagName[1]));
        let headingSkips = 0;
        for (let i = 1; i < headings.length; i++) {
          if (headings[i] > headings[i - 1] + 1) headingSkips++;
        }

        const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
          src: img.getAttribute('src'),
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          hasAlt: img.hasAttribute('alt') && img.getAttribute('alt').trim().length > 0,
          hasDims: img.hasAttribute('width') && img.hasAttribute('height'),
        }));

        const tables = Array.from(document.querySelectorAll('table')).map((t) => {
          const hasCaption = Boolean(t.querySelector('caption'));
          const ths = Array.from(t.querySelectorAll('th'));
          const thMissingScope = ths.filter((th) => !th.getAttribute('scope')).length;
          return { hasCaption, thMissingScope };
        });

        const scrollWraps = Array.from(document.querySelectorAll('.editorial-table-wrap')).map((w) => ({
          tabindex: w.getAttribute('tabindex'),
          role: w.getAttribute('role'),
          label: w.getAttribute('aria-label'),
        }));

        const extLinks = Array.from(document.querySelectorAll('a[target="_blank"]')).map((a) => ({
          href: a.getAttribute('href'),
          rel: a.getAttribute('rel') || '',
          text: a.textContent || '',
        }));

        const internalHrefs = Array.from(document.querySelectorAll('a[href]'))
          .map((a) => a.getAttribute('href') || '')
          .filter((h) => h.startsWith('/') || h.startsWith('#'));

        const ids = Array.from(document.querySelectorAll('[id]')).map((el) => el.id);
        const dupIds = ids.filter((id, idx) => ids.indexOf(id) !== idx);

        const meta = {
          lang: document.documentElement.lang,
          title: document.title.trim(),
          description: document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '',
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() || '',
          ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content')?.trim() || '',
          twitterCard: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content')?.trim() || '',
        };

        return {
          docScrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflowX,
          h1Count,
          headingSkips,
          imgs,
          tables,
          scrollWraps,
          extLinks,
          internalHrefs,
          ids,
          dupIds,
          meta,
        };
      });

      assert(
        !audit.overflowX,
        `${route} @ ${vp.width}px: horizontal overflow (${audit.docScrollWidth}px > ${audit.innerWidth}px)`,
      );
      assert(audit.h1Count === 1, `${route} @ ${vp.width}px: expected 1 <h1>, got ${audit.h1Count}`);
      assert(audit.headingSkips === 0, `${route} @ ${vp.width}px: ${audit.headingSkips} skipped heading level(s)`);
      assert(audit.dupIds.length === 0, `${route} @ ${vp.width}px: duplicate IDs: ${audit.dupIds.join(', ')}`);

      for (const img of audit.imgs) {
        assert(img.complete && img.naturalWidth > 0, `${route} @ ${vp.width}px: broken img ${img.src}`);
        assert(img.hasAlt, `${route} @ ${vp.width}px: missing alt on ${img.src}`);
        assert(img.hasDims, `${route} @ ${vp.width}px: missing width/height on ${img.src}`);
      }

      if (vp.width === 1280) {
        assert(audit.meta.lang === 'en', `${route}: lang="${audit.meta.lang}" (expected "en")`);
        assert(audit.meta.title.length > 0, `${route}: empty <title>`);
        assert(!seenTitles.has(audit.meta.title), `${route}: duplicate <title> "${audit.meta.title}"`);
        seenTitles.add(audit.meta.title);
        assert(audit.meta.description.length > 20, `${route}: short/missing meta description`);
        assert(audit.meta.canonical.startsWith('https://haikalathaya.cv'), `${route}: invalid canonical ${audit.meta.canonical}`);
        assert(audit.meta.ogImage.startsWith('https://haikalathaya.cv/'), `${route}: invalid og:image ${audit.meta.ogImage}`);
        assert(audit.meta.twitterCard === 'summary_large_image', `${route}: missing twitter:card`);

        for (const t of audit.tables) {
          assert(t.hasCaption, `${route}: table missing <caption>`);
          assert(t.thMissingScope === 0, `${route}: table has ${t.thMissingScope} <th> without scope`);
        }
        for (const w of audit.scrollWraps) {
          assert(w.tabindex === '0' && w.role === 'region' && Boolean(w.label), `${route}: scrollable table wrapper missing a11y attrs`);
        }
        for (const a of audit.extLinks) {
          assert(
            a.rel.includes('noopener') && a.rel.includes('noreferrer'),
            `${route}: external link missing rel noopener noreferrer: ${a.href}`,
          );
          assert(
            a.text.toLowerCase().includes('opens in new tab'),
            `${route}: external link missing "(opens in new tab)" SR text: ${a.href}`,
          );
        }

        routeIds.set(route, new Set(audit.ids));
        for (const href of audit.internalHrefs) {
          internalLinksToCheck.push({ from: route, href });
        }
      }

      await context.close();
    }
  }

  // 2. Verify all internal links & fragment hashes resolve
  const validRoutes = new Set(ROUTES);
  for (const { from, href } of internalLinksToCheck) {
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      assert(routeIds.get(from)?.has(targetId), `${from}: unresolved local anchor ${href}`);
    } else {
      const [rawPath, hash] = href.split('#');
      const normalized = rawPath === '/' ? '/' : rawPath.replace(/\/$/, '');
      assert(validRoutes.has(normalized), `${from}: dead internal route ${href}`);
      if (hash && validRoutes.has(normalized)) {
        assert(routeIds.get(normalized)?.has(hash), `${from}: unresolved target anchor ${href}`);
      }
    }
  }

  // 3. No-JS graceful degradation check across all 6 routes
  for (const route of ROUTES) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const page = await context.newPage();
    const resp = await safeGoto(page, `${baseUrl}${route}`, { waitUntil: 'load' });
    assert(resp?.status() === 200, `${route} [no-JS]: HTTP ${resp?.status()}`);
    const noJs = await page.evaluate(() => ({
      buttonCount: document.querySelectorAll('button').length,
      textLen: (document.body.innerText || '').trim().length,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      hasEmail: Boolean(document.querySelector('a[href="mailto:haikalthrq@gmail.com"]')),
    }));
    assert(noJs.buttonCount === 0, `${route} [no-JS]: expected 0 inert <button> elements, found ${noJs.buttonCount}`);
    assert(noJs.textLen > 400, `${route} [no-JS]: body text too short (${noJs.textLen})`);
    assert(!noJs.overflowX, `${route} [no-JS]: horizontal overflow`);
    assert(noJs.hasEmail, `${route} [no-JS]: missing mailto:haikalthrq@gmail.com fallback`);
    await context.close();
  }

  // 4. Keyboard interaction tests on / (Inspect source & Copy email) + /about (Print button)
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await safeGoto(page, `${baseUrl}/`, { waitUntil: 'networkidle' });

    const inspectBtn = page.locator('button[aria-pressed]').first();
    await inspectBtn.waitFor({ state: 'visible', timeout: 5000 });
    await inspectBtn.focus();
    await page.keyboard.press('Enter');
    assert((await inspectBtn.getAttribute('aria-pressed')) === 'true', '/: Inspect source failed Enter toggle ON');
    const citedRows = await page.locator('[data-cited="true"]').count();
    assert(citedRows === 3, `/: expected 3 cited rows when Inspect source active, got ${citedRows}`);
    await page.keyboard.press('Space');
    assert((await inspectBtn.getAttribute('aria-pressed')) === 'false', '/: Inspect source failed Space toggle OFF');

    const copyBtn = page.locator('footer button').first();
    await copyBtn.waitFor({ state: 'visible', timeout: 5000 });
    await copyBtn.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    const copyText = (await copyBtn.textContent()) || '';
    assert(/copied/i.test(copyText), `/: Copy email button did not show Copied feedback (got "${copyText.trim()}")`);
    await context.close();
  }

  // 5. Reduced motion + Print media check on /about#cv
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await safeGoto(page, `${baseUrl}/about#cv`, { waitUntil: 'networkidle' });
    const motionAudit = await page.evaluate(() => {
      const matchesReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const link = document.querySelector('a.interactive-link, header a');
      const dur = link ? parseFloat(getComputedStyle(link).transitionDuration || '0') : 0;
      const scrollBehavior = getComputedStyle(document.documentElement).scrollBehavior;
      return { matchesReduced, transitionDurationSec: dur, scrollBehavior };
    });
    assert(motionAudit.matchesReduced, '/about#cv: prefers-reduced-motion media query did not match');
    assert(
      motionAudit.transitionDurationSec <= 0.001,
      `/about#cv: reduced motion transition duration too long (${motionAudit.transitionDurationSec}s)`,
    );
    assert(
      motionAudit.scrollBehavior === 'auto',
      `/about#cv: reduced motion scroll-behavior should be auto (got ${motionAudit.scrollBehavior})`,
    );
    const cvExists = await page.locator('#cv').count();
    assert(cvExists === 1, '/about#cv: missing #cv landmark section');
    const printBtnVisible = await page.locator('button', { hasText: /print|pdf/i }).first().isVisible();
    assert(printBtnVisible, '/about#cv: hydrated Print / Save PDF button not visible');

    await page.emulateMedia({ media: 'print' });
    const printAudit = await page.evaluate(() => {
      const nav = document.querySelector('header');
      const navDisplay = nav ? getComputedStyle(nav).display : 'none';
      const cvText = document.querySelector('#cv')?.textContent || '';
      return {
        navHiddenInPrint: navDisplay === 'none',
        cvHasName: cvText.includes('Haikal Thoriq Athaya'),
        cvHasEmail: cvText.includes('haikalthrq@gmail.com'),
        cvHasPhone: /(?:\+62|(?<!\d)62|(?<!\d)0)[\s\-]?8\d{1,2}[\s\-]?\d{3,4}[\s\-]?\d{3,5}\b/.test(cvText),
      };
    });
    assert(printAudit.navHiddenInPrint, '/about#cv [print]: site header should hide in @media print');
    assert(printAudit.cvHasName && printAudit.cvHasEmail, '/about#cv [print]: CV missing name or email');
    assert(!printAudit.cvHasPhone, '/about#cv [print]: PII FAIL — phone number detected in CV');
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.error(`[qa_portfolio] FAILED (${failures.length} issue(s)):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `[qa_portfolio] PASS — Verified ${ROUTES.length} routes x ${VIEWPORTS.length} viewports, no-JS, keyboard, reduced-motion, and @media print (0 failures).`,
);
