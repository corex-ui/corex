# Timer

Timer for Phoenix LiveView. Behavior follows [Zag.js Timer](https://zagjs.com/components/react/timer).
Countdown leading-zero collapse is on by default when `countdown` is true. Override with `collapse_leading_zeros={false}` or fixed `segments`.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.timer id="timer-1" start_ms={60_000} class="timer" />
```

### With triggers

```heex
<.timer id="timer-2" start_ms={60_000} class="timer">
  <:start_trigger><.heroicon name="hero-play" /></:start_trigger>
  <:pause_trigger><.heroicon name="hero-pause" /></:pause_trigger>
  <:resume_trigger><.heroicon name="hero-play" /></:resume_trigger>
  <:reset_trigger><.heroicon name="hero-arrow-path" /></:reset_trigger>
</.timer>
```

### Countdown

```heex
<.timer id="timer-3" countdown start_ms={60_000} target_ms={0} class="timer">
  <:start_trigger><.heroicon name="hero-play" /></:start_trigger>
  <:pause_trigger><.heroicon name="hero-pause" /></:pause_trigger>
  <:resume_trigger><.heroicon name="hero-play" /></:resume_trigger>
  <:reset_trigger><.heroicon name="hero-arrow-path" /></:reset_trigger>
</.timer>
```

### Interval tick

```heex
<.timer id="timer-4" start_ms={60_000} interval={2000} auto_start class="timer">
  <:start_trigger><.heroicon name="hero-play" /></:start_trigger>
  <:pause_trigger><.heroicon name="hero-pause" /></:pause_trigger>
  <:resume_trigger><.heroicon name="hero-play" /></:resume_trigger>
  <:reset_trigger><.heroicon name="hero-arrow-path" /></:reset_trigger>
</.timer>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.timer>`. Use trigger slots and `auto_start` for built-in controls; use the API for imperative control from LiveView or the client.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`start/1`](#start/1) | Start timer (client) | `%Phoenix.LiveView.JS{}` |
| [`start/2`](#start/2) | Start timer (server) | `socket` |
| [`pause/1`](#pause/1) | Pause timer (client) | `%Phoenix.LiveView.JS{}` |
| [`pause/2`](#pause/2) | Pause timer (server) | `socket` |
| [`resume/1`](#resume/1) | Resume timer (client) | `%Phoenix.LiveView.JS{}` |
| [`resume/2`](#resume/2) | Resume timer (server) | `socket` |
| [`reset/1`](#reset/1) | Reset timer (client) | `%Phoenix.LiveView.JS{}` |
| [`reset/2`](#reset/2) | Reset timer (server) | `socket` |
| [`restart/1`](#restart/1) | Restart timer (client) | `%Phoenix.LiveView.JS{}` |
| [`restart/2`](#restart/2) | Restart timer (server) | `socket` |
| [`state/1`](#state/1) | Read machine state (client) | `%Phoenix.LiveView.JS{}` |
| [`state/2`](#state/2) | Read machine state (client, opts) | `%Phoenix.LiveView.JS{}` |
| [`state/3`](#state/3) | Read machine state (server) | `socket` |

### Machine state (`state/2`, `state/3`)

Replies with `corex:timer:state-response` (server) or `corex:timer:state` on the host (client). Payload includes Zag machine fields:

| Field | Type | Meaning |
| ----- | ---- | ------- |
| `running` | boolean | Timer is running |
| `paused` | boolean | Timer is paused |
| `progressPercent` | number | Progress toward target |
| `time` | map | `{days, hours, minutes, seconds, milliseconds}` |
| `formattedTime` | map | Same keys, string values |

## Events

Pick an event name and pass it to `on_*` on `<.timer>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_tick="timer_tick"` | Each tick | `%{"id" => id, "formattedTime" => string, ...}` |
| `on_complete="timer_complete"` | Countdown reaches target | `%{"id" => id}` |

<!-- tabs-open -->

### on_tick

```heex
<.timer id="timer-7"
  countdown
  start_ms={3_600_000}
  target_ms={0}
  class="timer"
  on_tick="timer_tick"
  on_complete="timer_complete"
>
  <:start_trigger><.heroicon name="hero-play" /></:start_trigger>
  <:pause_trigger><.heroicon name="hero-pause" /></:pause_trigger>
  <:resume_trigger><.heroicon name="hero-play" /></:resume_trigger>
  <:reset_trigger><.heroicon name="hero-arrow-path" /></:reset_trigger>
</.timer>
```

```elixir
def handle_event("timer_tick", %{"id" => id} = params, socket) do
  {:noreply, assign(socket, :last_tick, Map.get(params, "formattedTime"))}
end

def handle_event("timer_complete", %{"id" => _id}, socket) do
  {:noreply, socket}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_tick_client="timer-tick"` | Each tick | `id`, formatted time fields |
| `on_complete_client="timer-complete"` | Countdown completes | `id` |

<!-- tabs-open -->

### on_tick_client

```heex
<.timer
  id="timer-events-client"
  countdown
  start_ms={3_600_000}
  target_ms={0}
  class="timer"
  on_tick_client="timer-tick"
  on_complete_client="timer-complete"
>
  <:start_trigger><.heroicon name="hero-play" /></:start_trigger>
  <:pause_trigger><.heroicon name="hero-pause" /></:pause_trigger>
  <:resume_trigger><.heroicon name="hero-play" /></:resume_trigger>
  <:reset_trigger><.heroicon name="hero-arrow-path" /></:reset_trigger>
</.timer>
```

```javascript
const el = document.getElementById("timer-events-client");
el?.addEventListener("timer-tick", (e) => console.log(e.detail));
el?.addEventListener("timer-complete", (e) => console.log(e.detail));
```

<!-- tabs-close -->

## Style

Import `timer.css` and stack modifiers on the host (`class` on `<.timer>`). Use Tailwind `max-w-*` on the root for width caps.

```css
@import "../corex/corex.css";
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on action triggers.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `timer` |
| Accent | `timer ui-accent` |
| Brand | `timer ui-brand` |
| Alert | `timer ui-alert` |
| Info | `timer ui-info` |
| Success | `timer ui-success` |


### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `timer ui-size-sm` |
| MD | `timer ui-size-md` |
| LG | `timer ui-size-lg` |
| XL | `timer ui-size-xl` |

<!-- tabs-close -->
