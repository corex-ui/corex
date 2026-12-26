defmodule Corex.Spec.Connect do
  @moduledoc """
  Builds the Zag part marker and first-paint attributes from the generated spec.

  Connect modules still add Corex behaviour the machine does not own, such as
  animation and form-field wiring. The part attribute itself always comes from
  the spec so a Zag rename cannot leave a hand-written `data-*` key behind.
  """

  alias Corex.Spec

  @doc """
  Returns the Zag part attribute for `scope`/`part`, merged with `attrs`.

  `part` is the Zag anatomy name in camelCase or the snake_case used by
  connect functions.
  """
  @spec part(String.t(), String.t() | atom(), String.t(), map()) :: map()
  def part(scope, part, id, attrs \\ %{}) when is_binary(scope) and is_binary(id) do
    spec = Spec.fetch!(scope)
    zag_part = zag_part(part)

    unless Map.has_key?(spec.parts, zag_part) do
      raise ArgumentError, "Corex.Spec.Connect: #{scope} has no part #{inspect(zag_part)}"
    end

    Map.merge(%{part_attr(scope, zag_part) => id}, attrs)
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
