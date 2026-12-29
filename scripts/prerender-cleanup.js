import { copyFileSync, existsSync, rmSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')

const privateAndAliasRoutes = [
    path.join(dist, 'projects/hub'),
    path.join(dist, 'projects/password-page'),
    path.join(dist, 'projects/index.html'),
    path.join(dist, 'projects/av'),
    path.join(dist, 'projects/AV'),
    path.join(dist, 'projects/solve'),
]

for (const target of privateAndAliasRoutes) {
    if (existsSync(target)) {
        rmSync(target, { recursive: true, force: true })
    }
}

const public404 = path.resolve('public/404.html')
const dist404 = path.join(dist, '404.html')
if (existsSync(public404)) {
    copyFileSync(public404, dist404)
}
