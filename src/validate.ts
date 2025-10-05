import { Ajv } from "ajv"
import type { ErrorObject } from "ajv"
import metaDraft7 from "ajv/dist/refs/json-schema-draft-07.json" with { type: "json" }
import addMetaSchema2020 from "ajv/dist/refs/json-schema-2020-12/index.js"
import meta2020 from "ajv/dist/refs/json-schema-2020-12/schema.json" with { type: "json" }
import schema from "./schema/ums-v1.schema.json" with { type: "json" }
import { MCPManifest } from "./types.js"

const ajv = new Ajv({ allErrors: true, meta: false, strict: false })
type AjvMetaRegistrar = (this: Ajv, $data?: boolean) => Ajv
(addMetaSchema2020 as unknown as AjvMetaRegistrar).call(ajv)
function registerMeta(meta: unknown) {
  if (!meta || typeof meta !== "object") return
  const typedMeta = meta as Record<string, unknown>
  const maybeId = (typedMeta as { $id?: unknown }).$id
  const id = typeof maybeId === "string" ? maybeId : undefined
  if (!id || !ajv.getSchema(id)) {
    ajv.addMetaSchema(typedMeta as any)
  }
}

registerMeta(metaDraft7)
registerMeta(meta2020)
const validateSchema = ajv.compile(schema)

function formatErrors(errors: ErrorObject[] = []) {
  return errors
    .map(err => {
      const path = err.instancePath || err.schemaPath || "(root)"
      const message = err.message ?? ""
      return `${path} ${message}`.trim()
    })
    .join("\n")
}

export function validateManifest(manifest: MCPManifest) {
  const valid = validateSchema(manifest)
  if (!valid) {
    const errors = formatErrors(validateSchema.errors ?? [])
    throw new Error("Invalid MCP manifest:\n" + errors)
  }
  return true
}
