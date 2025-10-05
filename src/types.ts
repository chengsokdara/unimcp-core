export interface MCPParameter {
  type: string
  description?: string
  optional?: boolean
}

export interface MCPReturn {
  type: string
  description?: string
}

export interface MCPTool {
  summary: string
  description?: string
  parameters: Record<string, MCPParameter>
  returns?: MCPReturn
  tags?: string[]
}

export interface MCPPub {
  name: string
  verified?: boolean
  contact?: string
}

export interface MCPSecurity {
  permissions?: string[]
  notes?: string
}

export interface MCPInterface {
  transport?: ("stdio" | "websocket" | "http")[]
  authentication?: ("none" | "api_key" | "oauth" | "bearer")[]
}

export interface MCPExample {
  tool: string
  exampleInput?: Record<string, unknown>
  exampleOutput?: Record<string, unknown>
  description?: string
}

export interface MCPManifest {
  schemaVersion: "1.0"
  id: string
  name: string
  version: string
  description?: string
  language?: string
  license?: string
  repository?: string
  homepage?: string
  publisher?: MCPPub
  capabilities?: string[]
  tools: Record<string, MCPTool>
  security?: MCPSecurity
  interfaces?: MCPInterface
  examples?: MCPExample[]
  extensions?: Record<string, unknown>
}
