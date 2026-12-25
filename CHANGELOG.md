# Changelog

## 0.3.0 - 2026-12-25

A breaking release: Corex now runs on Zag.js v2. See
[Upgrading to 0.3.0](guides/upgrade-0.3.md) for the migration steps.

### Breaking changes

- **One attribute per part.** `data-scope="slider" data-part="thumb"` becomes
  `data-slider-thumb="<machine id>"`. Any CSS, JS, or test selector matching
  the two-attribute form must be rewritten.
- **Renamed parts.** Carousel `item-group` is now `viewport`; file-upload and
  tags-input `item-delete-trigger` is now `item-remove-trigger`; pagination and
  date-picker `prev-trigger` is now `previous-trigger`; radio-group's root
  `indicator` is now a per-item `hidden-input`. `carousel_item_group/1` is now
  `carousel_viewport/1`.
- **Editable follows Zag's v2 machine.** Editing starts by clicking the
  preview. Corex still renders root, control, area, label, and the three
  triggers, and still accepts `value`, `default_value`, and `on_value_change`.
  `read_only` and `required` are accepted but no longer reach the machine.
- **Hidden inputs follow Zag.** Where Zag v2 ships a `hiddenInput` part, Corex
  renders it through `getHiddenInputProps` instead of hand-rolling it, which
  changes the submitted markup for checkable and value-bearing components.
- **Minimum versions.** Elixir 1.17, Phoenix LiveView 1.1.

### Added

- `Corex.Spec` and `Corex.Spec.Ignore`: component specs are generated from the
  installed Zag package (`node assets/scripts/spec-gen.mjs`), so the list of
  attributes the client must not overwrite can no longer drift from the machine.
- `Corex.CustomMachine` and `defineMachine()`: run a Corex-owned machine on the
  same runtime as a wrapped one.
- `Corex.Optimistic`: apply a change on the client, then keep it with
  `confirm/3` or roll it back with `reject/3` when the server answers.
- Compound mode for `collapsible` (`collapsible_root`, `collapsible_trigger`,
  `collapsible_content`).
- `@zag-js/testing` models run against Corex markup in Vitest, starting with
  slider and switch.
- `assets/lib/agent.ts`: `mountAgent()` exposes the same models as tools for
  runtime control of a dev page.
- `guides/upgrade-0.3.md`.

### Changed

- One `prop-bindings` implementation replaces 22 hand-written mount/read
  helpers. Controlled mode is per bindable prop, so every component that binds
  a value supports it.
- `defineComponent()` replaces the `initMachine`/`initApi` pair every component
  wrapper repeated.
- Ignore lists are derived from the spec. Stale v1 entries (`data-hover`,
  `data-focus`, `data-active`, `data-readonly`, `data-scope`, `data-part`) are
  gone; ignoring them was how the accordion indicator reset on re-render.

### Dependencies

- Zag.js **2.0.0-next.7**, pinned exactly across all 41 packages.
- `@zag-js/testing` and `@zag-js/agent` **2.0.0-next.7**.

## 0.2.4 - 2026-12-06

### Security

- Phoenix **1.8.17** fixes [CVE-2026-129344](https://github.com/phoenixframework/phoenix/security/advisories/GHSA-5vmc-qgf8-rw36) (a channel message that cannot be serialized can deny service to every client on a shared topic) and [CVE-2026-128361](https://github.com/phoenixframework/phoenix/security/advisories/GHSA-pvfx-rx4x-phrr) (an unsanitized presence key crashes the Presence tracker).
- LiveView **1.2.15** fixes [CVE-2026-126334](https://github.com/phoenixframework/phoenix_live_view/security/advisories/GHSA-v4p7-3pm2-wq6c): a LiveView joined without `url` skipped its `live_session` `on_mount` hooks. 1.2.15 is that fix with the generated client types restored.
- Hex advisories cleared for `ssl_verify_fun` **1.1.9**, `hackney` **4.12.5**, `bandit` **1.14.1**, `ecto` **3.14.3**, `phoenix_html` **4.4.0**, `plug_crypto` **2.2.1**, `decimal` **3.2.0**, and `tidewave` **0.9.2**.

### Dependencies

- Phoenix **1.8.17**, LiveView **1.2.15**, Zag.js **1.45.0**.
- Dev tooling: Sobelow **0.18.1**, `oeditus_credo` **0.12.0**.
- Showcase and integration apps: Swoosh **1.31.0**, MDEx **0.15.1**, Makeup HTML **1.0.0**, `dns_cluster` **0.3.1**.

## 0.2.3 - 2026-10-05

### Security

- Reject NUL, CR, and LF in the URL allowlist helper and the JS redirect helper after leading C0/space stripping, so embedded newlines (for example `mailto:` header injection) cannot pass the allowlist.
- Document private reporting via [GitHub Security Advisories](https://github.com/corex-ui/corex/security/advisories/new), trusted HTML sinks, MCP, and the LiveView 1.1 Hex pin versus the upstream CVE floor. See [SECURITY.md](https://github.com/corex-ui/corex/blob/main/SECURITY.md).

### Documentation

- Clarify that `e2e/` is a published showcase, not a starter. Copy examples from component docs and `mix corex.gen.*`.

### Dependencies

- Phoenix **1.8.15**, LiveView **1.2.12**, Zag.js **1.44.0**.
- Dev tooling: `ex_slop` **0.4.5**, Tidewave **0.9.1**, Makeup **1.2.3**, Prettier **3.9.9**, Vitest **5.0.3**, Sobelow **0.16.0**.
- `Corex.Code` renders highlighted HTML from a `{:safe, _}` assign so Sobelow 0.16 does not flag `Phoenix.HTML.raw/1`. The `code` attr stays trusted input.
- The integration test harness has no `lib/` sources, so its lint alias no longer runs Sobelow. Sobelow 0.16 aborts when the scan root is empty.
- Showcase and integration apps: LiveDashboard **0.9.1** (`~> 0.9.1`), Live Capture **0.3.0**, Swoosh **1.28.1**, Req **0.7.4**, Telemetry Metrics **1.2.0**, Motion **13.5.1**.

## 0.2.2 - 2026-08-29

### Upgrade notes

- Remove `:corex_design` from `compilers` if present. Run `mix corex.design.build` from `assets.build` / `assets.deploy`.
- Keep `{:corex_design, "~> 0.2", runtime: false}` (no `only: :dev`).
- After changing `config :corex_design`, run `mix corex.design.build` (or `mix assets.build`).
- For `--a11y` + `mix release`, add `corex_design: :load`.

### Components

- **Slider** — single thumb (`value={n}`) or range / N thumbs (`value={[a, b]}`) ([#106](https://github.com/corex-ui/corex/pull/106)).

### Bug fixes

- Slider and angle-slider thumbs emit `aria-valuemin` / `aria-valuemax` / `aria-valuenow` in SSR.
- Doc a11y waits for descendant `[data-loading]` so async pattern skeletons are gone before axe runs.
- [dev] `mix assets.build` raises a clear error when the nested `design/` Mix project fails (fetch `cd design && mix deps.get`) instead of a `MatchError`.
- Hexdocs for `:corex` now include this changelog.

### Dependencies

- Zag.js **1.43.3**, Phoenix **1.8.13**, LiveView **1.2.10**, Credo / `oeditus_credo` updates ([#118](https://github.com/corex-ui/corex/pull/118)).

### Security

- [e2e, integration_test] Bump `postgrex` to **0.22.4** ([CVE-2026-66838](https://osv.dev/vulnerability/EEF-CVE-2026-66838) / [GHSA-3gww-3f36-2388](https://github.com/elixir-ecto/ecto/security/advisories/GHSA-3gww-3f36-2388): SQL injection via the `:comment` option on `Postgrex.stream/4`).

## 0.2.1 - 2026-08-08

### Bug fixes

- [installer] Ship Tableau scaffold CSS/JS (`blog.css`, `prose.css`, `locale.js`, `heroicons.js`) under `priv/tableau` so `mix corex.tableau.new` works from the Hex mix archive (archives only keep `ebin` + `priv`, not `templates/`)
- [packaging] Keep Dialyzer PLTs out of Hex `priv` ([#87](https://github.com/corex-ui/corex/pull/87))

## 0.2.0 - 2026-08-07

Design and MCP ship as separate Hex packages. Theming is config-driven through an Elixir CSS pipeline.

### Packages

- **`corex_design`** — optional Design package (`runtime: false`, **MIT**): tokens, themes, modes, and component CSS from `config :corex_design`. Hex only (CSS is built in the app with `mix corex.design.build`).
- **`corex_mcp`** — optional MCP package (`only: [:dev, :test]`, **Apache-2.0**) for AI component and design discovery. Never enable in production. License differs from the MIT siblings because the HTTP MCP stack follows Tidewave’s Apache-2.0 lineage.
- **`corex`** — unstyled Phoenix components and Zag.js hooks (**MIT**); npm package ships built hooks under `priv/static` only.
- **`mix corex.new`** — Design and MCP on by default (`--no-design` / `--no-mcp` to skip). Scaffolds `.cursor/mcp.json` when MCP is enabled; optional **`--a11y`** wires accessibility preference CSS.

### Security

- Strip leading C0/space before URL scheme checks in the URL allowlist helper and the JS redirect helper so prefixed `javascript:` / `data:` cannot bypass allowlists (same class as LiveView CVE-2026-58228). See [SECURITY.md](https://github.com/corex-ui/corex/blob/main/SECURITY.md).
- Require Phoenix LiveView **≥ 1.2.7** and Phoenix **≥ 1.8.9** for upstream link/navigation fixes.

### Design

- Config-driven Elixir pipeline: declare themes, semantics, and modes, then generate CSS with `mix corex.design.build`.
- Shared `ui-*` modifiers for roles and variants (subtle / `ui-solid` / `ui-ghost`). `ui-outline` and per-component BEM modifiers are gone.
- Notable renames: `layer` → `surface`; public token names only (no `--theme-*` indirection).
- Optional accessibility preference CSS (`--a11y` / design accessibility emit). `accessibility: true` enables all six axes; `Corex.Design.Accessibility` is documented on Hexdocs.

### Components

- Several LiveView event and slot names are normalized (toast, toggle group, pagination, color picker, file upload, marquee). See the [update guide](guides/update.md) rename table.
- Form controls need an explicit `id` when you do not pass `field`. Opt into `auto_invalid` for alert borders on used invalid fields.
- Multi-value datasets use JSON in the DOM (`Corex.Dataset.encode_json/1`).
- `button_group` removed; compose buttons with shared `ui-*` modifiers.
- Marquee: push payload uses `id` (was `marquee_id`); `auto_fill` defaults for clone settling.

### MCP

- Design and guides tools (`list_modifiers`, `get_component_style`, `list_themes`, `design_guide`, installation/guides helpers).
- Cursor protocol negotiation; richer component discovery prompts.

### Requirements

- Elixir `~> 1.17`.
- Phoenix LiveView `>= 1.2.7`, Phoenix `>= 1.8.9` recommended.

See the [update guide](guides/update.md) when upgrading from 0.1.x.

## 0.1.2

### Bug fixes

- [pagination] Align link trigger `aria-label` with Connect SSR; omit labels on dead prev/next links ([#64](https://github.com/corex-ui/corex/pull/64))
- [menu] Fix trigger and items disabled state ([#61](https://github.com/corex-ui/corex/pull/61))
- [tooltip] Non-focusable trigger slot for composition (button/div triggers) ([#62](https://github.com/corex-ui/corex/pull/62))
- [deps] Widen `phoenix_live_view` to `~> 1.1` so generated apps on LiveView 1.1.x or 1.2.x resolve without forcing an upgrade ([#65](https://github.com/corex-ui/corex/pull/65))
- [installer] Join `NODE_PATH` env lists in `corex.new` config for Elixir 1.18 and tailwind 0.4.x
- [file-upload-live] Drop invalid `live_img_preview` sizing attrs; preview size comes from file-upload CSS

### Enhancements

- Integration tests: repeat all OTP / Elixir rows with pinned `phx_new 1.8.4` alongside latest

## 0.1.1

### Bug fixes

- [menu] Fix submenu leaks and LiveView drift on open menus ([#58](https://github.com/corex-ui/corex/issues/58))
- [menu] Scope server `set_open/3` to the targeted menu
- [combobox] Preserve custom item slots after LiveView updates
- [toast] Sanitize action URLs
- [data-table] Harden sort and selection params
- [pagination] Validate page URLs
- [redirect] Validate redirect schemes
- [date-picker] Reduce unnecessary re-renders

### Enhancements

- [menu] Item and trigger layout aligned with select, combobox, and listbox
- [combobox] Default `close_on_select` to `true`
- [docs] Restore `mix corex.new` on Hexdocs
- [mcp] Security hardening

After upgrading within 0.1.x, refresh design CSS with `mix corex.design.build` (the old `mix corex.design` task is retired in 0.2.0).

## 0.1.0

Initial Corex stable release.
