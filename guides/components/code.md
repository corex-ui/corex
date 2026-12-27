# Code

Displays syntax-highlighted code with Makeup.

## Installation

Add `makeup` and the lexer packages for each language you use:

```elixir
defp deps do
  [
    {:makeup, "~> 1.2"},
    {:makeup_elixir, "~> 1.0.1 or ~> 1.1"},
    {:makeup_html, "~> 1.0"},
    {:makeup_css, "~> 1.0"},
    {:makeup_js, "~> 1.0"}
  ]
end
```

Only `makeup` is required. Add the lexer packages you need; without a lexer, code renders as plain escaped text.

## Security

Highlighted output is assigned as `{:safe, html}` and interpolated without
escaping. Treat the `code` attr as **trusted** (developer-authored or sanitized).
Do not pass untrusted user input — an HTML-capable Makeup lexer can emit markup
into the page.

## Anatomy

### Basic Usage

```heex
<.code code="def hello, do: :world" />
```

### Multi-line with heredoc

Use `"""` heredoc for readable multi-line code in templates:

```heex
<.code code={"""
defmodule Hello do
  def world, do: "Hello, World!"
end
"""} />
```

### Loading from a file

```heex
<.code code={File.read!("priv/code_examples/example.ex")} language={:elixir} />
```

Or in a controller, load the file and pass the contents:

```elixir
def my_page(conn, _params) do
  code = File.read!("priv/code_examples/example.ex")

  render(conn, :my_page, code: code)
end
```

```heex
<.code code={@code} language={:elixir} />
```

The `language` attribute maps to Makeup's registry (e.g. `:elixir` → `"elixir"`).
Add the corresponding lexer package to your deps for each language. Without it, code renders as plain escaped text.

## Style

Use data attributes to target elements:

```css
[data-code-root] {}
[data-code-content] {}
```

With Corex Design, syntax highlighting styles are included in
`code.css`. Nothing else is required.

Axes: **Size** (`text-sm` … `text-xl`, or `ui-size-*`), **Radius** (`ui-rounded-*`), **Max width** (`code--max-w-*` / `max-w-*`). See the [modifier guide](modifiers.html).

Without Corex Design, run `mix corex.design.code` to generate the Makeup stylesheet and
import it in your CSS:

```bash
mix corex.design.code
mix corex.design.code assets/styles/syntax.css
mix corex.design.code --force
```

```css
@import "./code_highlight.css";
```
