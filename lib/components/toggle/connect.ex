defmodule Corex.Toggle.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "toggle",
    parts: [
      :root,
      :indicator
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect
  alias Corex.Toggle.Props

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("toggle", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    %{
      "data-pressed" =>
        pressed_controlled_attr(Map.get(assigns, :controlled) == true, Map.get(assigns, :pressed)),
      "data-default-pressed" =>
        pressed_default_attr(Map.get(assigns, :controlled) == true, Map.get(assigns, :pressed)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-on-pressed-change" => Map.get(assigns, :on_pressed_change),
      "data-on-pressed-change-client" => Map.get(assigns, :on_pressed_change_client)
    }
    |> put_data_dir_attr_from_assigns(assigns)
  end

  defp pressed_controlled_attr(true, pressed), do: if(pressed, do: "true", else: "false")
  defp pressed_controlled_attr(false, _), do: nil

  defp pressed_default_attr(true, _), do: nil

  defp pressed_default_attr(false, pressed) do
    if pressed, do: "true", else: nil
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("toggle", :root, assigns, %{
      "type" => "button",
      "data-pressed" => presence_attr(Map.get(assigns, :pressed)),
      "data-disabled" => Map.get(assigns, :disabled)
    })
    |> put_dir_attr_from_assigns(assigns)
  end

  @spec indicator(map()) :: map()

  def indicator(assigns) do
    Connect.part("toggle", :indicator, assigns, %{
      "data-pressed" => presence_attr(Map.get(assigns, :pressed)),
      "data-disabled" => Map.get(assigns, :disabled)
    })
    |> put_dir_attr_from_assigns(assigns)
  end
end
