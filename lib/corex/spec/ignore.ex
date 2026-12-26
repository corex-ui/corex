defmodule Corex.Spec.Ignore do
  @moduledoc """
  Builds the `JS.ignore_attributes/2` payload for a part from its spec.

  Before this existed, every component module carried an `@ignored_attrs` list
  and a matching `ignore_<part>/1` function, 2,440 entries across 34 modules.
  The list drifted: v2 removed `data-hover`, `data-focus`, `data-active`, and
  `data-readonly`, and the hand-written lists kept ignoring them.

  The spec is generated from the installed Zag package, so this cannot drift.

  ## Usage

  Inside a connect module, declare the parts that need ignoring:

      defmodule Corex.Toggle.Connect do
        use Corex.Component, [:connect]
        use Corex.Spec.Ignore, scope: "toggle", parts: [root: "toggle:{{id}}"]

        # `ignore_root/1` and `mounted_root/1` are now generated.
      end

  The `:parts` option maps an Elixir function name to an id template. `{{id}}`
  is replaced with the component id from the assigns. `{{index}}` and
  `{{value}}` are also substituted, which covers collection parts such as
  slider thumbs and tree-view rows.

  A part that Zag does not define (a Corex-only node such as the slider's
  hidden input) passes its ignore list explicitly:

      use Corex.Spec.Ignore,
        scope: "slider",
        parts: [
          root: "slider:{{id}}",
          hidden_input: {"slider:{{id}}:input:{{index}}", ~w(id name value disabled type dir form required)}
        ]

  When the Elixir function name does not match the Zag part, pass the Zag
  part as a string:

      trigger: {"accordion:{{id}}:trigger:{{value}}", "itemTrigger"}
  """

  alias Corex.Selectors
  alias Corex.Spec
  alias Corex.Spec.Ignore
  alias Phoenix.LiveView.JS

  defmacro __using__(opts) do
    scope = Keyword.fetch!(opts, :scope)
    parts = Keyword.fetch!(opts, :parts)

    unless is_binary(scope) do
      raise ArgumentError, "Corex.Spec.Ignore expects scope: \"...\", got: #{inspect(scope)}"
    end

    # Fail at compile time, with the regeneration hint, rather than at runtime.
    _ = Spec.fetch!(scope)

    quoted_parts =
      for {name, spec} <- parts do
        expanded =
          case spec do
            {template, second} ->
              {Macro.expand(template, __CALLER__), Macro.expand(second, __CALLER__)}

            template ->
              Macro.expand(template, __CALLER__)
          end

        {template, ignored} = part_spec(expanded, scope, name)

        # The function is defined with the caller's part name, so no atom is
        # ever built from a string at runtime.
        quote do
          @doc false
          def unquote(:"ignore_#{name}")(assigns) do
            JS.ignore_attributes(
              unquote(ignored),
              to: Selectors.css_id(Ignore.expand(unquote(template), assigns))
            )
          end
        end
      end

    quote do
      (unquote_splicing(quoted_parts))
    end
  end

  defp part_spec(template, scope, name) when is_binary(template) do
    {template, Spec.ignored_attrs(scope, zag_part(name))}
  end

  # Corex-only part: the caller owns the list because Zag has no anatomy for it.
  defp part_spec({template, ignored}, _scope, _name)
       when is_binary(template) and is_list(ignored) do
    {template, ignored}
  end

  # Elixir function names are snake_case; Zag anatomy names are camelCase.
  # Accordion's `trigger` function maps to Zag's `itemTrigger`, so the caller
  # can pass the Zag part explicitly.
  defp part_spec({template, zag_part}, scope, _name)
       when is_binary(template) and is_binary(zag_part) do
    {template, Spec.ignored_attrs(scope, zag_part)}
  end

  defp part_spec(other, scope, name) do
    raise ArgumentError, """
    Corex.Spec.Ignore: bad part spec for #{inspect(name)} in #{inspect(scope)}:

        #{inspect(other)}

    Expected a template string, or {template, ignored_attrs}.
    """
  end

  defp zag_part(name) when is_atom(name), do: zag_part(Atom.to_string(name))

  defp zag_part(name) when is_binary(name) do
    name
    |> String.split("_")
    |> case do
      [first | rest] -> first <> Enum.map_join(rest, &String.capitalize/1)
    end
  end

  @doc """
  Substitutes `{{id}}`, `{{index}}`, and `{{value}}` in an id template.

  Unknown placeholders raise so a typo cannot silently produce a selector that
  matches nothing.
  """
  @spec expand(String.t(), map()) :: String.t()
  def expand(template, assigns) when is_binary(template) and is_map(assigns) do
    Regex.replace(~r/\{\{(\w+)\}\}/, template, fn match, key ->
      case Map.fetch(assigns, String.to_existing_atom(key)) do
        {:ok, nil} ->
          raise ArgumentError,
                "Corex.Spec.Ignore: #{match} is nil for #{inspect(template)}; " <>
                  "the component did not set :#{key}"

        {:ok, value} ->
          to_string(value)

        :error ->
          raise ArgumentError,
                "Corex.Spec.Ignore: unknown placeholder #{match} in #{inspect(template)}"
      end
    end)
  end
end
