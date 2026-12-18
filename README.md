<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img alt="Intent Outreach. Research, enrich and draft on your machine, with your keys. A person approves every message." src="assets/banner-light.svg" width="860">
  </picture>
</p>

<h1 align="center">Intent Outreach</h1>

<p align="center">
  <strong>Outbound prospecting that researches, enriches and drafts, then stops and waits for you.</strong><br>
  For any business that sells to other companies, with real estate built in and room for your industry.<br>
  A Claude Code plugin and a CLI. It runs on your machine, with your own data-provider and model keys.<br>
  It drafts and records. <strong>It never sends a message.</strong>
</p>

<p align="center">
  <a href="https://github.com/jeremylongshore/intent-outreach/actions/workflows/ci.yml"><img src="https://github.com/jeremylongshore/intent-outreach/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/jeremylongshore/intent-outreach/actions/workflows/codeql.yml"><img src="https://github.com/jeremylongshore/intent-outreach/actions/workflows/codeql.yml/badge.svg" alt="CodeQL"></a>
  <a href="https://ko-fi.com/U5S225PTME"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="ko-fi"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A522.16-10b981?style=flat-square&logo=node.js&logoColor=white" alt="Node 22.16 or newer">
  <img src="https://img.shields.io/badge/local--first-on--device-10b981?style=flat-square" alt="local-first">
  <img src="https://img.shields.io/badge/Google-zero-0f172a?style=flat-square" alt="zero Google dependency">
</p>

<p align="center">
  <a href="#getting-started"><strong>Get started</strong></a>
  &nbsp;·&nbsp;
  <a href="#who-its-for">Who it's for</a>
  &nbsp;·&nbsp;
  <a href="#how-a-run-works">How a run works</a>
  &nbsp;·&nbsp;
  <a href="#is-it-real-the-proof">The proof</a>
  &nbsp;·&nbsp;
  <a href="https://demos.intentsolutions.io/intentoutreach/">Showcase</a>
</p>

---

## The 60-second version

You give it an ideal customer profile and a list of companies, or a ZIP code full of properties. It looks the targets up across the data providers you have keys for, finds the right people, scores each lead against your profile and drafts a short, grounded first message for each one. Then it stops.

Every draft lands in an approval queue. Nothing leaves your machine as a message until a person approves that exact text, and whatever does the sending has to pass one more check at the moment it sends.

- **Research, then enrichment, in a fixed order.** Connectors run in the order the code sets. The model never picks which API to call.
- **The model writes in only two places:** a fit score and a draft. Both outputs are checked by code before anything is stored.
- **Your keys, your disk.** Keys come from your environment or a local file. Runs are stored encrypted in a local SQLite file. There is no hosted database and no telemetry.

## The problem

AI prospecting tools are good at volume. They are much worse at the questions that come after a bad email goes out: where did that claim come from, who said this person could be contacted, and who looked at it before it went?

Most tools can't answer, because the model wrote the message, the model chose the facts and a scheduler sent it. Intent Outreach is built the other way around. The model proposes; code decides what is kept, what is blocked and what is ready for a person to approve.

## How we're different

| | How it works |
|---|---|
| **It never sends** | The engine drafts and records. Sending is someone else's job, and that sender must call `check-send` first. |
| **A person approves the exact text** | Approval is bound to a digest of the channel, subject, body and call to action. Edit one word and the approval is void. |
| **Opt-outs win, always** | Your local suppression list runs ahead of every rule pack, so swapping packs can never drop an opt-out. |
| **Drafts can't invent facts** | A deterministic guard rejects any link, email, phone number or quantified claim that wasn't in the inputs. Rejected drafts are recorded for audit, never saved as messages. |
| **Compliance is code, not prompt** | The CAN-SPAM footer is appended by code from your sender identity. Quiet hours, DNC and consent are checked by pure functions, fail-closed. |
| **Models earn their place** | A model runs ungated only after it passes a keyed eval for that exact model and rule pack. Approvals are committed in `evals/supported.ts`. |
| **Bring any provider** | 11 data connectors ship today, and you can register your own in one file. MiniMax M3 is the default model; Claude, OpenAI and xAI adapters are included. |

## How a run works

```mermaid
%%{init: {'theme':'base','themeVariables':{
  'primaryColor':'#10b981','primaryBorderColor':'#047857','primaryTextColor':'#ffffff',
  'lineColor':'#34d399','clusterBkg':'#10b98110','clusterBorder':'#10b981'}}}%%
flowchart LR
    IN["<b>You</b><br/>profile + domains<br/>or ZIPs / parcels"] --> R["<b>Research</b><br/>connectors in<br/>fixed order"]
    R --> CP1{{"you pick<br/>the leads"}}
    CP1 --> E["<b>Enrich</b><br/>people, emails,<br/>context"]
    E --> G["<b>Gate</b><br/>suppression list,<br/>then pack rules"]
    G --> D["<b>Score + draft</b><br/>the only<br/>model calls"]
    D --> GU["<b>Guard</b><br/>no invented links,<br/>numbers or claims"]
    GU --> F["<b>Footer</b><br/>added by code"]
    F --> V["<b>Validate + save</b><br/>encrypted, local"]
    V --> Q{{"approval<br/>queue"}}
    Q -.->|your sender| S["<b>check-send</b><br/>at send time"]
```

Inside Claude Code, the `/intent-outreach` skill runs each phase in its own sub-agent (`outreach-researcher`, `outreach-enricher`, `outreach-drafter`) and checks in with you between phases. The CLI runs the same pipeline from one command.

**The rule that makes it work:** *the model proposes; deterministic code owns durable state.* A model can suggest a score or a draft. Only code can store it, and only a person can approve it.

## What you get back

Every run is one validated record. These are the parts you'll look at most:

| Field | What it holds |
|---|---|
| `messages` | Drafts that passed every check, each with the exact prompt version used (`file@sha8`). |
| `rejectedDrafts` | Drafts that failed the guard, with the reason. Kept for audit, never sent. |
| `blockedContacts` | Contacts stopped by the suppression list or the pack's rules, never drafted. |
| `errors` / `failedConnectors` | A failure on one lead or provider is isolated; the rest of the run continues. |
| `credits` / cost | Vendor credits spent against your budget and real model usage. |

A guard rejection reads like this (illustrative, in the real format):

```json
{
  "contactKey": "jane@example.com",
  "issues": [
    "voice: em dash (body)",
    "claim: \"40 acquisitions a year\" adds a rate (\"a year\") the inputs do not state"
  ]
}
```

And a send-time check that says no looks like this (exit code 3):

```console
$ intent-outreach check-send --profile ./me.json < message.json
{ "sendable": false, "reasons": ["approval:missing", "suppressed:domain"], ... }
```

Any non-zero exit means **do not send**.

## Who it's for

**Anyone who sells to other businesses.** A software startup, an agency, a consultancy, a manufacturer or a services firm all use it the same way: describe who you sell to, list the companies, and it finds the right people and drafts the first message. Nothing in the B2B path is tied to one industry.

**Real estate, fully built out.** Residential agents and investors get their own campaign type that drafts letters to owners of record, with the rules that work needs already in code.

**Your industry, as a pack.** Industries with their own rules, such as insurance, mortgage, healthcare services or commercial real estate, plug in as a *rule pack*: its checks, prompts and draft rules, running over the same engine and the same safety chain. That is how real estate was added. Two packs ship today (`b2b-sdr` and `residential-re`); a commercial real estate pack is planned, not built. See [Adding a vertical pack](CLAUDE.md#adding-a-vertical-pack).

| | Selling to companies (any industry) | Residential property owners |
|---|---|---|
| **Command** | `run --icp ... --domains a.com,b.com` | `property-run --icp ... --zips 32507` or `--parcels FIPS:APN` |
| **Rule pack** | `b2b-sdr` (default) | `residential-re` |
| **Who gets the draft** | The right role at each company | The owner of record |
| **Default channel** | Email | Mail (a letter) |
| **Extra rules** | Buyer-title ranking, voice rules | Service area, manual review for probate, divorce and pre-foreclosure, active-listing check, fair-housing language lint, license line on every letter |

Also included, for any business: `inbound` drafts the first reply to a website inquiry behind the same suppression, consent and guard checks, and `monitor` watches ZIPs or parcels for sales, value, listing and distress changes and drafts only the changes.

## What it does *not* do (read this before you rely on it)

| Area | What you get | The limit |
|---|---|---|
| Sending | Drafts, an approval queue and a send-time check. | No sender. Delivery, warm-up and reply handling are yours. |
| Approval in Claude Code | The MCP `approve` tool, called only on your explicit word. | The server cannot prove a person read the draft; those decisions are logged as `by: "mcp"`. For a strictly human approval, use the CLI, which records your OS user. |
| Encryption | Runs are encrypted with AES-256-GCM before SQLite sees them. | It covers the run store only. Suppression, consent and approval ledgers, caches and exports are separate files. Lose the key file and the runs are unrecoverable. See [SECURITY.md](SECURITY.md). |
| Phone and SMS rules | A conservative window: 8am to 8pm recipient-local, Monday to Saturday (Texas from 9am). | Holidays are not modeled. This is engineering, not legal advice; have counsel review before automating calls or SMS. |
| Public records | Free, keyless sources: the Florida statewide parcel roll and FEMA flood zones. | Florida only today. The one built-in service area covers coastal Alabama and western Florida ZIPs; Alabama parcels need a source whose terms allow outreach. |
| Model approvals | MiniMax records are verified by keyed eval runs. | The Claude (`claude-sonnet-4-6`) and OpenAI (`gpt-4o`) records are legacy claims marked `verified: false`; they run with a warning until a keyed re-run passes. xAI is gated until one passes. |

## Is it real? The proof

- **Every pull request runs five required checks:** `build-test` (typecheck, lint, bundle freshness, tests with coverage thresholds, an offline eval wiring check), `invariants` (the storage proofs below plus a hash-pinned audit harness), `e2e` (a real MCP client over stdio and the shipped CLI, against the committed bundle), `security` (gitleaks and a production dependency audit) and CodeQL.
- **Storage is guarded three ways.** `saveRun` accepts only a `Validated<CampaignRun>`, a type only `validator.ts` can mint; it re-validates at runtime anyway; and CI rejects any cast that would fake the type. Un-validated model output cannot reach disk.
- **The test suite is large.** 1,760 tests across 69 files as of 2026-12-17.
- **Model approvals have receipts.** MiniMax M3 passed the B2B eval 3 times with all 10 fixtures passing every run ([result](evals/results/2026-10-05-minimax-MiniMax-M3-outreach.v3@eb798ecb-4.json)). MiniMax M3.1 Flash Preview passed the residential eval 3 times, 29 of 29 fixtures each run, with 21 of 21 grounded judge checks passing ([result](evals/results/2026-10-08-minimax-MiniMax-M3.1-Flash-Preview-residential-draft.v1@a183ee83-3.json)).
- **Architectural rules are enforced in CI**, not just written down: no Google or cloud SDK imports, the store never imports the model layer, connectors never read `process.env`, and no agent frameworks.

## Getting started

Requires **Node.js 22.16 or newer**. The built `bundle/` is committed, so neither path needs `npm install`.

### In Claude Code (recommended)

```text
/plugin marketplace add jeremylongshore/intent-outreach
/plugin install intent-outreach@jeremylongshore
```

Set at least one data-provider key and one model key in the environment Claude Code starts from, then run `/intent-outreach` with a profile and a few domains. Companion commands: `/outreach-connectors` shows what's configured, `/outreach-research` does a quick research pass and `/outreach-profile` inspects or scaffolds a Report Profile.

### From the terminal

```bash
git clone https://github.com/jeremylongshore/intent-outreach.git && cd intent-outreach
node bundle/cli.mjs connectors        # which data providers are configured
node bundle/cli.mjs providers         # which models are available and approved
node bundle/cli.mjs run --icp "B2B SaaS founders doing their own outbound" \
  --domains acme.com,globex.com --profile tech-founder-cold-outreach
node bundle/cli.mjs approvals pending # review what it drafted
```

### Keys

Set only what you have; unset connectors are skipped.

| Data provider | Env var | Good for |
|---|---|---|
| Apollo | `APOLLO_API_KEY` | Companies, people, email reveals |
| Hunter | `HUNTER_API_KEY` | Email finding and verification |
| People Data Labs | `PDL_API_KEY` | Person and company enrichment |
| Exa | `EXA_API_KEY` | Web research context |
| Crunchbase | `CRUNCHBASE_API_KEY` | Funding and investors |
| LeadMagic | `LEADMAGIC_API_KEY` | Email finding |
| Clay | `CLAY_API_KEY` + `CLAY_WEBHOOK_URL` | Push-only middleware |
| Clearbit | `CLEARBIT_API_KEY` | Enrichment (legacy) |
| ZoomInfo | `ZOOMINFO_JWT` | Enrichment (enterprise) |
| Florida parcel roll | none | Owners of record (property campaigns) |
| FEMA flood zones | none | Flood zone facts (property campaigns) |

| Model | Env var | Default model |
|---|---|---|
| MiniMax (default) | `MINIMAX_API_KEY` | `MiniMax-M3` |
| Claude | `ANTHROPIC_API_KEY` | `claude-sonnet-4-6` |
| OpenAI | `OPENAI_API_KEY` | `gpt-4o` |
| xAI | `XAI_API_KEY` | gated |

Turn off the keyless public-records connectors with `INTENT_OUTREACH_PUBLIC_RECORDS=0`.

### Your sender identity and voice

Email drafts get a CAN-SPAM footer appended by code from a `sender` block in your Report Profile. Without one, nothing is invented: the draft is flagged `needsSenderIdentity` and won't pass `check-send`.

```json
{
  "sender": {
    "name": "Jane Founder",
    "company": "Example Co LLC",
    "postalAddress": "123 Main St, Suite 4\nSpringfield, ST 00000",
    "replyToEmail": "jane@example.com"
  },
  "voice": {
    "banDashes": true,
    "deniedPhrases": ["delve", "game-changer", "seamless"],
    "notes": "Short sentences, plain words, no hype."
  }
}
```

Voice rules are enforced by the draft guard, not suggested to the model. Starter profiles live in [`profiles/`](profiles/000-INDEX.md); property campaigns also need `sender.licenses` for the license line.

## Reference

<details>
<summary><strong>CLI commands</strong></summary>

| Command | What it does |
|---|---|
| `run` | B2B campaign over company domains. Options include `--channel email\|linkedin`, `--min-score`, `--max-contacts`, `--buyer-titles`, `--budget-credits`, `--provider`, `--model`, `--score-provider`, `--json`. |
| `property-run` | Letters to owners of record by `--zips` or `--parcels`, with the `residential-re` pack. |
| `inbound --offer <text> < inquiry.json` | Draft the first reply to a website inquiry. |
| `monitor add\|list\|check [--draft]` | Watch ZIPs or parcels and draft only what changed. |
| `approvals pending\|approve\|reject` | The human approval queue. |
| `suppress add\|remove\|list` | Opt-outs by email, domain (covers subdomains), phone or mailing address. |
| `check-send < message.json` | Send-time verdict as JSON. Exit 0 sendable, 3 not sendable, 2 bad input. |
| `connectors` / `providers` / `keys <ENV>` | What's configured, which models are approved, key variants and monthly quota use. |
| `store migrate\|purge\|audit` | Import legacy JSONL, purge expired runs, verify the audit chain. |
| `validate-run` / `validate-crm-context` | Validate a run or a CRM exclusion snapshot for an external adapter. |

Every flag is validated before anything is spent. A bad flag exits with code 2; a runtime failure exits 1. Installed as a plugin or package, the binary is `intent-outreach`; from a checkout, use `node bundle/cli.mjs`.

</details>

<details>
<summary><strong>MCP tools</strong></summary>

One stdio server, `intent-outreach`, registered by the plugin manifest and by the repo's `.mcp.json`:

`list_connectors` · `research_domain` · `enrich_lead` · `save_run` · `list_runs` · `list_pending` · `approve` · `reject` · `suppress` · `underwrite`

`save_run` applies the same chain as the CLI (suppression, pack gate, draft guard, footer, re-validation) to drafts written by the agent, and rejects a `contactKey` that matches no contact. The server has no `env` block: it inherits the environment Claude Code starts from.

</details>

<details>
<summary><strong>Where your data lives</strong></summary>

Everything is under `INTENT_OUTREACH_HOME` (default `~/.intent-outreach`). Directories are `0700`, files `0600`.

| File | Contents |
|---|---|
| `runs.sqlite` | Encrypted runs, retention deadlines and a hash-chained, append-only audit. |
| `runs.sqlite.key` | The 32-byte key, created on first use. Back it up separately. Move it with `INTENT_OUTREACH_STORE_KEY_FILE` before first use. |
| `suppressions.jsonl` | Your opt-out list. A corrupt line stops the run rather than risk contacting someone who opted out. |
| `approvals.jsonl` | Approval decisions, append-only. |
| `secrets.json` | Optional local keys. |
| `profiles/` | Report Profiles you can name with `--profile`. |

Runs are kept 365 days for B2B and 30 days for property packs, or less if a vendor's terms say so. Schedule `store purge` on machines that sit idle. Full details, including what the encryption does not protect against, are in [SECURITY.md](SECURITY.md).

</details>

<details>
<summary><strong>Settings</strong></summary>

| Env var | Effect |
|---|---|
| `INTENT_OUTREACH_HOME` | Data directory. Absolute path. |
| `INTENT_OUTREACH_SECRETS_FILE` | Local secrets JSON. Absolute path. |
| `INTENT_OUTREACH_STORE_KEY_FILE` | Where the run-store key lives. |
| `INTENT_OUTREACH_MODEL` | Override the model for the chosen provider. |
| `INTENT_OUTREACH_PROFILE` | Profile used by MCP `save_run` when a call doesn't name one. |
| `INTENT_OUTREACH_PUBLIC_RECORDS=0` | Turn off the keyless public-records connectors. |
| `INTENT_OUTREACH_KEEP_RAW=1` | Allow full vendor payloads in explicit debug responses. Never bypasses field allowlists. |
| `INTENT_OUTREACH_PROMPTS_DIR` | Load prompt files from another directory. |
| `INTENT_OUTREACH_ALLOW_UNGATED=1` | Run an unapproved model. Local testing only. |

Empty values and literal `${...}` placeholders count as unset.

</details>

<details>
<summary><strong>For integrators: CRM context, run validation and contracts</strong></summary>

- **`check-send`** is the gate for any dispatcher. Pass the `runId` and `contactKey` with the message; it must match an approved draft exactly. TypeScript callers can use `checkSendable` / `assertSendable` from `pipeline_core/compliance/send.ts`.
- **`validate-run < run.json`** validates and normalizes a run with the same schema as storage, without opening a store or calling a provider. `--with-retention` adds the expiry deadline an external CRM must honor.
- **`--crm-context ./crm.json`** on `property-run` and `check-send` takes a fresh exclusion snapshot (version 1, at most 15 minutes old) with suppressions and do-not-research identifiers. CRM suppressions add to local opt-outs and never clear them. Validate it with `validate-crm-context`.
- **[`contracts/`](contracts/README.md)** holds standalone TypeScript declarations generated from the engine's Zod schemas, for consumers that pin an engine commit.

</details>

<details>
<summary><strong>Architecture</strong></summary>

```text
/intent-outreach skill ─┐                       ┌─ list_connectors ─┐
  → phase sub-agents    ├─► MCP server ─────────┤  research_domain   ├─► pipeline_core/
standalone CLI ─────────┘   (mcp/server.ts)     │  enrich_lead       │   (framework-free)
                                                └─ save_run ... ─────┘
```

| Path | Role |
|---|---|
| `pipeline_core/` | The engine. Connectors, rule packs, compliance, the draft guard, the validator and the encrypted store. No cloud imports, CI-guarded. |
| `mcp/` | The stdio MCP server; a thin wrapper over the engine. |
| `skills/`, `agents/`, `hooks/` | The Claude Code plugin: the orchestrator skill, companion commands, phase sub-agents and a connector-status hook. |
| `prompts/` | Versioned prompt files; every message records the prompt it used. |
| `evals/` | Fixtures, scorers, the keyed eval harness and per-model approval records. |
| `packages/deal-math` | Pure deal math in integer cents, used by `underwrite`. |

To add a connector, a model provider or a rule pack, start with [CLAUDE.md](CLAUDE.md), which documents each extension point and the invariants CI enforces.

</details>

## Develop

```bash
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm test
pnpm run bundle        # rebuild bundle/ after any engine change, and commit it
pnpm exec tsx evals/run.ts --offline   # free wiring check; says nothing about model quality
```

Approving a model costs money and needs a real key: `pnpm run evals:promote --provider <name> --model <id> [--pack residential-re]`. A pass writes a result file and a `verified: true` record; commit both. See [evals/README.md](evals/README.md).

## Releases

The latest tag is [v0.3.0](https://github.com/jeremylongshore/intent-outreach/releases/tag/v0.3.0) (2026-10-04). `main` is ahead of it: property campaigns, inbound replies, monitors, per-pack model approval and the encrypted store all landed after that tag. The plugin installs from `main`. See [CHANGELOG.md](CHANGELOG.md).

<!-- intent-select-partner:start -->
<p><a href="https://intentsolutions.io/"><img src="https://raw.githubusercontent.com/intent-solutions-io/.github/b82af5d3e7951d85e39ea9e65cc24ee8278722a7/assets/brand/claude-select-partner.svg" alt="Intent Solutions: Claude Partner Network Select Services Partner" width="300" height="95" /></a></p>

Intent Solutions is a Claude Partner Network Select Services Partner.
<!-- intent-select-partner:end -->

## License

Intent Solutions Proprietary. See [LICENSE](LICENSE).

---

<p align="center">
  Built by Jeremy Longshore · <a href="https://intentsolutions.io">intentsolutions.io</a>
</p>
