defmodule Corex.Code do
  @moduledoc ~S'''
  Displays syntax-highlighted code with Makeup.

  ## Anatomy

  ```heex
  <.code code="def hello, do: :world" />
  ```

  Events, forms, API, and styling live in the [code guide](components/code.html).
  '''
  @doc type: :component
  use Phoenix.Component

  attr(:code, :string, required: true, doc: "The raw source code to display")

  attr(:language, :atom,
    default: :elixir,
    doc:
      "The language name in Makeup's registry (e.g. :elixir, :html). Add the lexer package to deps; otherwise renders as plain escaped text."
  )

  attr(:inline, :boolean, default: false, doc: "Whether to display the code inline")

  attr(:rest, :global)

  def code(assigns) do
    makeup = Module.concat(["Elixir", "Makeup"])

    unless Code.ensure_loaded?(makeup) do
      raise """
      Corex.Code requires makeup.

      Add it to your mix.exs:

        {:makeup, "~> 1.2"}

      Add lexer packages for each language you use (e.g. makeup_elixir, makeup_html).
      """
    end

    assigns = assign(assigns, :highlighted_html, {:safe, highlight_code(assigns)})

    ~H"""
      <pre
        :if={!@inline}
        data-code-root
        tabindex="0"
        {@rest}
      >
        <code data-code-content>{@highlighted_html}</code>
      </pre>
      <code :if={@inline} data-code-root {@rest}>
        <span data-code-content>{@highlighted_html}</span>
      </code>
    """
  end

  defp highlight_code(assigns) do
    name = to_string(assigns.language)
    registry = Module.concat(["Elixir", "Makeup", "Registry"])
    makeup = Module.concat(["Elixir", "Makeup"])

    case registry.fetch_lexer_by_name(name) do
      {:ok, _} ->
        makeup.highlight_inner_html(assigns.code, lexer: name)

      :error ->
        assigns.code
        |> Phoenix.HTML.html_escape()
        |> Phoenix.HTML.safe_to_string()
    end
  end
end
