# SEO Audit — jalayoza.com

**Audit date:** 2026-12-21  
**Scope:** Repository source/build configuration and unauthenticated live checks of `https://jalayoza.com/`.  
**Preferred URL observed:** `https://jalayoza.com/` (apex domain).

## Executive summary

The site is a single-page Angular portfolio. The page has a title, description, semantic headings, responsive styling, and an accessible portrait. The live response is client-rendered: the initial HTML contains an empty `<app-root>` and loads the application bundle afterward.

The highest-priority issue is that live `/robots.txt`, `/sitemap.xml`, and an unknown path all return the same HTML document with status 200. Search crawlers therefore receive neither a valid robots file nor an XML sitemap, and unknown URLs can become soft 404s. The page also has no canonical URL, Open Graph/Twitter card metadata, or structured data.

The project contains no hosting or deployment configuration, so origin redirects and custom 404 behavior cannot be completed reliably from this repository alone.

## Scope and method

- Inspected Angular source, route definitions, build configuration, assets, package scripts, and repository hosting/deployment files.
- Checked live response headers and bodies for the homepage, `robots.txt`, `sitemap.xml`, the HTTP apex URL, `www`, an unknown path, and the CSS/JavaScript files referenced by the homepage.
- Did not access Google Search Console, analytics, server logs, authenticated profile data, or a field Core Web Vitals report.
- Could not determine the hosting origin from the repository. Cloudflare appears in response headers, but that does not identify the origin host or its deployment controls.

## Findings

| Priority | Area | Finding | Recommended action |
| --- | --- | --- | --- |
| Critical | Robots and sitemap | Live `/robots.txt` and `/sitemap.xml` both return HTTP 200 `text/html` and the same 1,648-byte Angular shell as `/`. Neither endpoint serves its intended format. | Add real static `public/robots.txt` and `public/sitemap.xml`; confirm the host serves static files before its SPA fallback. |
| High | 404 handling | `/does-not-exist-seo-audit` returns HTTP 200 and the Angular shell. This is a soft-404 risk. | Configure the host to return a true 404 response for unknown paths. Hosting rules are unavailable in this repository. |
| High | Canonicalization | The live homepage has no canonical link. HTTP apex redirects to HTTPS apex with 301. `www.jalayoza.com` did not resolve during the audit. | Add the apex canonical in the document head. Confirm DNS and a permanent `www` to apex redirect in the DNS/hosting account, or intentionally leave `www` unused. |
| High | Structured data | No JSON-LD is present. | Add factual `Person`, `ProfilePage`, and `WebSite` JSON-LD for the single portfolio page. Do not add `Service` or `BreadcrumbList` without corresponding pages/hierarchy. |
| High | Social metadata | No Open Graph or Twitter card tags are present. | Add title, description, canonical URL, image, image dimensions/type, and Twitter large-image card metadata. |
| Medium | Rendering/indexability | The initial response has an empty `<app-root>`; headings and profile copy are inserted by the Angular browser bundle. No `noindex` directive was found. Google can render JavaScript, but initial HTML crawlers see no page content. | Evaluate prerendering/SSR after the hosting target is known. Preserve the existing Angular framework. |
| Medium | Routes and duplicate content | `src/app/app.routes.ts` has no routes. The site is one page with fragment links; those fragments are sections, not separate canonical pages. | Keep one canonical URL in the sitemap. Do not create thin service pages without distinct original content. |
| Low | Title and description | A descriptive title and meta description are present, but they can align more closely with the supplied Senior Full-Stack Developer / Technical Lead positioning. | Refine the title and description naturally, without keyword stuffing. |
| Pass | Headings | The template has one primary H1 and section H2s with card-level H3s. | Keep one meaningful H1 and retain the current hierarchy. |
| Pass | Images | The portrait has descriptive alt text, intrinsic dimensions, and high fetch priority. Local image and resume files are present. | Keep the portrait eager because it is in the hero; maintain explicit dimensions to reduce layout shift. |
| Pass | Mobile | The stylesheet includes responsive breakpoints and reduced-motion handling. | Confirm with a real browser/device during final visual QA; this audit did not run a browser screenshot session. |
| Pass | HTTPS/assets | HTTP apex redirects to HTTPS apex. The live referenced CSS and JS return 200 with CSS and JavaScript content types. | Keep the current HTTPS behavior and hashed assets. |
| Unknown | Performance/Core Web Vitals | No lab or field performance data was available in the project or audit tools. The current production bundles are modest, but that alone does not establish passing CWV. | Review Search Console field data and run Lighthouse/PageSpeed after deployment. |
| Unknown | External links | The local internal navigation targets portfolio section IDs. A comprehensive status crawl of all third-party profile/project destinations was not completed. | Recheck public profile and project links periodically; do not let external review/profile pages determine canonical site URLs. |

## Local architecture and hosting observations

- Framework: standalone Angular application using Angular 22 and TypeScript 6.
- Router: configured, but its route array is empty.
- Build: Angular application builder outputs a browser bundle; no server or prerender builder is configured.
- Public assets: the Angular build copies `public/**` to the output root.
- Hosting/deployment: no Netlify, Vercel, Firebase, Cloudflare Pages, Apache, Nginx, Docker, or other deploy/redirect configuration was found in the repository.
- Live edge: Cloudflare response headers were observed. They do not reveal the hosting origin or confirm which account controls redirects/404s.

## Recommended content/page strategy

The existing one-page portfolio already has useful sections for About, Skills, Experience, Projects, Testimonials, Education, and Contact. Map relevant topics to these sections first. Separate Angular, Node.js, PHP, AI integration, services, blog, or project pages should be created only when there is enough distinct, accurate content to make each page useful.

