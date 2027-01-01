import fs from 'node:fs'
import path from 'node:path'

const repoRoot = process.cwd()
const publicRoot = path.join(repoRoot, 'public')
const contentRoot = path.join(publicRoot, 'content')

const requiredFiles = [
    'llms.txt',
    'llms-full.txt',
    'content/about.md',
    'content/experience.md',
    'content/skills.md',
    'content/projects.md',
    'content/role-matching.md',
    'content/projects/affirm.md',
    'content/projects/aleph.md',
    'content/projects/muik.md',
    'content/projects/startoken.md',
]

const expectedPublicCaseStudyLinks = [
    'https://sebastiangonzalez.design/projects/affirm',
    'https://sebastiangonzalez.design/projects/aleph',
    'https://sebastiangonzalez.design/projects/MUIK',
    'https://sebastiangonzalez.design/projects/startoken',
]

const expectedSitemapResources = [
    'llms.txt',
    'llms-full.txt',
    'content/about.md',
    'content/experience.md',
    'content/skills.md',
    'content/projects.md',
    'content/role-matching.md',
    'content/projects/affirm.md',
    'content/projects/aleph.md',
    'content/projects/muik.md',
    'content/projects/startoken.md',
]

const forbiddenPatterns = [
    '/projects/hub',
    '/projects/Hub',
    '/images/projects/hub',
    '/content/projects/hub.md',
    'Hub Design System',
    'password-page',
    'cruise itinerary',
]

function fail(message) {
    throw new Error(message)
}

for (const relative of requiredFiles) {
    const fullPath = path.join(publicRoot, relative)
    if (!fs.existsSync(fullPath)) {
        fail(`Required Markdown or index resource missing: ${relative}`)
    }
}

const forbiddenHubFile = path.join(contentRoot, 'projects', 'hub.md')
if (fs.existsSync(forbiddenHubFile)) {
    fail('Protected Hub Markdown resource must not exist')
}

const files = [
    ...requiredFiles
        .filter((relative) => relative.endsWith('.txt') || relative.endsWith('.md'))
        .map((relative) => path.join(publicRoot, relative)),
]

for (const file of files) {
    const text = fs.readFileSync(file, 'utf8')

    for (const pattern of forbiddenPatterns) {
        if (
            text.toLowerCase().includes(pattern.toLowerCase())
        ) {
            fail(`Protected or private content reference found in ${path.relative(repoRoot, file)}: ${pattern}`)
        }
    }

    const distRoot = path.join(repoRoot, 'dist')
    if (fs.existsSync(distRoot)) {
        for (const relative of requiredFiles) {
            const fullPath = path.join(distRoot, relative)
            if (!fs.existsSync(fullPath)) {
                fail(`Required public resource missing from production build: ${relative}`)
            }
        }

        if (fs.existsSync(path.join(distRoot, 'content', 'projects', 'hub.md'))) {
            fail('Protected Hub Markdown resource was copied into the production build')
        }
    }

    const markdownLinks = [...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map(
        (match) => match[1]
    )

    for (const link of markdownLinks) {
        if (/^(https?:|mailto:)/.test(link)) continue
        if (link.startsWith('/')) {
            if (link.startsWith('/content/') || link === '/llms.txt' || link === '/llms-full.txt') {
                const relative = link.startsWith('/content/')
                    ? link.slice(1)
                    : link.slice(1)
                if (!fs.existsSync(path.join(publicRoot, relative))) {
                    fail(`Broken public Markdown link in ${path.relative(repoRoot, file)}: ${link}`)
                }
            }
        }
    }
}

const llmsText = fs.readFileSync(path.join(publicRoot, 'llms.txt'), 'utf8')
const fullText = fs.readFileSync(path.join(publicRoot, 'llms-full.txt'), 'utf8')

for (const link of expectedPublicCaseStudyLinks) {
    if (!llmsText.includes(link) || !fullText.includes(link)) {
        fail(`Missing expected public case-study link in llms resources: ${link}`)
    }
}

const roleText = fs.readFileSync(
    path.join(publicRoot, 'content', 'role-matching.md'),
    'utf8'
)

for (const role of [
    'Senior Design Systems Designer',
    'Design Systems Designer',
    'Product Designer with Design Systems ownership',
    'UI/UX Designer or Senior UI Designer',
    'Technical Design Systems Designer',
    'Design Technologist',
    'Design Systems Engineer',
    'UX Engineer',
    'Design Engineer',
]) {
    if (!roleText.includes(role)) {
        fail(`Role-to-evidence mapping missing role: ${role}`)
    }
}

for (const limitation of [
    'Conventional Senior Frontend Engineer',
    'Independent projects demonstrate technical implementation',
    'engagement ended in December 2026',
]) {
    if (!roleText.includes(limitation) && !fullText.includes(limitation) && !fs.readFileSync(path.join(publicRoot, 'content', 'experience.md'), 'utf8').includes(limitation)) {
        fail(`Role evidence limitation missing: ${limitation}`)
    }
}

const sitemapPath = path.join(publicRoot, 'sitemap.xml')
if (!fs.existsSync(sitemapPath)) {
    fail('Required sitemap missing')
}

const sitemap = fs.readFileSync(sitemapPath, 'utf8')
if (!sitemap.includes('<urlset') || !sitemap.includes('</urlset>')) {
    fail('Sitemap is not a URL set XML document')
}

const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1]
)
const uniqueLocs = new Set(sitemapLocs)
if (uniqueLocs.size !== sitemapLocs.length) {
    fail('Sitemap contains duplicate URLs')
}

for (const relative of expectedSitemapResources) {
    const expected = `https://sebastiangonzalez.design/${relative}`
    if (!uniqueLocs.has(expected)) {
        fail(`Sitemap missing public Markdown resource: ${relative}`)
    }
}

for (const forbidden of [
    'https://sebastiangonzalez.design/projects/hub',
    'https://sebastiangonzalez.design/projects/Hub',
    'https://sebastiangonzalez.design/projects/password-page',
]) {
    if (sitemapLocs.includes(forbidden)) {
        fail(`Protected or unsupported URL included in sitemap: ${forbidden}`)
    }
}

const robots = fs.readFileSync(path.join(publicRoot, 'robots.txt'), 'utf8')
if (robots.includes('/content/') || robots.includes('/llms')) {
    fail('robots.txt blocks public Markdown resources')
}
if (!robots.includes('Disallow: /projects/hub') || !robots.includes('Disallow: /projects/password-page')) {
    fail('robots.txt no longer preserves protected-route exclusions')
}

console.log(`Validated ${requiredFiles.length} public Markdown and index resources`)
