defmodule Corex.Spec.Connect do
  @moduledoc """
  Builds the Zag part marker, id, and first-paint attributes from the generated spec.

  Connect modules still add Corex behaviour the machine does not own, such as
  animation and form-field wiring. The part attribute, id, and structure paint
  always come from the spec so a Zag rename cannot leave a hand-written
  `data-*` key or id behind.
  """

  alias Corex.Spec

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

    Map.merge(generated, stringify_keys(attrs))
  end

  defp fallback_part_id(id, "root", _assigns), do: "#{id}:root"

  defp fallback_part_id(id, part, assigns) do
    Enum.reduce([:index, :value, :channel, :variant, :qualifier], "#{id}:#{kebab(part)}", fn key,
                                                                                             acc ->
      append_fallback_token(acc, Map.get(assigns, key))
    end)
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
