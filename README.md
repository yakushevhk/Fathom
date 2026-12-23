# [ARCHIVE] Fathom → O [Oxygen] Agent

> [!WARNING]
> **ARCHIVE:** This project is frozen, suspended, and no longer current. It has been renamed to **O [Oxygen] Agent**. This repository is retained only as a historical reference.

## Archive Status

| Item | Archived status |
|---|---|
| **Lifecycle** | Development is frozen and the project is suspended indefinitely. |
| **Current name** | **O [Oxygen] Agent** — Fathom is the former project name. |
| **Repository purpose** | Historical reference, source snapshot, and migration reference only. |
| **Maintenance** | No active feature development, compatibility guarantees, routine dependency maintenance, or security maintenance. |
| **Production use** | Not recommended. Treat every binary, deployment guide, API, integration, and frontend in this repository as legacy material. |
| **Documentation** | The documentation describes the final archived state and may no longer reflect external services, provider APIs, pricing, or operational requirements. |
| **Credentials** | Service keys found in the working tree have been masked with asterisks. Rotate any credentials that were ever committed, distributed, or deployed before relying on this snapshot. |
| **Future work** | New work should happen under the **O [Oxygen] Agent** name rather than in this archived Fathom codebase. |

The rest of this README is preserved as archival documentation for the suspended Fathom implementation. See [ARCHIVE.md](ARCHIVE.md) for the canonical archive policy.

<p align="center">
  <img src="assets/fathom.png" alt="Fathom Logo" width="75%">
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <strong>Universal Autonomous AI Workforce & SOTA Coding Harness.</strong><br>
  <em>Research, outreach, code intelligence, line-anchored patching, computer use — full autonomy in pure Rust.</em>

<p align="center">
  <a href="#"><img src="https://img.shields.io/badge/Rust-2021-DEA584?style=flat&colorA=222222&logo=rust&logoColor=white" alt="Rust"></a>
  <a href="#"><img src="https://img.shields.io/badge/Crates-13%20Modular%20Workspace-3178C6?style=flat&colorA=222222" alt="Crates"></a>
  <a href="#"><img src="https://img.shields.io/badge/Engine-Tokio%20Async%20Swarm-10B981?style=flat&colorA=222222" alt="Tokio"></a>
  <a href="#"><img src="https://img.shields.io/badge/Dispatch-0.75ms%20Microsecond-8B5CF6?style=flat&colorA=222222" alt="Dispatch"></a>
  <a href="#"><img src="https://img.shields.io/badge/License-Elastic%202.0-58A6FF?style=flat&colorA=222222" alt="License"></a>
</p>

<p align="center">
  <a href="whitepaper/Fathom_Whitepaper.pdf"><strong>📄 Read Master Whitepaper (PDF)</strong></a> •
  <a href="whitepaper/index.html"><strong>🖥️ Interactive Slide Deck (42 Slides)</strong></a> •
  <a href="#-quick-start"><strong>🚀 Quick Start</strong></a> •
  <a href="docs/ARCHITECTURE.md"><strong>🏗️ Architecture</strong></a> •
  <a href="docs/BENCHMARKS.md"><strong>⚡ Benchmarks</strong></a>
</p>

---

<p align="center">
  <img src="assets/01_sales_outbound_sdr.png" alt="Fathom Command Center Workspace" width="100%">
  <em>Fathom Command Center — 3-pane execution workspace with hierarchical sub-agent swarm dispatch, live accessibility computer use, and direct CRM synchronization.</em>
</p>

---

**Fathom** is an enterprise-grade, self-hosted **Rust runtime** designed to coordinate fleets of **autonomous remote digital employees**. Give it a high-level natural-language goal and it formulates multi-turn execution plans, delegates work to parallel Tokio sub-agents, operates desktop and browser applications via accessibility trees (ARIA DOM), ingests facts into persistent memory graphs, and synchronizes deliverables directly to your CRM, database, or team messaging surfaces.

> Coordinators plan; workers execute; analysts and verifiers cross-check; writers deliver. The runtime keeps all execution observable, deterministic, and sandboxed rather than presenting an opaque black-box service.

Deploy the binary locally or on bare-metal servers. Run workers through the CLI or ratatui TUI, expose the high-throughput Axum HTTP API with SSE and AG-UI streaming, connect external tools via MCP, or run durable background jobs with SQLite state hydration.

---

## ⚡ Systems Architecture & Key Microbenchmarks

Fathom is written in **100% native Rust**, completely eliminating the Global Interpreter Lock (GIL), heavy RAM bloat, and garbage collection pauses inherent in Python-based agent frameworks (LangChain, CrewAI, AutoGPT).

| Engineering Dimension | Traditional Python Stacks (LangChain / AutoGPT) | Fathom Rust Runtime (Tokio Engine) | Measured Speedup |
|---|---|---|---|
| **Native Tool Trait Dispatch** | 45.0 ms – 240.0 ms | **0.75 ms (Zero-cost compiled dispatch)** | **320x Faster** |
| **Memory Fact Assimilation (Absorb)** | 85.0 ms (Cloud Vector HTTP) | **94 µs (0.094 ms, SQLite FTS5 + SIMD)** | **904x Faster** |
| **Hybrid Memory Search Latency** | 120.0 ms – 350.0 ms | **1.62 ms (In-process BM25 + Vector ranking)** | **140x Faster** |
| **AST Codebase Indexing (240 Files)** | 4,200.0 ms (Tree-sitter Python bindings) | **34.0 ms (Native Rust Tree-sitter AST)** | **123x Faster** |
| **Daemon Baseline Memory (RSS)** | 450 MB – 1,200 MB per worker | **15.4 MB (Complete compiled daemon)** | **97% Less RAM** |
| **Cold Start Initialization** | 3,200 ms (Module import time) | **< 5.0 ms (Pre-compiled ELF binary)** | **640x Faster** |

---

## How It Works

```
┌─────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│ 1. User Prompt  │ ───► │  2. Swarm Coordinator   │ ───► │  3. Parallel Execution  │
│  or Cron Timer  │      │ Decomposes into DAG tree│      │  OSINT, Browser, Code   │
└─────────────────┘      └─────────────────────────┘      └─────────────────────────┘
                                                                       │
┌─────────────────┐      ┌─────────────────────────┐                   ▼
│  6. Final CRM   │ ◄─── │   5. Review & Memory    │ ◄─── ┌─────────────────────────┐
│ Sync / Telegram │      │  Absorb facts in 94 µs  │      │ 4. Operator Intervention│
└─────────────────┘      └─────────────────────────┘      │  Safe pause for 2FA/SMS │
                                                          └─────────────────────────┘
```

1. **Submit** — Natural-language task assigned via CLI, TUI, HTTP REST API, or recurring cron schedule.
2. **Plan** — A coordinator decomposes the objective into directed subtask trees (`spawn_agent`).
3. **Execute** — Specialized workers execute concurrently across available CPU cores on background Tokio threads.
4. **Control** — Operators observe real-time SSE event streams, approve privileged actions, or take exclusive browser control.
5. **Persist** — Sessions, jobs, contacts, and semantic memories are stored with zero third-party SaaS database cost.
6. **Deliver** — Finalized deliverables are exported to formatted Markdown, PDF reports, or staged directly into amoCRM/HubSpot.

---

## Core Capabilities & Deep Dives

### 01 · Hierarchical Sub-Agents — Tokio JoinSet DAG Swarms

When given a complex objective, Fathom doesn't rely on a single sequential LLM context. A **coordinator agent** breaks the task into a directed acyclic graph (DAG) and spawns specialized **worker agents** concurrently using `tokio::task::JoinSet`.

<p align="center">
  <img src="assets/11_swarm_coordinator.png" alt="Swarm Coordinator DAG Execution" width="100%">
  <em>Figure 1: Swarm Coordinator — Tokio JoinSet DAG execution across 4 parallel CPU worker pods with fair-share token budgets.</em>
</p>

- **Non-Blocking Execution:** Sub-agents run concurrently on background Tokio OS threads; rate limits on one worker never block sibling tasks.
- **Broadcast Message Bus:** `tokio::sync::broadcast` distributes typed events (plans, findings, errors, completions) with nanosecond latency.
- **Disk-Spill Scaling:** Sub-agents return concise summaries (<500 tokens) while spilling large raw artifacts to local disk, completely avoiding context window degradation.

---

### 02 · 7 Search Backends, One Unified Interface

Fathom integrates 7 distinct search engines through a single polymorphic `web_search` interface:

- **Hybrid Mode:** Queries backends in priority order with instant fallback if a provider is unavailable or rate-limited.
- **Smart Mode:** Queries multiple backends concurrently and merges result rankings using Reciprocal Rank Fusion (RRF).
- **Normalized Schema:** Normalizes titles, raw snippets, timestamps, and target URLs into a unified zero-copy schema.

---

### 03 · OSINT & Lead Generation — Extract, Verify & Push to CRM

Fathom features an industrial-grade **OSINT and lead generation pipeline** that traverses business registries (Companies House, public filings), extracts executive contacts, verifies email deliverability via non-intrusive SMTP 250 OK probes, and pushes deduplicated records directly to CRMs.

<p align="center">
  <img src="assets/08_lead_audit_report.png" alt="Autonomous SDR Lead Audit" width="100%">
  <em>Figure 2: OSINT Lead Generation Audit — 50 pre-verified enterprise decision-makers with zero bounce rate and 1-click CRM staging.</em>
</p>

- **Multi-Signal Contact Extraction:** Discovers emails, direct phone numbers, LinkedIn/GitHub profiles, and tech stack signatures.
- **Live SMTP 250 OK Probes:** Conducts gentle port 25 handshakes without sending test emails, delivering <0.8% bounce rates.
- **Goal Mode & LLM Judge:** An automated judge evaluates gathered data against the goal specification; missing fields trigger focused gap-filling sweeps.

---

### 04 · Governed Computer Use (Playwright ARIA DOM) & 2FA Takeover

Early computer-use agents relied on taking full-screen screenshots and guessing X/Y pixel coordinates—a slow, fragile approach that breaks on responsive layouts. **Fathom operates browsers via structured Accessibility Trees (ARIA DOM)**.

<p align="center">
  <img src="assets/06_computer_2fa_takeover.png" alt="Governed Computer Use and 2FA Takeover" width="100%">
  <em>Figure 3: Governed Computer Viewport — Safe pause on 2FA SMS challenge with live WebSocket screen stream and exclusive operator takeover lease.</em>
</p>

- **Opaque Node References (`@e1`..`@eN`):** Binds actions directly to semantic ARIA roles (`Button: "Submit Order"`), reducing token consumption by 90% vs. vision models.
- **Anti-Staleness Verification:** Pre-flight role fingerprinting traps stale DOM nodes in 1.2ms and re-indexes without crashing.
- **Screen Streaming & Human Takeover:** Streams live browser viewports over `/screen` WebSocket; clicking **"Take Control"** acquires an exclusive mutex lease for solving CAPTCHAs or entering SMS 2FA codes.

---

### 05 · Long-Term Semantic Memory & Entity Knowledge Graph

Fathom provides an in-process, persistent **Semantic Memory Engine** in `crates/memory` that operates with zero third-party cloud vector database fees.

<p align="center">
  <img src="assets/09_entity_knowledge_graph.png" alt="Enterprise Entity Knowledge Graph" width="100%">
  <em>Figure 4: Enterprise Entity Knowledge Graph Explorer — 3-hop relationship traversal across people, companies, and technologies in 1.62 ms.</em>
</p>

- **4-Stage Absorb Pipeline:** Regex secret scrubbing, SHA-256 deduplication (3.8 µs), temporal versioning (`supersedes` links), and hybrid indexing at **94 µs per fact**.
- **Hybrid Retrieval (0.70 Vector + 0.30 BM25):** Combines dense semantic embeddings with SQLite FTS5 BM25 text ranking in under 2ms.
- **Entity Knowledge Graph:** Maps directional relationships (`works_at`, `uses_tech`, `invests_in`) with sub-millisecond recursive CTE traversals.

---

### 06 · Enterprise Governance & AES-256-GCM Security Vault

Deploying autonomous agents in mission-critical environments requires mathematically provable safety. In `crates/governance`, Fathom enforces a **fail-closed security posture**.

<p align="center">
  <img src="assets/10_security_credentials_vault.png" alt="Enterprise Security Credentials Vault" width="100%">
  <em>Figure 5: Enterprise Security Vault & Telemetry — AES-256-GCM hardware key derivation with zero LLM prompt exposure.</em>
</p>

- **Declarative Allow/Deny Glob Rules:** Evaluates tool name and target URL prior to compiled dispatch. Deny rules always take absolute precedence.
- **Zero-Prompt Secret Exposure:** Secrets are stored AES-256-GCM encrypted; credentials are injected internally in Rust memory before TLS dispatch. **LLMs never see plaintext keys**.
- **Memory Zeroization:** Plaintext keys are wiped from RAM immediately upon request completion using the `zeroize` crate.

---

## 🛠️ Extensible Tool Registry (63 Built-in + CDP Browser + Computer Use + LSP = Up to 75 Tools)
| Category | Tools | Description |
|---|---|---|
| **Web Search & Crawl** | `web_search`, `web_fetch`, `web_crawl`, `web_feed` | 7 search engines with hybrid fallback & RRF ranking |
| **Browser (CDP)** | `browser_navigate`, `browser_click`, `browser_type`, `browser_extract`, `browser_screenshot` | Headless Playwright Chrome automation |
| **Computer Use** | `computer_snapshot`, `computer_navigate`, `computer_click`, `computer_type`, `computer_key`, `computer_screenshot` | ARIA DOM accessibility navigation & screen streaming |
| **File & Hashline Edit** | `file_read`, `file_write`, `file_edit`, `edit`, `glob`, `grep` | High-speed ripgrep & surgical multi-chunk hashline edits |
| **Code & AST Intelligence** | `code_symbols`, `repo_map`, `code_ast`, `ast_edit`, `compiler_check`, `repro_test`, `debug`, `lsp` | Tree-sitter AST, DAP debuggers, compiler diagnostics |
| **Worktrees & Subagents** | `task`, `spawn_agent`, `hub`, `daemon`, `git_worktree`, `scratchpad`, `undo` | Multi-agent DAG fan-out, peer messaging, background jobs |
| **Skills & Learning** | `learn`, `manage_skill`, `skill`, `question` | Autonomous skill synthesis and persistent procedure capture |
| **OSINT & Enrichment** | `find_leads`, `suggest_emails`, `verify_email`, `verify_phone`, `verify_social_profile`, `enrich_company`, `enrich_person`, `extract_contacts`, `save_contacts`, `parse_corporate_site`, `search_business_directory`, `search_social`, `search_news` | Sourcing, DNS MX checks, SMTP validation, contact CRM export |
| **Memory Graph** | `memory`, `memory_absorb`, `memory_search`, `memory_digest`, `memory_boost`, `memory_link`, `memory_graph` | In-process SQLite FTS5 + vector graph memory |
| **System & Sandboxing** | `shell`, `os_input`, `cookie_vault`, `analyze_image`, `pdf_extract`, `python_exec`, `node_exec`, `git_status`, `git_diff`, `git_log`, `git_add`, `git_commit`, `git_push` | Secure HostSandbox execution, document parsing, git ops |
---

## 🚀 Quick Start

### 1. Build from Source

```bash
# Clone the repository
git clone https://github.com/yakushevhk/Fathom.git
cd Fathom

# Build native release binary
cargo build --release
```

### 2. Launch Any Autonomous Task

```bash
# Run an autonomous OSINT research task
./target/release/fathom run \
  "Find 50 verified VP Engineering contacts at fintech companies in London. \
   Validate emails via SMTP and stage results in ./leads/" \
  --output ./leads/
```

### 3. Interactive Terminal UI (TUI)

```bash
# Launch interactive ratatui TUI with live agent DAG tree & token sparklines
./target/release/fathom tui
```

### 4. Start HTTP / SSE Server & Webhook Relays

```bash
# Start Axum HTTP/SSE server on port 8080
./target/release/fathom serve --port 8080
```

### 5. Start MCP (Model Context Protocol) Server

```bash
# Expose Fathom's built-in tools to external MCP clients (Cursor, Claude Desktop, IDEs)
./target/release/fathom mcp-serve
```

---

## 📁 Repository Structure

```
Fathom/
├── src/                       # CLI entry point (clap) — run | tui | serve | mcp-serve | memory | jobs
├── crates/                    # 13-crate Cargo workspace (strict DAG, zero circular dependencies)
│   ├── core/                  # Shared domain primitives: IDs, events, config, notifications, CRM
│   ├── llm/                   # LlmProvider trait, native Anthropic Claude (thinking & caching), DeepSeek/OpenAI streaming
│   ├── agent/                 # Autonomous multi-turn reasoning loops, JoinSet sub-agent swarms
│   ├── tools/                 # 63 built-in tools + Playwright CDP + computer-use registry
│   ├── memory/                # Long-term semantic memory: SQLite FTS5 (BM25) + vector graph
│   ├── mcp/                   # MCP client & server (stdio / HTTP / OAuth2 transports)
│   ├── persistence/           # SQLite WAL persistence: jobs, sessions, contacts, credentials
│   ├── server/                # Axum HTTP API: auth, SSE events, AG-UI compatibility, computer relay
│   ├── tui/                   # ratatui interactive terminal dashboard & session replay
│   ├── lsp/                   # Language Server Protocol integration
│   ├── governance/            # Fail-closed policy engine: allow/deny rules, AES-256-GCM vault
│   ├── supervisor/            # Docker container sandboxing & resource confinement
│   └── desktop/               # Native GPU-accelerated desktop client (Rust + GPUI, 1:1 OpenBot parity)
├── apps/
│   ├── computer/              # Playwright loopback computer service (ARIA DOM + screen stream)
│   └── web/                   # Next.js web dashboard
├── Bot/                       # Fathom Bot — chat app for a team of AI agents (React 19 + Electron + Node harness)
├── whitepaper/                # 42-page enterprise architecture whitepaper & presentation deck
├── docs/                      # Full technical documentation suite
└── Cargo.toml                 # Workspace Cargo manifest
```


---

## 🤖 Fathom Bot — the chat-app surface

`Bot/` is the second product surface: **Fathom Bot**, a local-first messaging app where every chat in the
sidebar is a real agent. It is a TypeScript stack (React 19 + Vite app, an embedded Node harness server,
Electron desktop shells, and a Cloudflare control plane), independent of the Rust workspace but shipped
from the same repository.

Each bot carries its own personality, model, cloud computer, and connected apps. Bots run on the coding
CLIs already installed on the machine — `claude`, `codex`, `grok`, `qwen`, `pi`, `opencode`, `antigravity`
— with existing logins, so no proxy sits in the middle. Transcripts, keys, and events stay in
`~/.openmausbot`, not a cloud.

| Piece | Where | What it does |
|---|---|---|
| Frontend | `Bot/src/` | React 19 + Tailwind chat shell, one reducer, zero client-side transports; responsive web/PWA and Electron renderer. |
| Harness | `Bot/server/` | Owns every agent process and normalizes each provider's protocol into one canonical event stream; HTTP commands in, one SSE stream out. |
| Drivers | `Bot/server/drivers/` | One per provider (Claude, Codex, Grok, Qwen, Pi, OpenCode, Antigravity, OpenAI-compatible), plus a cloud-computer agent. Adding a provider is one file plus a one-line registration. |
| Desktop | `Bot/electron/` | macOS, Windows, and Ubuntu shells with an embedded harness, updater, and platform capabilities. |
| Companion | `Bot/companion/` | Phone pairing over an approved HTTPS endpoint or Tailscale. |
| Deploy | `Bot/deploy/`, `Bot/compose.yaml` | Docker, rootless Podman, and bare-metal topologies behind Caddy. |

Notable capabilities: per-bot model picker · cloud and local-VM computers with live screen preview ·
inline approval cards for shell, edits, and questions · Composio marketplace for 500+ apps · channels with
their own transcript, instructions, folder, and roster · portable Markdown team packages · routines and
webhook triggers · voice replies and calls via ElevenLabs · a bounded stdio MCP control plane for external
clients.

See [`Bot/README.md`](Bot/README.md) for the product overview,
[`Bot/docs/`](Bot/docs/) for the deployment, self-hosting, engine, and companion guides, and
[`Bot/DEPLOYMENT_GUIDE.md`](Bot/DEPLOYMENT_GUIDE.md) for a full server deployment reference.

```sh
cd Bot
pnpm install
pnpm dev:server    # harness → 127.0.0.1:8799
pnpm dev           # app → http://127.0.0.1:5199
pnpm dev:desktop   # Electron shell
```

Requirements: macOS, Windows, or Ubuntu 24.04 x64 · Node 24+ · pnpm · at least one agent CLI installed
and logged in.

---

## 📚 Documentation & Technical References

| Document | Description |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Crate boundaries, Tokio message bus & memory layout |
| [whitepaper/Fathom_Whitepaper.pdf](whitepaper/Fathom_Whitepaper.pdf) | **42-Page Enterprise Architecture & Economic Whitepaper (PDF)** |
| [whitepaper/index.html](whitepaper/index.html) | **Interactive 42-Page Slide Deck Presentation Viewer** |
| [docs/BENCHMARKS.md](docs/BENCHMARKS.md) | Empirical microbenchmarks & methodology |
| [docs/HTTP-API.md](docs/HTTP-API.md) | Axum REST endpoints, SSE streams, approvals & AG-UI bridge |
| [docs/COMPUTER-USE.md](docs/COMPUTER-USE.md) | Playwright service, ARIA DOM snapshots, 2FA human takeover |
| [docs/GOVERNANCE.md](docs/GOVERNANCE.md) | Fail-closed policy engine, audit ledger & AES-256-GCM vault |
| [docs/OSINT-LEADGEN.md](docs/OSINT-LEADGEN.md) | OSINT lead generation, SMTP probing & CRM integration |
| [docs/COWORKERS.md](docs/COWORKERS.md) | Persistent coworkers, cron schedules & atomic task claims |
| [docs/MCP-GUIDE.md](docs/MCP-GUIDE.md) | Model Context Protocol client & server integration |
| [Bot/README.md](Bot/README.md) | Fathom Bot — chat app for a team of AI agents (product overview, quick start, desktop capabilities) |

---

## 📄 License

[Elastic License 2.0 (ELv2)](LICENSE) — source-available. Free to use, copy, modify, and distribute. You may not provide Fathom as a hosted or managed service for third parties. See [LICENSE](LICENSE) for full legal terms.
