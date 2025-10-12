import { Ajv } from "ajv"
import type { AnySchemaObject, ErrorObject } from "ajv"
import metaDraft7 from "ajv/dist/refs/json-schema-draft-07.json" with { type: "json" }
import addMetaSchema2020Module from "ajv/dist/refs/json-schema-2020-12/index.js"
import meta2020 from "ajv/dist/refs/json-schema-2020-12/schema.json" with { type: "json" }
import addFormatsModule from "ajv-formats"
import schema from "./schema/ums-v1.schema.json" with { type: "json" }
import { MCPManifest } from "./types.js"

const ajv = new Ajv({ allErrors: true, meta: false, strict: false })

type AjvMetaRegistrar = (this: Ajv, $data?: boolean) => Ajv
type AjvPlugin = (ajv: Ajv) => Ajv

function resolveFunction<T>(module: unknown): T | undefined {
  if (typeof module === "function") {
    return module as T
  }
  if (
    module &&
    typeof module === "object" &&
    typeof (module as { default?: unknown }).default === "function"
  ) {
    return (module as { default: unknown }).default as T
  }
  return undefined
}

const addFormats = resolveFunction<AjvPlugin>(addFormatsModule)
if (addFormats) {
  addFormats(ajv)
}

const addMetaSchema2020 = resolveFunction<AjvMetaRegistrar>(addMetaSchema2020Module)
if (addMetaSchema2020) {
  addMetaSchema2020.call(ajv)
}

function registerMeta(meta: unknown) {
  if (!meta || typeof meta !== "object") return
  const typedMeta = meta as Record<string, unknown>
  const maybeId = (typedMeta as { $id?: unknown }).$id
  const id = typeof maybeId === "string" ? maybeId : undefined
  if (!id || !ajv.getSchema(id)) {
    ajv.addMetaSchema(typedMeta as AnySchemaObject)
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
