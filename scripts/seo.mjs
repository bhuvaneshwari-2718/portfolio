import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { loadEnv } from 'vite'

const { SITE_URL } = { ...loadEnv('production', process.cwd(), ''), ...process.env }
const pages = {
  '/': '', '/about': 'About', '/skills': 'Skills', '/projects': 'Projects',
  '/projects/fulvoryn': 'Fulvoryn', '/projects/retriova': 'Retriova', '/projects/ai-rep': 'AI-REP',
  '/projects/anantivo-studio': 'Anantivo Studio', '/projects/consequenceai': 'ConsequenceAI',
  '/experience': 'Experience', '/playground': 'API Guardian', '/resume': 'Resume', '/contact': 'Contact',
}
const descriptions = {
  '/about': 'Meet Bhuvaneshwari M, a Java Full Stack Developer in Chennai.',
  '/skills': 'Explore Java, Spring Boot, React and database technologies used across the portfolio.',
  '/projects/fulvoryn': 'Multi-warehouse commerce, inventory reservations and Kafka order events with Java and React.',
  '/projects': 'Five projects covering fulfilment, API retry behavior, AI workflows and responsive interfaces.',
  '/projects/retriova': 'API failure simulation and recovery testing with Spring Boot, React, MySQL and MongoDB.',
  '/projects/ai-rep': 'Pharma-doctor workflows with role-specific dashboards and document retrieval.',
  '/projects/anantivo-studio': 'Responsive website concepts for healthcare, interior design, education and local businesses.',
  '/projects/consequenceai': 'A web app for interpreting scenarios and generating structured consequence analyses.',
  '/experience': 'Full-stack internship, computer science education and professional training.',
  '/playground': 'Run a client-side API retry simulation and compare unsafe and idempotent requests.',
  '/resume': 'Bhuvaneshwari M’s professional summary, internship and education.',
  '/contact': 'Contact Bhuvaneshwari M about full-stack development opportunities.',
}
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const index = await readFile('dist/index.html', 'utf8')
const origin = SITE_URL ? new URL(SITE_URL).origin : null
for (const [path, label] of Object.entries(pages)) {
  const title = escape((label ? label + ' | ' : '') + 'Bhuvaneshwari M — Java Full Stack Developer')
  const description = descriptions[path]
  let html = index.replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(property="og:title" content=")[^"]*/, '$1' + title)
  if (description) {
    html = html.replace(/((?:name="description"|property="og:description") content=")[^"]*/g, '$1' + escape(description))
  }
  if (origin) {
    const url = escape(origin + path)
    html = html.replace('</head>', '<link rel="canonical" href="' + url + '"><meta property="og:url" content="' + url + '"></head>')
  }
  const file = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  await writeFile(file, html)
}
const sitemap = origin ? 'Sitemap: ' + origin + '/sitemap.xml\n' : ''
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n' + sitemap)
if (origin) {
  const urls = Object.keys(pages).map(path => '<url><loc>' + escape(origin + path) + '</loc></url>').join('\n')
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n')
}
