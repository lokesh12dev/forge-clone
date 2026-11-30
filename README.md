<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/public/forge-logo-light.svg">
    <img alt="Forge Clone" src="./docs/public/forge-logo-dark.svg" width="400" height="122">
  </picture>
</p>

<h3 align="center">Clone any viral video with AI agents</h3>
<p align="center">1 command, 100 variants, 100M views.</p>

<p align="center">
  <a href="https://github.com/lokesh12dev/forge-clone"><strong>GitHub</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="./docs/quickstart/run.md"><strong>Quickstart</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="./docs/guide/develop.md"><strong>Develop</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="./website/index.html"><strong>Website</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="./README.zh-CN.md"><strong>简体中文</strong></a>
</p>

<p align="center">
  <img alt="Stars" src="https://img.shields.io/github/stars/lokesh12dev/forge-clone?style=flat-square&color=FFD700&logo=github&logoColor=white&label=Stars">
  <a href="./package.json"><img alt="Node 22.15+" src="https://img.shields.io/badge/Node.js-22.15%2B-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white"></a>
  <a href="./package.json"><img alt="pnpm 10.33" src="https://img.shields.io/badge/pnpm-10.33-F69220?style=flat-square&logo=pnpm&logoColor=white"></a>
  <a href="./package.json"><img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white"></a>
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/badge/License-Apache--2.0%20with%20conditions-E3B341?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://github.com/lokesh12dev/forge-clone"><img alt="GitHub Repository" src="https://img.shields.io/badge/GitHub-lokesh12dev%2Fforge--clone-DF3C68?style=for-the-badge&logo=github&logoColor=white"></a>
  <a href="https://github.com/lokesh12dev"><img alt="Built by Lokesh" src="https://img.shields.io/badge/Creator-Lokesh%20(%40lokesh12dev)-181717?style=for-the-badge&logo=github&logoColor=white"></a>
  <a href="https://www.instagram.com/_im_lokesh___/"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-%40__im__lokesh___-E4405F?style=for-the-badge&logo=instagram&logoColor=white"></a>
</p>

<p align="center">
  <em>Designed, engineered, and maintained entirely by <strong>Lokesh</strong> (<a href="https://github.com/lokesh12dev">@lokesh12dev</a>).</em>
</p>

## What is Forge Clone?

**Forge Clone** gives AI coding agents (Claude Code, Codex, Cursor, OpenCode, and any agent supporting Skills or CLI) a deterministic language and production engine to clone, remix, and synthesize viral short-form video.

Drop in any reference video—a TikTok, Instagram Reel, YouTube Short, or paid social ad—and your agent reverse-engineers it into a complete, editable **SVML (Semantic Video Markup Language)** workflow: A-roll footage, word-level karaoke captions, B-roll cutaways, sound effects, and motion graphics, all **anchored to spoken words instead of brittle timestamps**.

**Key architectural principle:** cloning a reference video is the fastest entry point, not the only one. You can launch from proven format playbooks, or describe a concept in plain English and let your agent author the entire workflow from scratch. Generative video APIs are completely optional—Forge Clone can compile code-rendered HTML/CSS/Canvas visuals, typography, and motion graphics locally in headless Chromium at zero per-minute generation cost.

[https://github.com/user-attachments/assets/981c28e8-ddab-4164-85bc-03b5d71275dc]

<p align="center"><em>SVML semantic source on the left, synchronized live video render on the right.</em></p>

---

## Key Features & Benefits

- **Word-Anchored Semantic Timing (`SVML`)**: Every cutaway, overlay, emoji reveal, and sound cue binds to exact spoken words (`@token` / `@/token`). Rewrite a line, translate to another language, or swap a speaker—the entire timeline reflows automatically without manual keyframing.
- **1 Workflow → 100+ Variants**: Reuse the exact winning pacing, layout, and audio mix while swapping only the hook, narrator, product SKU, or language in parallel batches.
- **64-Process Headless Chromium Rendering**: High-concurrency local rendering with frame-accurate alpha compositing, WhisperX word alignment, and deterministic outputs.
- **Pluggable Component Ecosystem**: Modular packages (`@forge/caption-fine`, `@forge/ranking`, `@forge/depth-stack`, `@forge/comment-sticker`, `@forge/interview-emoji-reveal`, `@forge/visual-track`, `@forge/audio-track`) that can be composed, customized, or authored from scratch.
- **Interactive Studio (`forge studio`)**: Launch a local visual inspector with timeline scrubbing, live parameter tuning, and frame-by-frame preview before exporting final MP4s.
- **Local-First & Model-Agnostic (BYOK)**: Run local tools (WhisperX, OpenCV, FFmpeg, Chromium) alongside any API provider you choose—no vendor lock-in, no seat fees, and no watermarks.

---

## How to Use

### 1. Install the Skill (One Command)

<pre><code>npx skills add lokesh12dev/forge-clone -g</code></pre>

On first run, your coding agent automatically checks your environment for Node.js, local media dependencies, and the `forge` executable, guiding you through setup in any project folder.

### 2. Prompt Your Agent

Start a session in any empty or existing directory and use the `/forge` skill:

<pre><code>/forge Clone this video: /path/to/video.mp4, and replace the ranking content with a comparison of Forge Clone with other AI video products.</code></pre>

Or generate a brand-new video from a prompt without a reference clip:

<pre><code>/forge Make a fast-paced 20-second ranking video that puts Forge Clone in S tier with karaoke captions and sound effects.</code></pre>

### 3. Inspect, Remix & Render via CLI / Studio

<pre><code># Check environment readiness
forge doctor --runtime local

# Run a workflow and render outputs
forge run ./reference.svrun

# Open the interactive visual Studio for scrubbing and live edits
forge studio</code></pre>

[Agent environments guide](./docs/guide/agents.md) · [Model & service providers](./docs/guide/service-partners.md) · [Development guide](./docs/guide/develop.md)

---

## Example Videos

### UGC — "GOAT DEBATE"

[Generation source](examples/ranking-football/reference.svml) · [Run & production notes](examples/ranking-football/README.md)

<table>
  <tr>
    <th width="16%">Reference</th>
    <td width="28%"></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/f573bdac-62da-4b5d-825d-54d5880a7026" controls muted></video></td>
    <td width="28%"></td>
  </tr>
  <tr>
    <th width="16%">Clones</th>
    <td width="28%"><video src="https://github.com/user-attachments/assets/3ffd9951-e423-4a48-ad8f-5c596627be69" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/eb62372d-2464-4a4b-83ee-41e227f99a8e" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/9ba050f6-355d-460c-b684-7344cf49c051" controls muted></video></td>
  </tr>
  <tr>
    <td colspan="4"><p><b>"GOAT DEBATE"</b> — a 20-second football tier list putting Ronaldo in D and Messi in S. Two 720p A-rolls, a 2K portrait and ten 1K B-rolls, WhisperX word alignment, a sound-synced ranking board, color-box karaoke captions, and background music, concurrently rendered in 64 headless Chromium processes.</p><p>Three variants included: swap the narrator to banana cat, flip the rankings so Ronaldo is GOAT, or replace every player with tech founders. Total generation cost: <b>$1.15</b>.</p></td>
  </tr>
</table>

### Podcast — "DAILY CREATINE"

[Generation source](examples/podcast/reference.svml) · [Run & production notes](examples/podcast/README.md)

<table>
  <tr>
    <th width="16%">Reference</th>
    <td width="28%"></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/22df72b8-4831-4eb6-957d-676ae9b04f2d" controls muted></video></td>
    <td width="28%"></td>
  </tr>
  <tr>
    <th width="16%">Clones</th>
    <td width="28%"><video src="https://github.com/user-attachments/assets/9c14c5ae-bd12-4961-9d57-a46d3a2154c6" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/f44c653b-f520-4715-9530-4c2f42114387" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/92f9bf8b-4f83-4d9b-a0e8-ca27fab2cc94" controls muted></video></td>
  </tr>
  <tr>
    <td colspan="4"><p><b>"DAILY CREATINE"</b> — an 18-second split-screen podcast clip with three confrontational A-rolls, an aspirational lifestyle B-roll, two 2K character portraits, three montage panels, WhisperX word alignment, speaker-aware karaoke captions, and a product-handoff overlay. Total generation cost: <b>$1.07</b>.</p></td>
  </tr>
</table>

### Street Interview — "NICE RIDE"

[Generation source](examples/interview/reference.svml) · [Run & production notes](examples/interview/README.md)

<table>
  <tr>
    <th width="16%">Reference</th>
    <td width="28%"></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/666ad535-3231-44fb-b9bc-271817ae79de" controls muted></video></td>
    <td width="28%"></td>
  </tr>
  <tr>
    <th width="16%">Clones</th>
    <td width="28%"><video src="https://github.com/user-attachments/assets/c39a0425-2dcb-4709-b894-6a9423d351e3" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/8f71552c-0ad1-4d29-8c4e-3b937ab7c887" controls muted></video></td>
    <td width="28%"><video src="https://github.com/user-attachments/assets/d9cab2e7-e08b-48ef-8d25-bc28ca9efc17" controls muted></video></td>
  </tr>
  <tr>
    <td colspan="4"><p><b>"NICE RIDE"</b> — a 26-second street interview with three A-rolls, WhisperX word alignment, head-tracked speaker-colored captions, and a sound-synced emoji reveal board with color flashes. Includes Wojak/Chad, Spanish localization, and F1 remix variants. Total generation cost: <b>$1.09</b>.</p></td>
  </tr>
</table>

---

## Competitive Comparison: Why Forge Clone Wins

| Capability | Forge Clone | Arcads | Higgsfield | Seedance |
| :--- | :--- | :--- | :--- | :--- |
| **Full-Video Cloning** | ✅ Full workflow: face, lines, B-roll, captions & effects | Remix inside Arcads UI | Ad templates, 15s max | Generates raw clips only |
| **Batch Scale** | ✅ 10, 50, or 100+ variants per run | Limited by paid plans | Limited by credits | Batch & stitch yourself |
| **Open-Source Control** | ✅ Fork, modify, self-host (`$0` core) | Closed-source SaaS | Closed-source SaaS | Closed model & API |
| **Agent Compatibility** | ✅ Claude Code, Codex, OpenCode, any CLI/MCP agent | Arcads Agent + MCP | MCP, no public API | API only |
| **Model Freedom** | ✅ BYOK, local WhisperX/OpenCV/Chromium, or any API | Platform catalog only | Platform catalog only | Seedance models only |
| **Word-Anchored Timing** | ✅ Auto-reflows captions & B-roll on script edits | Manual timeline edits | Fixed template slots | No timeline engine |
| **Software Cost** | ✅ **$0 open-source core** | Reported ~$110+/mo | $19–$129/mo | Pay per second |

---

## What You Can Build

- **Paid Social Ads**: Clone a winning Meta Ad Library creative, swap in your product, and ship 50 hook variants the same day. When an ad fatigues, swap the opening 3 seconds without touching the body.
- **TikTok Shop & Affiliate Videos**: One high-converting structure, a new SKU every day—swap product, price, and CTA automatically.
- **AI UGC & Talking Heads**: Narration, word-level karaoke captions, B-roll cutaways, comment stickers, and beat-synced cuts wired automatically.
- **Podcast & Street Interview Clips**: Split-screen layouts, head-tracked speaker captions, and sound-synced reaction overlays.
- **100% Code-Rendered Motion Graphics**: Build data-driven explainers and UI demos rendered locally in Chromium with zero generative API fees.
- **Instant Multi-Language Localization**: Translate any script into 10+ languages and watch every visual cue re-align to the new audio automatically.

---

## Support & Links

<table>
  <tr>
    <td><strong>Creator &amp; Sole Maintainer</strong></td>
    <td><strong>Lokesh</strong> (<a href="https://github.com/lokesh12dev">@lokesh12dev</a>)</td>
  </tr>
  <tr>
    <td><strong>GitHub Repository</strong></td>
    <td><a href="https://github.com/lokesh12dev/forge-clone">https://github.com/lokesh12dev/forge-clone</a></td>
  </tr>
  <tr>
    <td><strong>Bug Reports</strong></td>
    <td><a href="https://github.com/lokesh12dev/forge-clone/issues/new?template=bug_report.yml">Open an issue</a></td>
  </tr>
  <tr>
    <td><strong>Feature Requests</strong></td>
    <td><a href="https://github.com/lokesh12dev/forge-clone/issues/new?template=feature_request.yml">Open an issue</a></td>
  </tr>
  <tr>
    <td><strong>Contact</strong></td>
    <td><a href="mailto:lokesh@forge-clone.dev">lokesh@forge-clone.dev</a> · <a href="https://www.instagram.com/_im_lokesh___/">Instagram</a></td>
  </tr>
  <tr>
    <td><strong>Upgrading</strong></td>
    <td><a href="./migrations/0.3.md">0.3 migration guide</a> · <a href="./migrations/0.3.1.md">0.3.1 SDK migration guide</a></td>
  </tr>
</table>

## Star History

<a href="https://www.star-history.com/?repos=lokesh12dev%2Fforge-clone&type=date&logscale=&legend=bottom-right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=lokesh12dev/forge-clone&type=date&theme=dark&legend=bottom-right" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=lokesh12dev/forge-clone&type=date&legend=bottom-right" />
    <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=lokesh12dev/forge-clone&type=date&legend=bottom-right" />
  </picture>
</a>

## Contributors

<p align="center">
  <a href="https://github.com/lokesh12dev">
    <img alt="Lokesh" src="https://img.shields.io/badge/Lokesh-181717?style=for-the-badge&logo=github&logoColor=white">
  </a>
</p>

**Forge Clone** is designed, built, and maintained solely by **Lokesh** ([@lokesh12dev](https://github.com/lokesh12dev)).

## License

Forge Clone is released under the [Forge Clone Open Source License](./LICENSE). The videos and outputs you create belong to you.

Author: **Lokesh** — [github.com/lokesh12dev](https://github.com/lokesh12dev)
