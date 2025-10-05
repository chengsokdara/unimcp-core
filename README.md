# unimcp-core

Core utilities for working with Universal MCP manifests, including validation helpers, schema fetchers, and adapters for popular AI tool ecosystems.

## Installation

```bash
npm install unimcp-core
```

## Usage

```ts
import { validateManifest, toChatGPT } from "unimcp-core"

const manifest = await fetchManifest("example-module")
validateManifest(manifest)
const chatGPTManifest = toChatGPT(manifest)
```

## License

MIT
