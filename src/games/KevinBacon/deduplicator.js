import { writeFile, readFile } from 'node:fs/promises'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const ilPath = new URL("./actors.json", import.meta.url)
const flPath = new URL("./deduped.json", import.meta.url)

const toBeProcessed = JSON.parse(await readFile(ilPath, 'utf-8'))

const unique = [...new Set(toBeProcessed)].sort()

await writeFile(flPath, JSON.stringify(unique, null, 2))