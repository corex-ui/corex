# Carousel

Carousel for Phoenix LiveView. Behavior follows [Zag.js Carousel](https://zagjs.com/components/react/carousel).
## Anatomy

| Goal | API |
| ---- | --- |
| Image gallery | `items={[Corex.Image.new("/images/a.jpg", alt: "A"), ...]}`: renders `<img>` per slide |
| Custom slides | `items={@posts}` + `<:item :let={post}>` — your markup per slide |
| Full structure | `compound` + `carousel_*` subcomponents |

## Items

Pass `items` for simple-mode slides. Image galleries use [`Corex.Image`](Corex.Image.html) — see
[`Corex.Image.new/2`](Corex.Image.html#new/2). Custom slides use any list plus the `<:item>` slot.

| `items` | `<:item>` slot | Result |
| ------- | -------------- | ------ |
| `[%Corex.Image{}, ...]` | omitted | `<img src alt class>` per slide |
| any list | `<:item :let={item}>` | your markup via `render_slot/2` |
| — | — | compound mode: set `item_count` and use `carousel_item` |

Without `<:item>`, every entry must be `%Corex.Image{}`; other values raise at render time.

Slides may include links and other controls; off-view slides are marked `inert` on the client so they stay out of the tab order.

<!-- tabs-open -->

### Images

```heex
<.carousel id="carousel-1"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall"),
    Corex.Image.new("/images/sand.jpg", alt: "Sand"),
    Corex.Image.new("/images/star.jpg", alt: "Star"),
    Corex.Image.new("/images/winter.jpg", alt: "Winter")
  ]}
  class="carousel"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

### Custom content

```heex
<.carousel id="carousel-2" items={@posts} class="carousel">
  <:item :let={post}>
    <article>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <.navigate to="#" class="link">Read more</.navigate>
    </article>
  </:item>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

### Compound

```heex
<.carousel id="carousel-3" compound :let={ctx} item_count={2} class="carousel">
  <.carousel_root ctx={ctx}>
    <.carousel_viewport ctx={ctx}>
      <.carousel_item ctx={ctx} index={0}>First slide</.carousel_item>
      <.carousel_item ctx={ctx} index={1}>Second slide</.carousel_item>
    </.carousel_viewport>
    <.carousel_control ctx={ctx}>
      <.carousel_previous_trigger ctx={ctx}><.heroicon name="hero-arrow-left" /></.carousel_previous_trigger>
      <.carousel_indicator_group ctx={ctx}>
        <.carousel_indicator ctx={ctx} index={0} />
        <.carousel_indicator ctx={ctx} index={1} />
      </.carousel_indicator_group>
      <.carousel_next_trigger ctx={ctx}><.heroicon name="hero-arrow-right" /></.carousel_next_trigger>
    </.carousel_control>
  </.carousel_root>
</.carousel>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.carousel>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`play/1`](#play/1) | Start or resume autoplay (client) | `%Phoenix.LiveView.JS{}` |
| [`play/2`](#play/2) | Start or resume autoplay (server) | `socket` |
| [`pause/1`](#pause/1) | Pause autoplay (client) | `%Phoenix.LiveView.JS{}` |
| [`pause/2`](#pause/2) | Pause autoplay (server) | `socket` |
| [`scroll_next/1`](#scroll_next/1) | Next page (client) | `%Phoenix.LiveView.JS{}` |
| [`scroll_next/2`](#scroll_next/2) | Next page with `instant` (client) | `%Phoenix.LiveView.JS{}` |
| [`scroll_next/3`](#scroll_next/3) | Next page (server) | `socket` |
| [`scroll_prev/1`](#scroll_prev/1) | Previous page (client) | `%Phoenix.LiveView.JS{}` |
| [`scroll_prev/2`](#scroll_prev/2) | Previous page with `instant` (client) | `%Phoenix.LiveView.JS{}` |
| [`scroll_prev/3`](#scroll_prev/3) | Previous page (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.carousel>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_page_change="carousel_page_changed"` | Active page changes | `%{"id" => id, "page" => page, "pageSnapPoint" => snap}` |

<!-- tabs-open -->

### on_page_change

```heex
<.carousel id="carousel-6"
  class="carousel"
  on_page_change="carousel_page_changed"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

```elixir
def handle_event("carousel_page_changed", %{"id" => _id, "page" => page}, socket) do
  {:noreply, assign(socket, :carousel_page, page)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_page_change_client="carousel-page-changed"` | Active page changes | `id`, `page`, `pageSnapPoint` |

<!-- tabs-open -->

### on_page_change_client

```heex
<.carousel
  id="carousel-events-client"
  class="carousel"
  on_page_change_client="carousel-page-changed"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

```javascript
const el = document.getElementById("carousel-events-client");
el?.addEventListener("carousel-page-changed", (e) => console.log(e.detail));
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `carousel.css`, then set `class="carousel"` on `<.carousel>`.

```css
[data-carousel-root] {}
[data-carousel-control] {}
[data-carousel-viewport] {}
[data-carousel-item] {}
[data-carousel-previous-trigger] {}
[data-carousel-next-trigger] {}
[data-carousel-indicator-group] {}
[data-carousel-indicator] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.carousel>`).

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on nav triggers. Variant modifiers control prev/next/autoplay trigger surface treatment. Default is subtle; add `carousel ui-solid` for filled nav controls.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `carousel` |
| Accent | `carousel ui-accent` |
| Brand | `carousel ui-brand` |
| Alert | `carousel ui-alert` |
| Info | `carousel ui-info` |
| Success | `carousel ui-success` |

```heex
<.carousel id="carousel"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
  class="carousel"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
<.carousel id="carousel-2"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
  class="carousel ui-accent"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

### Variant

Visual treatment of prev/next/autoplay triggers only.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `carousel` or `carousel ui-accent` |
| Solid | `carousel ui-accent ui-solid` |

### Size

Layout density for the root, control bar, prev/next triggers, autoplay control, and indicators.

| Modifier | Classes |
| -------- | ------- |
| SM | `carousel ui-size-sm` |
| MD | `carousel ui-size-md` |
| LG | `carousel ui-size-lg` |
| XL | `carousel ui-size-xl` |

```heex
<.carousel id="carousel-3"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
  class="carousel ui-size-sm"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
<.carousel id="carousel-4"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
  class="carousel ui-size-lg"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

### Radius

Corner radius for the slide area and prev/next triggers.

| Modifier | Classes |
| -------- | ------- |
| None | `carousel ui-rounded-none` |
| SM | `carousel ui-rounded-sm` |
| MD | `carousel ui-rounded-md` |
| LG | `carousel ui-rounded-lg` |
| XL | `carousel ui-rounded-xl` |
| Full | `carousel ui-rounded-full` |

```heex
<.carousel id="carousel-5"
  items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}
  class="carousel ui-rounded-md"
>
  <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
</.carousel>
```

<!-- tabs-close -->
