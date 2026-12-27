defmodule Corex.ToggleGroup.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "toggle-group",
    parts: [
      :root,
      :item
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.ToggleGroup.Props
  alias Corex.ValueBinding

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("toggle-group", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    {value_str, default_value_str} =
      ValueBinding.list_pair(
        Map.get(assigns, :value) || [],
        Map.get(assigns, :controlled, false) == true
      )

    %{
      "data-deselectable" => presence_attr(Map.get(assigns, :deselectable)),
      "data-loop-focus" => presence_attr(Map.get(assigns, :loopFocus)),
      "data-roving-focus" => presence_attr(Map.get(assigns, :rovingFocus)),
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-multiple" => presence_attr(Map.get(assigns, :multiple)),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client)
    }
    |> put_data_dir_attr_from_assigns(assigns)
  end

  @spec root(map()) :: map()
  def root(assigns) do
    base =
      Connect.part("toggle-group", :root, assigns, %{
        "data-orientation" => Map.get(assigns, :orientation, "vertical"),
        "data-disabled" => Map.get(assigns, :disabled),
        "style" => "outline: none;"
      })
      |> put_dir_attr_from_assigns(assigns)

    case Map.get(assigns, :aria_labelledby) do
      id when is_binary(id) -> Map.put(base, "aria-labelledby", id)
      _ -> base
    end
  end

  @spec item(map()) :: map()
  def item(assigns) do
    value = Map.get(assigns, :value)
    aria_label = Map.get(assigns, :aria_label) || value

    Connect.part("toggle-group", :item, assigns, %{
      "data-value" => value,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "type" => "button",
      "data-disabled" => Map.get(assigns, :disabled_root) || Map.get(assigns, :disabled),
      "data-ownedby" => Spec.id("toggle-group", :root, assigns),
      "disabled" => Map.get(assigns, :disabled_root) || Map.get(assigns, :disabled),
      "data-pressed" => presence_attr(value in Map.get(assigns, :values)),
      "aria-label" => aria_label
    })
    |> put_dir_attr_from_assigns(assigns)
  end
end
