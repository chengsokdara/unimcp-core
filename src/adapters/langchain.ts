import { MCPManifest } from "../types.js"

export function toLangChain(manifest: MCPManifest) {
  return {
    id: manifest.id,
    description: manifest.description,
    tools: Object.entries(manifest.tools).map(([name, t]) => ({
      name,
      description: t.description,
      args: Object.entries(t.parameters).map(([k, v]) => ({
        name: k,
        type: v.type,
        optional: v.optional
      }))
    }))
  }
}
