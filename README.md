# Gemlib MCP Server (`gemlib-mcp`)

[![Glama MCP Server](https://glama.ai/mcp/servers/gemlib-app/gemlib-mcp/badge.svg)](https://glama.ai/mcp/servers/gemlib-app/gemlib-mcp)

> **One local library for every digital resource — managed by you, or by your AI agents.**

`gemlib-mcp` is the official open-source (MIT) stdio launcher for **Gemlib's built-in local MCP server**. It gives AI coding and productivity agents—including **Claude Code, Claude Desktop, Cursor, Codex CLI, Antigravity, Kiro CLI, Windsurf, and Zed**—direct access to **211 structured local tools** across your images, videos, audio, fonts, 3D models, design files, Markdown notes (Obsidian round-trip), prompts, Agent Skills, `DESIGN.md` specs, code snippets, GitHub repositories, shell commands, and bookmarks.

- **100% local stdio transport** — zero open network ports, zero cloud upload, zero cloud account.
- **Dual storage support** — works with both self-contained `.gblibrary` folders and **Linked Folders** (files stay in-place on your NAS, external drives, or Obsidian vaults without duplicating).
- **Cross-platform** — macOS (Apple Silicon & Intel, signed & notarized) and Windows (x64 & arm64, code-signed).

## Prerequisites

1. Install **Gemlib** on macOS or Windows (15-day full-featured free trial, no email required):  
   https://gemlib.app/download
2. Node.js 18+ (for `npx -y gemlib-mcp`), **or** point your MCP client directly at the bundled `gemlib` executable inside Gemlib.

## Quick Setup

### Claude Code

```bash
claude mcp add --scope user gemlib -- npx -y gemlib-mcp
```

### Codex CLI

```bash
codex mcp add gemlib -- npx -y gemlib-mcp
```

### Claude Desktop / Cursor / Windsurf / Antigravity / Zed

Add to your client's MCP configuration file (e.g. `claude_desktop_config.json`, `.cursor/mcp.json`, or `mcp_config.json`):

```json
{
  "mcpServers": {
    "gemlib": {
      "command": "npx",
      "args": ["-y", "gemlib-mcp"]
    }
  }
}
```

### Verify Binary Discovery

```bash
npx -y gemlib-mcp --which
```

## What Your AI Agents Can Do (211 Tools)

| Area | Example Tools | What It Enables |
|---|---|---|
| **Discover & Search** | `gemlib_search`, `gemlib_query`, `gemlib_list_tree`, `gemlib_get`, `gemlib_read_text` | Search across 20+ resource types by name, tags, color, shape, rating, camera/font metadata, or text |
| **Dual Storage & Linked Folders** | `gemlib_source_register`, `gemlib_source_resync`, `gemlib_ingest`, `gemlib_job_start` | Import folders or link external/NAS directories in-place without duplicating files |
| **Notes & Obsidian Round-Trip** | `gemlib_note_create`, `gemlib_note_read`, `gemlib_note_save`, `gemlib_note_links`, `gemlib_note_vault_import`, `gemlib_note_vault_export` | Read/write Markdown notes, traverse wikilinks & backlinks, and round-trip Obsidian vaults byte-for-byte |
| **Prompts, Skills & `DESIGN.md`** | `gemlib_skill_create`, `gemlib_design_md_measure`, `gemlib_list_versions`, `gemlib_diff_version` | Fetch versioned prompts, multi-file Agent Skills, and structured design systems directly into coding sessions |
| **Organize & Batch Metadata** | `gemlib_domain`, `gemlib_metadata_batch`, `gemlib_resource_lifecycle_batch` | Build cross-mode Collection trees, tag up to 256 items idempotently, manage smart folders & recoverable Trash |
| **Export & Packages** | `gemlib_export_batch`, `gemlib_gbpack_export`, `gemlib_gbpack_import` | Export mixed selections or share portable `.gbpack` resource bundles |

Full tool reference and workflows:
- Agent Skill repository (`SKILL.md` + auto-generated reference for all 211 tools): https://github.com/gemlib-app/gemlib-agent-skill
- Official AI Agents Guide: https://gemlib.app/ai-agents
- Full Documentation (9 languages): https://gemlib.app/docs/en/agents/overview/

## Security & Privacy Model

- **Stdio-only**: `gemlib-mcp` launches the local `gemlib mcp` subprocess directly via stdin/stdout—no HTTP listener, no local port exposed to other processes or the network.
- **No proprietary code bundled**: This npm package is a small MIT launcher that delegates to the locally installed Gemlib desktop binary.
- **License-aware**: Resources marked as AI-restricted are never leaked to agents.
- **Safe defaults**: Destructive operations prefer recoverable Trash; paid third-party importer terms always require explicit user confirmation inside the desktop UI.

## Links

- Website: https://gemlib.app
- Agent Skill (`SKILL.md`): https://github.com/gemlib-app/gemlib-agent-skill
- Free Starter `.gbpack` Bundles: https://github.com/gemlib-app/gemlib-packs
- Community, Issues & Roadmap: https://github.com/gemlib-app/gemlib-community
