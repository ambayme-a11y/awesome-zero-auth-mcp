#!/usr/bin/env node
const ENDPOINTS = [
  ['Neolit World', 'https://neolit.ai/world/mcp'],
  ['Context7', 'https://mcp.context7.com/mcp'],
  ['DeepWiki', 'https://mcp.deepwiki.com/mcp'],
  ['Cloudflare Docs', 'https://docs.mcp.cloudflare.com/mcp'],
  ['Astro Docs', 'https://mcp.docs.astro.build/mcp'],
  ['Desvela ARD', 'https://registry.desvela.dev/mcp'],
]
for (const [name, url] of ENDPOINTS) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'zero-auth-check', version: '1.0' } } }),
    })
    console.log(`${res.ok ? 'OK  ' : 'WARN'} ${res.status} | ${name.padEnd(18)} | ${url}`)
  } catch (e) {
    console.log(`ERR  --- | ${name.padEnd(18)} | ${url} (${e.message})`)
  }
}
