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

    unless Map.has_key?(spec.parts, zag_part) do
      raise ArgumentError, "Corex.Spec.Connect: #{scope} has no part #{inspect(zag_part)}"
    end

    generated =
      spec
      |> then(fn _ -> Spec.paint(scope, zag_part) end)
      |> Map.put(part_attr(scope, zag_part), Map.fetch!(assigns, :id))
      |> Map.put("id", Spec.id(scope, zag_part, assigns))

    Map.merge(generated, stringify_keys(attrs))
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
