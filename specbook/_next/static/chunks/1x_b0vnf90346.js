(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9754,a=>{"use strict";let b={name:"Specbook",tagline:"Developer Documentation & Knowledge Base",description:"A fast, static-ready documentation portal and knowledge base template built with Next.js App Router, TypeScript and Tailwind CSS.",url:"https://example.com",locale:"en_US",twitterHandle:"@specbookdocs",announcement:{badge:"v2.0",text:"Specbook 2.0 is live with versioned sidebars, instant Cmd+K search and an interactive API explorer.",href:"/changelog/"},versions:["v2.0","v1.0"],defaultVersion:"v2.0",theme:{brand:"#059669",brandHover:"#047857",brandSoft:"#ecfdf5",brandDark:"#34d399",brandSoftDark:"#064e3b",accent:"#0284c7"},nav:[{label:"Docs",href:"/docs/introduction/"},{label:"Guides",href:"/guides/"},{label:"API Reference",href:"/api-reference/"},{label:"Changelog",href:"/changelog/"},{label:"FAQ",href:"/faq/"}],hero:{title:"Documentation your developers actually enjoy reading.",subtitle:"Ship versioned product docs, searchable knowledge bases and interactive API references from one typed configuration file—with zero backend dependencies.",primaryCta:{label:"Read Quickstart",href:"/docs/introduction/"},secondaryCta:{label:"Explore API Reference",href:"/api-reference/"},codePreview:[{label:"Next.js",language:"ts",code:`import { createClient } from "@specbook/sdk";

export const docs = createClient({
  project: "acme-platform",
  version: "v2.0",
  searchIndex: true,
});

const results = await docs.search("webhooks", { limit: 5 });`},{label:"CLI",language:"bash",code:`# Initialize a new documentation workspace
npx specbook init my-docs --template nextjs

# Build static search index and export HTML
npm run build`},{label:"REST",language:"bash",code:`curl -s https://api.example.com/v2/documents?version=v2.0 \\
  -H "Authorization: Bearer sb_live_9f8a2c..." \\
  -H "Accept: application/json"`}]},topics:[{title:"Getting Started",description:"Install the workspace, configure site metadata and publish your first documentation page in minutes.",href:"/docs/introduction/",count:"3 articles",icon:"rocket"},{title:"Routing & Navigation",description:"Organize versioned sidebars, breadcrumbs, prev/next links and nested documentation trees.",href:"/docs/routing-and-navigation/",count:"3 articles",icon:"compass"},{title:"Theming & Dark Mode",description:"Customize brand colors, typography and zero-flash light/dark mode from a single config file.",href:"/docs/theming-and-dark-mode/",count:"2 articles",icon:"palette"},{title:"Instant Search",description:"Client-side Cmd+K modal indexing articles, headings, guides, API endpoints and release notes.",href:"/docs/search-indexing/",count:"2 articles",icon:"search"},{title:"API Reference",description:"Interactive endpoint explorer with method filters, response schemas, code tabs and mock requests.",href:"/api-reference/",count:"6 endpoints",icon:"terminal"},{title:"Static Deployment",description:"Export pure HTML, CSS and JavaScript to Cloudflare Pages, Vercel, Netlify, GitHub Pages or S3.",href:"/docs/static-export/",count:"2 articles",icon:"cloud"}],footer:{columns:[{title:"Documentation",links:[{label:"Introduction",href:"/docs/introduction/"},{label:"Installation",href:"/docs/installation/"},{label:"Configuration",href:"/docs/configuration/"},{label:"Upgrading to v2.0",href:"/docs/upgrading-to-v2/"}]},{title:"Resources",links:[{label:"Guides & Tutorials",href:"/guides/"},{label:"API Reference",href:"/api-reference/"},{label:"Changelog",href:"/changelog/"},{label:"FAQ",href:"/faq/"}]},{title:"Deployment",links:[{label:"Static Export",href:"/docs/static-export/"},{label:"Custom Domains",href:"/docs/custom-domains/"},{label:"Theming Guide",href:"/docs/theming-and-dark-mode/"},{label:"Search Indexing",href:"/docs/search-indexing/"}]}],copyright:"© 2026 Specbook Documentation Template. All sample content is fictional."}},c=[{slug:"introduction",title:"Introduction",description:"Learn how Specbook structures versioned documentation, interactive code blocks and client-side search.",section:"Getting Started",versions:["v2.0","v1.0"],updatedAt:"Dec 28, 2026",readingTime:"3 min read",blocks:[{type:"paragraph",text:"Specbook is a static-first documentation and knowledge base template built on Next.js App Router, React 19, TypeScript and Tailwind CSS v4. It is designed for developer tools, SaaS products, SDKs and internal engineering portals that want fast page loads without maintaining a CMS or search server."},{type:"callout",tone:"tip",title:"Zero runtime infrastructure required",body:"Every page, sidebar tree, API endpoint and search index is statically generated at build time. Host the resulting /out folder on any static provider or CDN."},{type:"heading",id:"key-capabilities",level:2,text:"Key capabilities"},{type:"list",items:["Versioned sidebar navigation supporting multiple product releases (v2.0 and v1.0 out of the box).","Instant Cmd+K / Ctrl+K search modal covering articles, section headings, guides and API endpoints.","Three-column documentation reader with sticky navigation and scroll-spy table of contents.","Interactive API Reference explorer with method filters, response tabs and simulated mock requests.","Single typed configuration file (src/config/site.ts) controlling brand tokens, copy and content."]},{type:"heading",id:"architecture-overview",level:2,text:"Architecture overview"},{type:"paragraph",text:"Content is modeled as strongly typed blocks in TypeScript. This eliminates fragile markdown parsing mismatches during static export while giving you compile-time validation for every link, heading ID, callout tone and code snippet."},{type:"table",headers:["Directory","Purpose","Edit frequency"],rows:[["src/config/site.ts","Brand settings, docs articles, guides, API specs and changelog","Daily"],["src/components/","Reusable reader blocks, search modal, header, sidebar and TOC","As needed"],["src/app/","App Router pages, static params, sitemap and robots routes","Rarely"],["src/app/globals.css","CSS variables, dark mode tokens and typography defaults","Once"]]}]},{slug:"installation",title:"Installation",description:"Set up your local Specbook environment, install dependencies and launch the development server.",section:"Getting Started",versions:["v2.0","v1.0"],updatedAt:"Dec 28, 2026",readingTime:"4 min read",blocks:[{type:"paragraph",text:"Before getting started, ensure you have Node.js 20.9 or newer installed on your machine along with npm, pnpm or yarn."},{type:"heading",id:"install-dependencies",level:2,text:"Install dependencies"},{type:"tabs",tabs:[{label:"npm",language:"bash",code:`cd source
npm install
npm run dev`},{label:"pnpm",language:"bash",code:`cd source
pnpm install
pnpm dev`},{label:"yarn",language:"bash",code:`cd source
yarn install
yarn dev`}]},{type:"heading",id:"verify-setup",level:2,text:"Verify your local build"},{type:"steps",steps:[{title:"Open the dev server",body:"Visit http://localhost:3000 in your browser. Press Cmd+K (or Ctrl+K) to test the global search modal."},{title:"Run TypeScript and ESLint checks",body:"Execute npm run lint to verify zero warnings or type mismatches before committing changes."},{title:"Generate a static export",body:"Run npm run build. Next.js will output pre-rendered HTML files into the source/out directory."}]},{type:"callout",tone:"info",title:"Strict TypeScript enabled",body:"The project ships with strict: true in tsconfig.json so invalid doc slugs, missing headings or malformed API parameters are caught immediately."}]},{slug:"configuration",title:"Configuration",description:"Customize product branding, navigation links, versions and theme colors in src/config/site.ts.",section:"Getting Started",versions:["v2.0","v1.0"],updatedAt:"Dec 27, 2026",readingTime:"5 min read",blocks:[{type:"paragraph",text:"Nearly every user-facing string, color token, documentation article and API endpoint is exported from src/config/site.ts. Editing this single file updates the home portal, sidebar, search index, sitemap and metadata simultaneously."},{type:"heading",id:"site-config-object",level:2,text:"The siteConfig object"},{type:"code",language:"ts",filename:"src/config/site.ts",code:`export const siteConfig = {
  name: "Acme Docs",
  tagline: "Platform Documentation",
  url: "https://docs.acme.example",
  versions: ['v2.0', 'v1.0'] as DocVersion[],
  theme: {
    brand: "#059669",
    brandHover: "#047857",
    brandSoft: "#ecfdf5",
    brandDark: "#34d399",
    brandSoftDark: "#064e3b",
    accent: "#0284c7",
  },
};`},{type:"heading",id:"configuration-fields",level:2,text:"Configuration reference"},{type:"table",headers:["Field","Type","Description"],rows:[["name","string","Displayed in the header, footer and HTML title template."],["url","string","Canonical base URL used for Open Graph, robots.txt and sitemap.xml."],["versions","DocVersion[]","Available versions in the header and sidebar version switcher."],["announcement","object","Top banner pill text and destination link."],["theme","object","CSS custom property hex values for light and dark themes."]]}]},{slug:"routing-and-navigation",title:"Routing & Navigation",description:"Manage versioned sidebar groups, automatic prev/next pagination and anchor table of contents.",section:"Core Concepts",versions:["v2.0","v1.0"],updatedAt:"Dec 26, 2026",readingTime:"4 min read",blocks:[{type:"paragraph",text:"Documentation routes are statically pre-generated via generateStaticParams() in src/app/docs/[slug]/page.tsx. Adding an entry to docsArticles automatically registers its route, sidebar item, search entry and sitemap URL."},{type:"heading",id:"version-filtering",level:2,text:"Version-aware sidebar"},{type:"paragraph",text:"Each article declares a versions array such as ['v2.0', 'v1.0'] or ['v2.0']. When a reader switches versions in the sidebar or header, articles exclusive to another release are filtered cleanly and legacy pages display a non-intrusive version notice."},{type:"code",language:"ts",filename:"src/config/site.ts",code:`{
  slug: "upgrading-to-v2",
  title: "Upgrading to v2.0",
  section: "Migration",
  versions: ['v2.0'],
  badge: "New",
  blocks: [ /* ... */ ],
}`},{type:"heading",id:"table-of-contents",level:2,text:"Automatic table of contents"},{type:"paragraph",text:"Every heading block with level 2 or 3 is automatically extracted into the right-hand On This Page panel. An IntersectionObserver tracks the reader's scroll position and highlights the active section."}]},{slug:"theming-and-dark-mode",title:"Theming & Dark Mode",description:"Configure zero-flash dark mode, brand CSS variables and accessible contrast ratios.",section:"Core Concepts",versions:["v2.0","v1.0"],updatedAt:"Dec 25, 2026",readingTime:"3 min read",blocks:[{type:"paragraph",text:"Specbook uses Tailwind CSS v4 class-based dark mode via @custom-variant dark (&:where(.dark, .dark *)). A small inline script in RootLayout reads localStorage before first paint so visitors never experience a light-mode flash."},{type:"heading",id:"brand-tokens",level:2,text:"Brand CSS variables"},{type:"code",language:"css",filename:"src/app/globals.css",code:`:root {
  --brand: #059669;
  --brand-hover: #047857;
  --brand-soft: #ecfdf5;
}

.dark {
  --brand: #34d399;
  --brand-soft: #064e3b;
}`},{type:"callout",tone:"warning",title:"Keep WCAG AA contrast in both themes",body:"When picking custom brand colors, choose a darker shade for light mode (e.g. 600-700) and a brighter shade for dark mode (e.g. 300-400) so links and badges remain easy to read."}]},{slug:"search-indexing",title:"Search Indexing",description:"Understand how the built-in Cmd+K search modal ranks documentation, headings and API endpoints.",section:"Core Concepts",versions:["v2.0"],updatedAt:"Dec 29, 2026",readingTime:"4 min read",badge:"v2.0",blocks:[{type:"paragraph",text:"Unlike documentation themes that require an external Algolia or Meilisearch subscription, Specbook builds an instant client-side index directly from your typed content arrays."},{type:"heading",id:"ranking-signals",level:2,text:"How results are ranked"},{type:"list",ordered:!0,items:["Exact title or HTTP endpoint path matches receive the highest relevance boost.","Section heading matches link directly to the anchor fragment (#heading-id).","Article descriptions, guide summaries and changelog notes provide secondary full-text coverage."]},{type:"heading",id:"keyboard-shortcuts",level:2,text:"Keyboard shortcuts"},{type:"table",headers:["Shortcut","Action"],rows:[["Cmd + K / Ctrl + K","Open or close the global search modal"],["/","Quickly focus search when not typing in an input"],["Arrow Up / Down","Move selection through search results"],["Enter","Navigate to the highlighted document or endpoint"],["Esc","Close the search modal"]]}]},{slug:"static-export",title:"Static Export",description:"Build and deploy Specbook as a pure static site to Vercel, Cloudflare Pages, Netlify or GitHub Pages.",section:"Deployment",versions:["v2.0","v1.0"],updatedAt:"Dec 28, 2026",readingTime:"3 min read",blocks:[{type:"paragraph",text:"Specbook ships with output: 'export' and trailingSlash: true in next.config.ts. Running npm run build generates clean index.html files for every route inside the /out folder."},{type:"heading",id:"build-commands",level:2,text:"Build & preview locally"},{type:"code",language:"bash",code:`npm run build
npx serve out -p 4173`},{type:"heading",id:"subpath-hosting",level:2,text:"Hosting under a subpath"},{type:"paragraph",text:"If you deploy to GitHub Pages under a repository subpath (for example /my-docs), add basePath: '/my-docs' to next.config.ts before building. Next.js automatically prefixes all Link components and static assets."}]},{slug:"custom-domains",title:"Custom Domains & SEO",description:"Configure canonical URLs, Open Graph metadata, robots.txt and sitemap.xml for production.",section:"Deployment",versions:["v2.0","v1.0"],updatedAt:"Dec 24, 2026",readingTime:"3 min read",blocks:[{type:"paragraph",text:"Update siteConfig.url in src/config/site.ts to your production domain (for example https://docs.yourproduct.com) before building so canonical links and sitemap entries point to the right host."},{type:"heading",id:"seo-checklist",level:2,text:"Pre-launch SEO checklist"},{type:"list",items:["Set siteConfig.url to your HTTPS production domain without a trailing slash.","Customize siteConfig.name, tagline and description for search snippets.","Verify /sitemap.xml and /robots.txt are present in the /out directory after build.","Confirm every documentation page has a concise, unique description field."]}]},{slug:"upgrading-to-v2",title:"Upgrading to v2.0",description:"Step-by-step migration guide from Specbook v1.0 to v2.0 including versioned sidebars and API Explorer.",section:"Migration",versions:["v2.0"],updatedAt:"Dec 29, 2026",readingTime:"5 min read",badge:"New",blocks:[{type:"paragraph",text:"Specbook v2.0 introduces version-aware sidebar filtering, interactive API mock responses and an upgraded Cmd+K search modal with keyboard navigation."},{type:"callout",tone:"danger",title:"Breaking change: versions field is now required",body:"Every DocArticle entry in src/config/site.ts must specify a non-empty versions array (e.g. ['v2.0'] or ['v2.0', 'v1.0'])."},{type:"heading",id:"migration-steps",level:2,text:"Migration steps"},{type:"steps",steps:[{title:"Add versions to each article",body:"Append versions: ['v2.0', 'v1.0'] to shared pages and ['v2.0'] to new release pages."},{title:"Update theme tokens",body:"Ensure brandDark and brandSoftDark are defined inside siteConfig.theme for dark mode contrast."},{title:"Rebuild and verify",body:"Run npm run lint && npm run build to confirm all routes compile cleanly."}]}]},{slug:"v1-legacy-notes",title:"v1.0 Legacy Notes",description:"Reference notes for teams still maintaining Specbook v1.0 documentation sites.",section:"Migration",versions:["v1.0"],updatedAt:"Sep 14, 2026",readingTime:"2 min read",badge:"Legacy",blocks:[{type:"callout",tone:"warning",title:"Legacy release documentation",body:"You are viewing documentation specific to v1.0. Switch to v2.0 in the sidebar for the latest features and API reference."},{type:"paragraph",text:"Specbook v1.0 used a single unversioned sidebar and basic keyword filtering. Existing v1.0 content blocks remain 100% compatible with the v2.0 renderer once the versions property is added."}]}],d=[{id:"list-documents",method:"GET",path:"/v2/documents",title:"List documents",tag:"Documents",auth:"Bearer Token",summary:"Returns a paginated list of published documentation articles filtered by version or section.",params:[{name:"version",location:"query",type:"string",required:!1,description:"Filter by version tag (e.g. v2.0)."},{name:"section",location:"query",type:"string",required:!1,description:"Filter by sidebar section slug."},{name:"limit",location:"query",type:"integer",required:!1,description:"Max items per page (1-100, default 20)."}],responses:[{status:200,label:"200 OK",body:`{
  "data": [
    {
      "id": "doc_01j8k2m",
      "slug": "introduction",
      "title": "Introduction",
      "version": "v2.0",
      "updated_at": "2026-12-28T10:15:00Z"
    },
    {
      "id": "doc_01j8k9q",
      "slug": "installation",
      "title": "Installation",
      "version": "v2.0",
      "updated_at": "2026-12-28T11:02:00Z"
    }
  ],
  "has_more": false,
  "total": 2
}`},{status:401,label:"401 Unauthorized",body:`{
  "error": {
    "code": "invalid_token",
    "message": "Provide a valid Bearer API token in the Authorization header."
  }
}`}],samples:[{label:"cURL",language:"bash",code:`curl -X GET "https://api.example.com/v2/documents?version=v2.0&limit=20" \\
  -H "Authorization: Bearer sb_live_example_token"`},{label:"TypeScript",language:"ts",code:`const res = await fetch("https://api.example.com/v2/documents?version=v2.0", {
  headers: { Authorization: "Bearer sb_live_example_token" },
});
const { data } = await res.json();`},{label:"Python",language:"python",code:`import requests

resp = requests.get(
    "https://api.example.com/v2/documents",
    params={"version": "v2.0", "limit": 20},
    headers={"Authorization": "Bearer sb_live_example_token"},
)
print(resp.json()["data"])`}],mockLatencyMs:64},{id:"create-document",method:"POST",path:"/v2/documents",title:"Create document",tag:"Documents",auth:"Bearer Token",summary:"Creates a new documentation draft in the specified workspace and release version.",params:[{name:"slug",location:"body",type:"string",required:!0,description:"URL-safe unique slug (lowercase letters and hyphens)."},{name:"title",location:"body",type:"string",required:!0,description:"Human-readable article title."},{name:"version",location:"body",type:"string",required:!0,description:"Target release version (e.g. v2.0)."},{name:"section",location:"body",type:"string",required:!1,description:"Sidebar group name."}],responses:[{status:201,label:"201 Created",body:`{
  "id": "doc_01j9x4p",
  "slug": "rate-limits",
  "title": "Rate Limits",
  "version": "v2.0",
  "status": "draft",
  "created_at": "2026-12-30T08:40:12Z"
}`},{status:400,label:"400 Bad Request",body:`{
  "error": {
    "code": "validation_error",
    "field": "slug",
    "message": "A document with slug 'rate-limits' already exists in v2.0."
  }
}`}],samples:[{label:"cURL",language:"bash",code:`curl -X POST "https://api.example.com/v2/documents" \\
  -H "Authorization: Bearer sb_live_example_token" \\
  -H "Content-Type: application/json" \\
  -d '{"slug":"rate-limits","title":"Rate Limits","version":"v2.0"}'`},{label:"TypeScript",language:"ts",code:`const res = await fetch("https://api.example.com/v2/documents", {
  method: "POST",
  headers: {
    Authorization: "Bearer sb_live_example_token",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ slug: "rate-limits", title: "Rate Limits", version: "v2.0" }),
});`},{label:"Python",language:"python",code:`resp = requests.post(
    "https://api.example.com/v2/documents",
    headers={"Authorization": "Bearer sb_live_example_token"},
    json={"slug": "rate-limits", "title": "Rate Limits", "version": "v2.0"},
)`}],mockLatencyMs:92},{id:"search-query",method:"GET",path:"/v2/search",title:"Query search index",tag:"Search",auth:"Public",summary:"Performs full-text prefix and fuzzy search across published docs, headings and API references.",params:[{name:"q",location:"query",type:"string",required:!0,description:"Search query string (minimum 2 characters)."},{name:"version",location:"query",type:"string",required:!1,description:"Limit results to a specific version."},{name:"limit",location:"query",type:"integer",required:!1,description:"Maximum number of hits (default 10)."}],responses:[{status:200,label:"200 OK",body:`{
  "query": "dark mode",
  "took_ms": 8,
  "hits": [
    {
      "slug": "theming-and-dark-mode",
      "title": "Theming & Dark Mode",
      "anchor": "#brand-tokens",
      "score": 0.98
    }
  ]
}`},{status:400,label:"400 Bad Request",body:`{
  "error": {
    "code": "query_too_short",
    "message": "Parameter 'q' must be at least 2 characters."
  }
}`}],samples:[{label:"cURL",language:"bash",code:'curl -s "https://api.example.com/v2/search?q=dark+mode&version=v2.0"'},{label:"TypeScript",language:"ts",code:`const res = await fetch("https://api.example.com/v2/search?q=dark+mode&version=v2.0");
const { hits } = await res.json();`},{label:"Python",language:"python",code:'resp = requests.get("https://api.example.com/v2/search", params={"q": "dark mode"})'}],mockLatencyMs:38},{id:"update-webhook",method:"PATCH",path:"/v2/webhooks/{id}",title:"Update webhook subscription",tag:"Webhooks",auth:"Bearer Token",summary:"Updates the destination URL or subscribed event list for an existing webhook.",params:[{name:"id",location:"path",type:"string",required:!0,description:"Unique webhook identifier (e.g. wh_01k9)."},{name:"events",location:"body",type:"string[]",required:!1,description:"Array of event names such as doc.published."},{name:"active",location:"body",type:"boolean",required:!1,description:"Pause or resume webhook deliveries."}],responses:[{status:200,label:"200 OK",body:`{
  "id": "wh_01k9",
  "url": "https://hooks.acme.example/docs",
  "events": ["doc.published", "release.created"],
  "active": true
}`},{status:404,label:"404 Not Found",body:`{
  "error": {
    "code": "not_found",
    "message": "Webhook wh_01k9 does not exist."
  }
}`}],samples:[{label:"cURL",language:"bash",code:`curl -X PATCH "https://api.example.com/v2/webhooks/wh_01k9" \\
  -H "Authorization: Bearer sb_live_example_token" \\
  -H "Content-Type: application/json" \\
  -d '{"active":true,"events":["doc.published","release.created"]}'`},{label:"TypeScript",language:"ts",code:`await fetch("https://api.example.com/v2/webhooks/wh_01k9", {
  method: "PATCH",
  headers: { Authorization: "Bearer sb_live_example_token", "Content-Type": "application/json" },
  body: JSON.stringify({ active: true }),
});`},{label:"Python",language:"python",code:`requests.patch(
    "https://api.example.com/v2/webhooks/wh_01k9",
    headers={"Authorization": "Bearer sb_live_example_token"},
    json={"active": True},
)`}],mockLatencyMs:75},{id:"revoke-token",method:"DELETE",path:"/v2/tokens/{id}",title:"Revoke API token",tag:"Tokens",auth:"Bearer Token",summary:"Immediately revokes a scoped read or write API token. Revoked tokens cannot be restored.",params:[{name:"id",location:"path",type:"string",required:!0,description:"Token identifier to revoke (e.g. tok_84a2)."}],responses:[{status:200,label:"200 OK",body:`{
  "id": "tok_84a2",
  "revoked": true,
  "revoked_at": "2026-12-30T09:12:44Z"
}`},{status:404,label:"404 Not Found",body:`{
  "error": {
    "code": "token_not_found",
    "message": "Token tok_84a2 was not found or already revoked."
  }
}`}],samples:[{label:"cURL",language:"bash",code:`curl -X DELETE "https://api.example.com/v2/tokens/tok_84a2" \\
  -H "Authorization: Bearer sb_live_example_token"`},{label:"TypeScript",language:"ts",code:`await fetch("https://api.example.com/v2/tokens/tok_84a2", {
  method: "DELETE",
  headers: { Authorization: "Bearer sb_live_example_token" },
});`},{label:"Python",language:"python",code:`requests.delete(
    "https://api.example.com/v2/tokens/tok_84a2",
    headers={"Authorization": "Bearer sb_live_example_token"},
)`}],mockLatencyMs:51}];a.s(["H",0,[{id:"quickstart-portal",title:"Launch a Product Docs Portal in 10 Minutes",summary:"Walk through branding, writing your first 5 articles and exporting a static bundle ready for production.",category:"Quickstart",difficulty:"Beginner",readingTime:"6 min",href:"/docs/installation/"},{id:"versioned-docs",title:"Structuring Multi-Version Documentation",summary:"Keep v1.0 and v2.0 guides side by side without duplicating shared concepts or breaking old bookmarks.",category:"Architecture",difficulty:"Intermediate",readingTime:"8 min",href:"/docs/routing-and-navigation/"},{id:"interactive-api",title:"Documenting REST APIs with Live Mock Payloads",summary:"Configure endpoint schemas, multi-language SDK snippets and zero-backend Try It responses.",category:"Architecture",difficulty:"Intermediate",readingTime:"7 min",href:"/api-reference/"},{id:"zero-flash-theming",title:"Customizing Brand Tokens & Dark Mode",summary:"Apply your design system palette across light and dark themes with zero layout shift or flash.",category:"Performance",difficulty:"Beginner",readingTime:"4 min",href:"/docs/theming-and-dark-mode/"},{id:"client-search",title:"Tuning Instant Client-Side Search",summary:"Optimize article titles, headings and descriptions so developers find answers in under 200ms.",category:"Performance",difficulty:"Intermediate",readingTime:"5 min",href:"/docs/search-indexing/"},{id:"static-security",title:"Hardening Static Docs & Custom Domains",summary:"Best practices for CSP headers, canonical SEO tags and read-only CDN deployments.",category:"Security",difficulty:"Advanced",readingTime:"6 min",href:"/docs/custom-domains/"}],"I",0,[{version:"v2.0.0",date:"December 29, 2026",title:"Versioned Sidebars, Cmd+K Search & Interactive API Explorer",summary:"A major architecture update focused on multi-version documentation and interactive developer workflows.",changes:[{type:"New",text:"Version selector in header and sidebar supporting v2.0 and v1.0 side-by-side."},{type:"New",text:"Interactive API Reference page with method filters and simulated mock responses."},{type:"New",text:"Global Cmd+K / Ctrl+K search modal with keyboard navigation and recent queries."},{type:"Improved",text:"Scroll-spy On This Page table of contents with smoother active state transitions."},{type:"Breaking",text:"DocArticle entries now require an explicit versions array in src/config/site.ts."}]},{version:"v1.8.0",date:"November 18, 2026",title:"Guides Hub & Multi-Language Code Tabs",summary:"Added structured tutorials filtering and synchronized code tab blocks for package managers.",changes:[{type:"New",text:"Dedicated /guides hub with category and difficulty filters."},{type:"New",text:"CodeTabs block supporting npm, pnpm, yarn, TypeScript and Python snippets."},{type:"Fixed",text:"Code block copy button tooltip alignment on narrow mobile screens."}]},{version:"v1.5.0",date:"October 4, 2026",title:"Zero-Flash Dark Mode & Accessibility Pass",summary:"Improved keyboard focus states, skip links and WCAG AA contrast ratios across all callouts.",changes:[{type:"Improved",text:"Pre-paint theme initialization script eliminates white flash on dark systems."},{type:"Improved",text:"Added aria-current indicators and keyboard-accessible mobile drawer navigation."},{type:"Fixed",text:"Long table cells inside prose containers now scroll horizontally cleanly."}]},{version:"v1.0.0",date:"August 12, 2026",title:"Initial Release",summary:"First public release of the Specbook static documentation template for Next.js and Tailwind CSS.",changes:[{type:"New",text:"Three-column docs layout, callouts, steps, tables and single-file configuration."},{type:"New",text:"Static export pipeline with automatic sitemap.xml and robots.txt generation."}]}],"S",0,b,"V",0,d,"d",0,c,"e",0,[{category:"Setup",question:"Does Specbook require a database, CMS or third-party search service?",answer:"No. All articles, guides, API specs and changelog entries live in TypeScript and compile into a static site. Search runs instantly in the browser with zero external API keys."},{category:"Setup",question:"Which Node.js and Next.js versions are supported?",answer:"Specbook runs on Next.js 16 (App Router), React 19, TypeScript 5 (strict mode) and Tailwind CSS v4. You need Node.js 20.9 or newer."},{category:"Customization",question:"How do I change the brand colors and logo?",answer:"Edit siteConfig.theme in src/config/site.ts to update primary and accent colors for both light and dark modes. The inline SVG mark in src/components/Logo.tsx can be swapped with your own SVG in seconds."},{category:"Customization",question:"Can I add more documentation versions besides v2.0 and v1.0?",answer:"Yes. Extend the DocVersion union type and siteConfig.versions array in src/config/site.ts, then tag your articles with the new version string."},{category:"Search & SEO",question:"How does the Cmd+K search modal index new articles?",answer:"Any article added to docsArticles, guide added to guides, or endpoint added to apiEndpoints is automatically indexed on the next build—no manual re-indexing step required."},{category:"Search & SEO",question:"Are sitemap.xml and Open Graph tags generated automatically?",answer:"Yes. src/app/sitemap.ts and src/app/robots.ts generate static SEO files during npm run build, and each doc page exports dynamic metadata from its title and description."},{category:"Deployment",question:"Where can I host the exported static site?",answer:"Anywhere that serves static HTML: Vercel, Cloudflare Pages, Netlify, GitHub Pages, AWS S3 + CloudFront, or your own Nginx server."},{category:"Deployment",question:"Are the fonts included under a commercial-friendly license?",answer:"Yes. Geist and Geist Mono are loaded via next/font/google and licensed under the SIL Open Font License 1.1."}],"t",0,["Getting Started","Core Concepts","Deployment","Migration"]])}]);