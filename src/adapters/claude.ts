import { MCPManifest } from "../types.js"

type ClaudeExtension = {
  mcpServer?: string
}

function parseClaudeExtension(value: unknown): ClaudeExtension | undefined {
  if (!value || typeof value !== "object") return undefined
  const record = value as Record<string, unknown>
  return {
    mcpServer: typeof record["mcpServer"] === "string" ? (record["mcpServer"] as string) : undefined
  }
}

export function toClaude(manifest: MCPManifest) {
  const claude = parseClaudeExtension(manifest.extensions?.["x-claude"])

  return {
    name: manifest.id,
    version: manifest.version,
    description: manifest.description,
    tools: manifest.tools,
    transport: manifest.interfaces?.transport?.[0] ?? "stdio",
    server: claude?.mcpServer ?? null
  }
}
