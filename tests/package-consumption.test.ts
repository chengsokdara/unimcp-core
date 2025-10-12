import { describe, expect, it } from "vitest"
import { createRequire } from "node:module"
import { URL, fileURLToPath } from "node:url"

const requireFromHere = createRequire(import.meta.url)
const distEsmPath = new URL("../dist/index.js", import.meta.url)
const distCjsPath = fileURLToPath(new URL("../dist/index.cjs", import.meta.url))

describe("published bundle interop", () => {
  it("loads the built ESM bundle", async () => {
    const module = await import(distEsmPath.href)
    expect(typeof module.validateManifest).toBe("function")
  })

  it("loads the built CJS bundle", () => {
    const module = requireFromHere(distCjsPath)
    expect(typeof module.validateManifest).toBe("function")
  })
})
