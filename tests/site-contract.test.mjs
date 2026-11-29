import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
function read(relativePath) {
  return readFileSync(join(projectRoot, relativePath), "utf8");
}

test("the orange homepage states its promise and gives visitors a clear next step", () => {
  const homepage = read("app/page.tsx");
  const site = read("components/gerhard-site.tsx");

  assert.match(homepage, /<GerhardHome \/>/);
  assert.match(site, /<h1>Minder giswerk\.<br \/><span>Meer grip\.<\/span><\/h1>/);
  assert.match(site, /href="#contact"/);
  assert.match(site, /href="#diensten"/);
  assert.match(site, /href="\/contact"/);
});

test("all customer-facing imagery is owned by the project rather than generic stock URLs", () => {
  const source = read("components/gerhard-site.tsx");
  const requiredAssets = [
    "public/images/gerhard-studio-orange.webp",
    "public/images/gerhard-dashboard.webp",
    "public/images/gerhard-social-orange.jpg",
  ];

  assert.doesNotMatch(source, /images\.unsplash\.com/);
  for (const asset of requiredAssets) {
    assert.equal(existsSync(join(projectRoot, asset)), true, `${asset} must be project-owned`);
  }
});

test("the homepage data example is an accessible interactive visualization", () => {
  const example = read("components/gerhard-interactions.tsx");

  assert.match(example, /role="tablist"/);
  assert.match(example, /role="tab"/);
  assert.match(example, /role="tabpanel"/);
  assert.match(example, /<svg viewBox="0 0 480 258" role="img" aria-label=/);
  assert.match(example, /example\.values\.map/);
});

test("images reserve layout space and only above-fold visuals load eagerly", () => {
  const site = read("components/gerhard-site.tsx");

  assert.match(site, /import Image from "next\/image"/);
  assert.match(site, /width=\{1122\} height=\{1402\}/);
  assert.match(site, /sizes="\(max-width: 767px\) 70vw/);
  assert.match(site, /preload fetchPriority="high"/);
  assert.doesNotMatch(site, /<img\b/);
});

test("motion adds meaning without excluding visitors who prefer reduced motion", () => {
  const site = read("components/gerhard-site.tsx");
  const interactions = read("components/gerhard-interactions.tsx");
  const css = read("components/gerhard-site.css");

  assert.ok((site.match(/data-gm-reveal/g) ?? []).length >= 6);
  assert.match(interactions, /prefers-reduced-motion: reduce/);
  assert.match(interactions, /IntersectionObserver/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test("navigation stays readable before the client motion controller starts", () => {
  const css = read("components/gerhard-site.css");
  const baseHeader = css.match(/\.gm-header\s*\{([^}]+)\}/)?.[1] ?? "";

  assert.match(baseHeader, /display:\s*flex/);
  assert.match(baseHeader, /border-bottom:/);
});

test("the mobile menu exposes its state and supports keyboard dismissal", () => {
  const css = read("components/gerhard-site.css");
  const menu = read("components/gerhard-interactions.tsx");

  assert.match(menu, /aria-expanded=\{open\}/);
  assert.match(menu, /event\.key === "Escape"/);
  assert.match(menu, /setOpen\(false\)/);
  assert.match(menu, /querySelector\("button"\)\?\.focus\(\)/);
  assert.match(css, /\.gm-mobile-menu \{ display: none; \}/);
  assert.match(css, /\.gm-mobile-menu \{ display: block; \}/);
});

test("every public route owns concise metadata for trustworthy search previews", () => {
  const routePages = [
    "app/page.tsx",
    "app/diensten/page.tsx",
    "app/werkwijze/page.tsx",
    "app/expertise/page.tsx",
    "app/over-mij/page.tsx",
    "app/cases/page.tsx",
    "app/contact/page.tsx",
    "app/privacy/page.tsx",
  ];

  for (const routePage of routePages) {
    assert.equal(existsSync(join(projectRoot, routePage)), true, `${routePage} must exist`);
    const source = read(routePage);
    assert.match(source, /export const metadata(?:\s*:\s*Metadata)?\s*=/);
    const title =
      source.match(/gerhardMetadata\("([^"]+)"/)?.[1] ??
      source.match(/title:\s*"([^"]+)"/)?.[1];
    assert.ok(title, `${routePage} must define a literal title`);
    assert.ok(title.length <= 70, `${routePage} title is ${title.length} characters`);
  }

  const layout = read("app/layout.tsx");
  assert.match(layout, /metadataBase:/);
  assert.match(layout, /openGraph:/);
  assert.match(layout, /email:\s*"contact@magisintel\.nl"/);
  assert.match(layout, /gerhard-social-orange\.jpg/);
  assert.doesNotMatch(layout, /jgmagis@hotmail\.com|magis-signal-hero\.webp/);

  const metadataHelper = read("components/gerhard-site.tsx");
  assert.match(metadataHelper, /alternates:\s*\{ canonical: path \}/);
  assert.match(metadataHelper, /type:\s*"website"/);
  assert.match(metadataHelper, /siteName\s*:/);
  assert.match(metadataHelper, /twitter:/);
  assert.match(metadataHelper, /card:\s*"summary_large_image"/);

  const privacyMetadataHelper = read("app/metadata.ts");
  assert.match(privacyMetadataHelper, /canonical:\s*path/);
  assert.match(privacyMetadataHelper, /type:\s*"website"/);
  assert.match(privacyMetadataHelper, /siteName,/);
  assert.match(privacyMetadataHelper, /twitter:/);
  assert.match(privacyMetadataHelper, /card:\s*"summary_large_image"/);

  const packageJson = JSON.parse(read("package.json"));
  const packageLock = JSON.parse(read("package-lock.json"));
  assert.equal(packageJson.dependencies.next, "^16.4.6");
  assert.equal(packageLock.packages["node_modules/next"].version, "16.4.6");
});

test("the site exposes crawl, recovery, and accessibility essentials", () => {
  const layout = read("app/layout.tsx");
  const routes = new Set([
    "/",
    "/diensten",
    "/werkwijze",
    "/expertise",
    "/cases",
    "/over-mij",
    "/contact",
    "/privacy",
  ]);

  assert.equal(existsSync(join(projectRoot, "app/sitemap.ts")), true);
  assert.equal(existsSync(join(projectRoot, "app/robots.ts")), true);
  assert.equal(existsSync(join(projectRoot, "app/not-found.tsx")), true);
  assert.match(layout, /className="skip-link"/);
  assert.match(read("app/site.tsx"), /href="\/privacy"/);

  for (const shell of ["components/gerhard-site.tsx", "app/site.tsx"]) {
    const source = read(shell);
    const targets = new Set(
      [...source.matchAll(/href="(\/[^"#]*)/g)].map(([, path]) => path),
    );
    assert.ok(targets.size >= 3, `${shell} must expose at least three internal links`);
    for (const target of targets) {
      assert.ok(routes.has(target), `${shell} links to missing route ${target}`);
    }
    assert.doesNotMatch(source, /cdn-cgi\/l\/email-protection/);
  }
});

test("privacy and recovery pages expose publication essentials", () => {
  const privacy = read("app/privacy/page.tsx");
  const notFound = read("components/gerhard-site.tsx");
  const layout = read("app/layout.tsx");

  assert.match(privacy, /Grondslag/);
  assert.match(privacy, /24 maanden/);
  assert.match(privacy, /7 jaar/);
  assert.match(privacy, /doorgifte/i);
  assert.match(privacy, /niet verplicht/i);
  assert.match(privacy, /overdraagbaarheid/i);
  assert.match(notFound, /GerhardNotFound/);
  assert.match(notFound, /href="\/"/);
  assert.match(notFound, /href="\/contact"/);
  assert.match(layout, /className="skip-link"/);
});
