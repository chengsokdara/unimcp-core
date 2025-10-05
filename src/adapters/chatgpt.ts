import { MCPManifest } from "../types.js"

type ChatGPTExtension = {
  api?: unknown
  logo?: string
  legal?: string
}

function parseChatGPTExtension(value: unknown): ChatGPTExtension | undefined {
  if (!value || typeof value !== "object") return undefined
  const record = value as Record<string, unknown>
  return {
    api: record["api"],
    logo: typeof record["logo"] === "string" ? (record["logo"] as string) : undefined,
    legal: typeof record["legal"] === "string" ? (record["legal"] as string) : undefined
  }
}

export function toChatGPT(manifest: MCPManifest) {
  const chatgpt = parseChatGPTExtension(manifest.extensions?.["x-chatgpt"])

  return {
    schema_version: manifest.schemaVersion,
    name_for_human: manifest.name,
    name_for_model: manifest.id,
    description_for_human: manifest.description ?? "",
    description_for_model: manifest.description ?? "",
    auth: { type: manifest.interfaces?.authentication?.[0] ?? "none" },
    api: chatgpt?.api ?? null,
    logo_url: chatgpt?.logo ?? null,
    contact_email: manifest.publisher?.contact ?? null,
    legal_info_url: chatgpt?.legal ?? null
  }
}
