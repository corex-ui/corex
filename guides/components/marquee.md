# Marquee

Marquee / ticker for Phoenix LiveView. Behavior follows [Zag.js Marquee](https://zagjs.com/components/react/marquee).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.marquee id="marquee-1"
  class="marquee"
  items={[
    %{name: "Apple", logo: "🍎"},
    %{name: "Banana", logo: "🍌"},
    %{name: "Cherry", logo: "🍒"}
  ]}
  duration={20}
  spacing="2rem"
  pause_on_interaction
>
  <:item :let={item}>
    <span>{item.logo}</span>
    <span>{item.name}</span>
  </:item>
</.marquee>
```

### Custom slots

```heex
<.marquee id="marquee-2"
  class="marquee"
  items={[
    %{name: "Home", icon: "hero-home"},
    %{name: "User", icon: "hero-user"},
    %{name: "Cog", icon: "hero-cog-6-tooth"}
  ]}
  duration={25}
  spacing="2rem"
  pause_on_interaction
>
  <:item :let={item}>
    <.heroicon name={item.icon} />
    <span>{item.name}</span>
  </:item>
</.marquee>
```

<!-- tabs-close -->

## Interactive content

The marquee keeps a seamless loop by rendering duplicate copies of each item.
Only the primary copy stays live: nested Corex components keep their ids and hooks.
Duplicate copies are decorative (`aria-hidden`), with ids, `phx-hook`, and form `name`
attributes stripped and focusable controls disabled so they cannot steal focus or
confuse Zag wiring. Clones stay hoverable so native `title` tooltips still work.

Prefer non-interactive chips or static markup in a scrolling marquee when every
card on screen must respond to input. Put interactive demos in a static grid instead.

## API

Requires a stable `id` on `<.marquee>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`pause/1`](#pause/1) | Pause animation (client) | `%Phoenix.LiveView.JS{}` |
| [`pause/2`](#pause/2) | Pause animation (server) | `socket` |
| [`resume/1`](#resume/1) | Resume animation (client) | `%Phoenix.LiveView.JS{}` |
| [`resume/2`](#resume/2) | Resume animation (server) | `socket` |
| [`toggle_pause/1`](#toggle_pause/1) | Toggle pause (client) | `%Phoenix.LiveView.JS{}` |
| [`toggle_pause/2`](#toggle_pause/2) | Toggle pause (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.marquee>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_pause_change="marquee_pause_changed"` | Pause state changes | `%{"id" => id, "paused" => boolean}` |
| `on_loop_complete="marquee_loop_complete"` | One loop finishes | `%{"id" => id}` |
| `on_complete="marquee_complete"` | All loops finish (`loop_count > 0`) | `%{"id" => id}` |

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_pause_change_client="marquee-pause-changed"` | Pause state changes | `id`, `paused` |
| `on_loop_complete_client="marquee-loop-complete"` | One loop finishes | `id` |
| `on_complete_client="marquee-complete"` | All loops finish | `id` |

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `marquee.css`, then set `class="marquee"` on `<.marquee>`.

```css
[data-marquee-root] {}
[data-marquee-viewport] {}
[data-marquee-content] {}
[data-marquee-item] {}
[data-marquee-edge] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.marquee>`).

Attrs: `duration`, `speed`, `spacing`, `auto_fill`, `pause_on_interaction`, `paused`, `delay`, `loop_count`, `reverse`, `respect_reduced_motion`, and the `on_*` event hooks above.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `marquee` |
| Accent | `marquee ui-accent` |
| Brand | `marquee ui-brand` |
| Alert | `marquee ui-alert` |
| Info | `marquee ui-info` |
| Success | `marquee ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `marquee ui-size-sm` |
| MD | `marquee ui-size-md` |
| LG | `marquee ui-size-lg` |
| XL | `marquee ui-size-xl` |

<!-- tabs-close -->
