defmodule Corex.Spec.Connect do
  @moduledoc """
  Builds the Zag part marker, id, and first-paint attributes from the generated spec.

  Connect modules still add Corex behaviour the machine does not own, such as
  animation and form-field wiring. The part attribute, id, and structure paint
  always come from the spec so a Zag rename cannot leave a hand-written
  `data-*` key or id behind.
  """

  alias Corex.Selectors
  alias Corex.Spec
  alias Phoenix.LiveView.JS

  @form_attrs ~W(value checked name disabled form required)

  # Corex-only nodes Zag does not describe. Spec.Ignore used to carry these
  # lists; Connect.part is now the single ignore source.
  @custom_ignored %{
    {"menu", "root"} => ~W(data-state dir data-orientation id data-focus),
    {"floating-panel", "root"} => ~W(data-state dir data-orientation id data-focus),
    {"date-picker", "decade"} => ~W(id dir),
    {"timer", "segment"} => ~W(hidden id data-type),
    {"clipboard", "copyPart"} =>
      ~W(data-orientation dir id data-active data-focus data-focus-visible data-hover data-disabled),
    {"clipboard", "copiedPart"} =>
      ~W(data-orientation dir id data-active data-focus data-focus-visible data-hover data-disabled),
    {"collapsible", "closedPart"} => ~W(aria-hidden dir id data-disabled),
    {"collapsible", "openedPart"} => ~W(aria-hidden dir id data-disabled),
    {"avatar", "skeleton"} => ~W(id hidden data-state style),
    {"signature-pad", "path"} => ~W(id d style stroke fill opacity),
    {"signature-pad", "error"} => ~W(id role aria-live),
    {"file-upload", "inputSentinel"} => ~W(id type name form value),
    {"radio-group", "indicator"} => ~W(data-orientation dir id hidden data-focus),
    {"checkbox", "indeterminate"} =>
      ~W(hidden data-state dir id data-active data-focus data-focus-visible data-hover data-disabled data-readonly data-invalid data-required)
  }

  @doc """
  Returns the Zag part attribute, spec id, and first-paint structure attrs.

  `part` is the Zag anatomy name in camelCase or the snake_case used by
  connect functions. `assigns_or_id` may be the component assigns or the
  machine id string. Caller `attrs` override generated paint.
  """
  @spec part(String.t(), String.t() | atom(), String.t() | map(), map()) :: map()
  def part(scope, part, assigns_or_id, attrs \\ %{})

  def part(scope, part, id, attrs) when is_binary(scope) and is_binary(id) do
    part(scope, part, %{id: id}, attrs)
  end

  def part(scope, part, assigns, attrs) when is_binary(scope) and is_map(assigns) do
    spec = Spec.fetch!(scope)
    zag_part = zag_part(part)
    id = Map.fetch!(assigns, :id)

    generated =
      if Map.has_key?(spec.parts, zag_part) do
        Spec.paint(scope, zag_part)
        |> Map.put(part_attr(scope, zag_part), id)
        |> Map.put("id", Spec.id(scope, zag_part, assigns))
      else
        %{
          part_attr(scope, zag_part) => id,
          "id" => fallback_part_id(id, zag_part, assigns)
        }
      end

    generated
    |> Map.merge(stringify_keys(attrs))
    |> put_ignore(scope, zag_part)
  end

  defp put_ignore(attrs, scope, part) do
    if Map.has_key?(attrs, "phx-mounted") do
      attrs
    else
      ignored = ignored_for(scope, part)

      case Map.get(attrs, "id") do
        id when is_binary(id) and id != "" ->
          Map.put(attrs, "phx-mounted", JS.ignore_attributes(ignored, to: Selectors.css_id(id)))

        _ ->
          attrs
      end
    end
  end

  defp ignored_for(scope, part) do
    case Map.fetch(@custom_ignored, {scope, part}) do
      {:ok, ignored} ->
        ignored

      :error ->
        spec = Spec.fetch!(scope)
        state = Spec.ignored_attrs(scope, part)
        form = form_attrs_for(spec, part)
        Enum.uniq(state ++ form) |> Enum.sort()
    end
  end

  defp form_attrs_for(spec, part) do
    if input_part?(part) do
      known = Spec.attrs(spec, part)
      Enum.filter(@form_attrs, &(&1 in known))
    else
      []
    end
  end

  defp input_part?(part) do
    String.contains?(part, "Input") or part in ["input", "hiddenSelect"]
  end

  defp fallback_part_id(id, "root", _assigns), do: "#{id}:root"

  defp fallback_part_id(id, part, assigns) do
    Enum.reduce(
      [:index, :value, :type, :channel, :variant, :qualifier],
      "#{id}:#{kebab(part)}",
      fn key, acc ->
        append_fallback_token(acc, Map.get(assigns, key))
      end
    )
  end

  defp append_fallback_token(id, value) when is_binary(value) or is_number(value) do
    token = to_string(value)

    if token != "" and not String.ends_with?(id, ":" <> token) do
      id <> ":" <> token
    else
      id
    end
  end

  defp append_fallback_token(id, _value), do: id

  defp kebab(part) do
    part
    |> String.replace(~r/([a-z0-9])([A-Z])/, "\\1-\\2")
    |> String.downcase()
  end

  defp stringify_keys(attrs) do
    Map.new(attrs, fn
      {key, value} when is_atom(key) -> {Atom.to_string(key), value}
      {key, value} -> {key, value}
    end)
  end

  defp zag_part(part) when is_atom(part), do: zag_part(Atom.to_string(part))

  defp zag_part(part) when is_binary(part) do
    if String.contains?(part, "_") do
      part
      |> String.split("_")
      |> case do
        [first | rest] -> first <> Enum.map_join(rest, &String.capitalize/1)
      end
    else
      part
    end
  end

  defp part_attr(scope, part) do
    kebab =
      part
      |> String.replace(~r/([a-z0-9])([A-Z])/, "\\1-\\2")
      |> String.downcase()

    "data-#{scope}-#{kebab}"
  end
end
