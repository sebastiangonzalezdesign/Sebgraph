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

console.log(`Validated ${requiredFiles.length} public Markdown and index resources`)
