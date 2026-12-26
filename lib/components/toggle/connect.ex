defmodule Corex.Toggle.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "toggle",
    parts: [
      :root,
      :indicator
    ]

  alias Corex.Spec.Connect

  @spec props(map()) :: map()
  def props(assigns) do
    %{
      "id" => Map.get(assigns, :id),
      "data-controlled" => presence_attr(Map.get(assigns, :controlled)),
      "data-pressed" =>
        pressed_controlled_attr(Map.get(assigns, :controlled), Map.get(assigns, :pressed)),
      "data-default-pressed" =>
        pressed_default_attr(Map.get(assigns, :controlled), Map.get(assigns, :pressed)),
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
