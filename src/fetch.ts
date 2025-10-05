import { MCPManifest } from "./types.js"

const REGISTRY_URL = "https://registry.unimcp.dev"

export async function fetchManifest(id: string): Promise<MCPManifest> {
  const res = await fetch(`${REGISTRY_URL}/${id}/manifest.json`)
  if (!res.ok) throw new Error(`Manifest not found for ${id}`)
  return res.json()
}
