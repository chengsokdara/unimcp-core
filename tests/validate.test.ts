import { describe, expect, it } from "vitest"
import { validateManifest } from "../src/validate.js"
import type { MCPManifest } from "../src/types.js"

describe("validateManifest", () => {
  const baseManifest: MCPManifest = {
    schemaVersion: "1.0",
    id: "example",
    name: "Example Tool",
    version: "1.0.0",
    tools: {
      ping: {
        summary: "Ping",
        parameters: {
          message: { type: "string" }
        }
      }
    }
  }

  it("accepts a valid manifest", () => {
    expect(validateManifest(baseManifest)).toBe(true)
  })

  it("throws for invalid manifest", () => {
    const invalidManifest = { ...baseManifest, tools: {} }
    expect(() => validateManifest(invalidManifest as MCPManifest)).toThrowError()
  })
})
