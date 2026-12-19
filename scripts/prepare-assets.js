import { existsSync } from 'fs'
import { resolve } from 'path'

// The master public CV is served directly from public/cv-sebastian-gonzalez.pdf.
// This build step only validates that the single public source exists.
const cvPath = resolve(process.cwd(), 'public', 'cv-sebastian-gonzalez.pdf')

if (!existsSync(cvPath)) {
    console.log('CV PDF not found at public/cv-sebastian-gonzalez.pdf.')
}
