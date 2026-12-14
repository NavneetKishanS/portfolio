// Builds the crawlable copies of the site from the project data: one static page
// per project, the sitemap, llms-full.txt and the project list in llms.txt.
// The app uses hash routes, which search engines do not index separately.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const pub = path.join(root, "public");
const data = path.join(root, "src/data/projects");
const SITE = "https://navneetkishan.me";
const NAME = "Navneet Kishan Srinivasan";

function load(file) {
  const src = fs.readFileSync(path.join(data, `${file}.js`), "utf8").replace(/^export default .*$/m, "");
  return vm.runInNewContext(`${src}\n${file};`, { process: { env: { PUBLIC_URL: "" } } });
}

const index = fs.readFileSync(path.join(data, "index.js"), "utf8");
const files = Object.fromEntries([...index.matchAll(/import (\w+) from "\.\/(\w+)";/g)].map((m) => [m[1], m[2]]));
const order = index.match(/const projects = \[([\s\S]*?)\];/)[1].match(/\w+/g);
const projects = order.map((name) => load(files[name]));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const links = (p) =>
  [["Source code", p.githubUrl], ["Project site", p.siteUrl], ["Live demo", p.liveUrl]].filter(([, url]) => url);
const write = (file, text) => {
  fs.mkdirSync(path.dirname(path.join(pub, file)), { recursive: true });
  fs.writeFileSync(path.join(pub, file), text);
};

function page({ url, title, description, image, jsonLd, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${NAME}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:32px 20px;color:#14161a}a{color:#0a5fc4}img{max-width:100%}</style>
</head>
<body>
<p><a href="/">${NAME}</a> · <a href="/projects/">All projects</a></p>
<main>
${body}
</main>
</body>
</html>
`;
}

const person = { "@type": "Person", "@id": `${SITE}/#person`, name: NAME, alternateName: "Navneet Kishan", url: SITE };

for (const p of projects) {
  const url = `${SITE}/projects/${p.slug}/`;
  const sections = (p.sections || [])
    .map((s) => `<h2>${esc(s.heading)}</h2>${(s.body || []).map((t) => `<p>${esc(t)}</p>`).join("")}${s.list ? list(s.list) : ""}`)
    .join("\n");
  write(
    `projects/${p.slug}/index.html`,
    page({
      url,
      title: `${p.title} | ${NAME}`,
      description: p.summary,
      image: p.thumbnail ? SITE + p.thumbnail : `${SITE}/preview.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: p.title,
        description: p.summary,
        url,
        keywords: (p.techStack || []).join(", "),
        contributor: person,
      },
      body: `<h1>${esc(p.title)}</h1>
<p>${esc(p.dates)} · ${esc((p.techStack || []).join(", "))}</p>
<p><a href="/#/project/${p.slug}">Open the interactive page</a>${links(p)
        .map(([label, href]) => ` · <a href="${esc(href)}">${label}</a>`)
        .join("")}</p>
<h2>Overview</h2>
${list(p.description || [])}
${sections}`,
    })
  );
}

write(
  "projects/index.html",
  page({
    url: `${SITE}/projects/`,
    title: `Projects by ${NAME} (Navneet Kishan)`,
    description: `All ${projects.length} projects by Navneet Kishan Srinivasan in AI, machine learning, healthcare and software engineering.`,
    image: `${SITE}/preview.png`,
    jsonLd: { "@context": "https://schema.org", "@type": "CollectionPage", name: `Projects by ${NAME}`, author: person },
    body: `<h1>Projects by ${NAME}</h1>\n<ul>${projects
      .map((p) => `<li><a href="/projects/${p.slug}/">${esc(p.title)}</a>: ${esc(p.summary)}</li>`)
      .join("")}</ul>`,
  })
);

const urls = [`${SITE}/`, `${SITE}/projects/`, ...projects.map((p) => `${SITE}/projects/${p.slug}/`)];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);

// llms.txt: only the project list is generated, the rest is written by hand
const llmsPath = path.join(pub, "llms.txt");
const llms = fs
  .readFileSync(llmsPath, "utf8")
  .replace(
    /## Projects\n[\s\S]*?\n## Elsewhere/,
    () =>
      `## Projects\n${projects
        .map((p) => `- [${p.title}](${SITE}/projects/${p.slug}/) (${p.dates}): ${p.summary}`)
        .join("\n")}\n\n## Elsewhere`
  );
fs.writeFileSync(llmsPath, llms);

const detail = projects
  .map((p) => {
    const sections = (p.sections || [])
      .map((s) => `\n### ${s.heading}\n${[...(s.body || []), ...(s.list || []).map((i) => `- ${i}`)].join("\n")}`)
      .join("\n");
    return `## ${p.title}\n\nDates: ${p.dates}\nTechnologies: ${(p.techStack || []).join(", ")}\nPage: ${SITE}/projects/${p.slug}/\n${links(p)
      .map(([label, href]) => `${label}: ${href}\n`)
      .join("")}\n${(p.description || []).map((d) => `- ${d}`).join("\n")}\n${sections}`;
  })
  .join("\n\n");
write("llms-full.txt", `${llms.split("## Projects")[0]}# Projects in detail\n\n${detail}\n`);

console.log(`SEO files written for ${projects.length} projects`);
