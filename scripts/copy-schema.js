#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { exit } from "node:process"

const __dirname = dirname(fileURLToPath(import.meta.url))
const sourceDir = join(__dirname, "..", "src", "schema")
const targetDir = join(__dirname, "..", "dist", "schema")

if (!existsSync(sourceDir)) {
  exit(0)
}

mkdirSync(targetDir, { recursive: true })

for (const entry of readdirSync(sourceDir)) {
  const source = join(sourceDir, entry)
  const target = join(targetDir, entry)
  const stats = statSync(source)
  if (stats.isFile()) {
    copyFileSync(source, target)
  }
}
