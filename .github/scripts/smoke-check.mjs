// Structural assertions about the built site, run by CI *and* locally via
// `pnpm verify`. Keeping one implementation is the point: this file exists
// because the checks used to live inline in deploy.yml, where nobody could run
// them before pushing — and a restructure duly broke one and failed the build
// after the fact.
//
// These are cheap guards against silent, total breakage. Per-link correctness is
// check-links.mjs's job, not this one's.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { API_ERRORS_URL, API_ERROR_TYPES } from '../../src/api-error-types.mjs';

const DIST = 'dist';
const errors = [];
const fail = (m) => errors.push(m);

const walk = (dir) =>
  readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// --- the build produced a site at all ---------------------------------------
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
// Redirect pages do not count towards the floor: there are more than 50 of them, so
// they alone would pass it on a build that lost every page of the documentation.
const contentPages = pages.filter((f) => !/<meta http-equiv="refresh"/i.test(readFileSync(f, 'utf8')));
console.log(`built ${pages.length} HTML pages, ${pages.length - contentPages.length} of them redirects`);
// Floor, not a target. 64 content pages on 2026-12-25; this only has to catch "the
// build silently emitted almost nothing", so leave generous headroom and raise it
// when it starts to bite.
if (contentPages.length < 50) fail(`expected at least 50 content pages, got ${contentPages.length}`);

// --- the things whose absence breaks the whole site -------------------------
for (const [path, why] of [
  ['pagefind/pagefind-entry.json', 'search index missing'],
  ['CNAME', 'CNAME missing — the custom domain would drop'],
  ['sitemap-index.xml', 'sitemap missing'],
]) {
  if (!existsSync(join(DIST, path))) fail(why);
}

// --- the URL scheme -----------------------------------------------------------
// Starlight builds its own hrefs and can emit a scheme that disagrees with
// build.format — the migration shipped exactly that bug on a green build. So
// assert a real sidebar link is an explicit .html URL.
const navProbe = join(DIST, 'en/concepts/product-types.html');
if (!existsSync(navProbe)) {
  fail(`nav probe page missing: ${relative(DIST, navProbe)} — update this check if the page moved`);
} else if (!readFileSync(navProbe, 'utf8').includes('href="/en/concepts/attributes.html"')) {
  fail('sidebar/nav links missing or not in the .html URL format');
}

// --- the light/dark toggle -----------------------------------------------------
// The theme's toggle calls StarlightThemeProvider, a global that Starlight's own
// inline script defines up to 0.42 and no longer does from 0.43. Without it the
// build is green and the toggle does nothing. So Starlight stays on 0.42 until a
// lucode-starlight release works without that global.
const callsProvider = /StarlightThemeProvider\.updatePickers\(/;
const definesProvider = /StarlightThemeProvider\s*=(?!=)/;
const withoutProvider = pages.filter((f) => {
  const html = readFileSync(f, 'utf8');
  return callsProvider.test(html) && !definesProvider.test(html);
});
if (withoutProvider.length) {
  fail(
    `the light/dark toggle is broken on ${withoutProvider.length} pages: lucode-starlight calls ` +
      'StarlightThemeProvider, which this Starlight version does not define',
  );
}

// --- redirects the product itself depends on ----------------------------------
// These three are linked from inside the app. They are permanent: an app build
// already loaded in someone's browser keeps requesting the old path long after
// the app's own links are updated. See pim-docs → content-structure.md (D-A).
for (const [from, to] of [
  ['en/distribution/templates.html', '/en/channels/templates.html'], // channel template editor
  ['en/administration/overview.html', '/en/organization-settings/overview.html'], // admin app user dashboard
  ['index.html', null],                                               // help centre + user dropdown
]) {
  const f = join(DIST, from);
  if (!existsSync(f)) {
    fail(`product deep-link target missing: /${from}`);
    continue;
  }
  if (to && !readFileSync(f, 'utf8').includes(to)) {
    fail(`/${from} no longer redirects to ${to}`);
  }
}

// --- the addresses the heavendata API names its errors with --------------------
// Every refused call links one. A listed type has a redirect page; 404.html sends any
// other type to the same place, and is the one rule for types added later.
for (const page of [...API_ERROR_TYPES.map((type) => `en/api/errors/${type}.html`), '404.html']) {
  const f = join(DIST, page);
  if (!existsSync(f) || !readFileSync(f, 'utf8').includes(API_ERRORS_URL)) {
    fail(`/${page} does not lead to ${API_ERRORS_URL}`);
  }
}

if (errors.length) {
  for (const e of errors) console.error(`::error::${e}`);
  console.error(`\n${errors.length} smoke check(s) failed`);
  process.exit(1);
}
console.log('smoke checks passed');
