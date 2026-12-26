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

  alias Corex.Spec

  alias Corex.Toggle.Anatomy.{Indicator, Props, Root}

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-controlled" => presence_attr(assigns.controlled),
      "data-pressed" => pressed_controlled_attr(assigns.controlled, assigns.pressed),
      "data-default-pressed" => pressed_default_attr(assigns.controlled, assigns.pressed),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-on-pressed-change" => assigns.on_pressed_change,
      "data-on-pressed-change-client" => assigns.on_pressed_change_client
    }
    |> put_data_dir_attr_from_assigns(assigns)
  end

  defp pressed_controlled_attr(true, pressed), do: if(pressed, do: "true", else: "false")
  defp pressed_controlled_attr(false, _), do: nil

  defp pressed_default_attr(true, _), do: nil

  defp pressed_default_attr(false, pressed) do
    if pressed, do: "true", else: nil
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-toggle-root" => assigns.id,
      "type" => "button",
      "id" => Spec.id("toggle", :root, assigns),
      "data-pressed" => presence_attr(assigns.pressed),
      "data-disabled" => assigns.disabled
    }
    |> put_dir_attr_from_assigns(assigns)
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    %{
      "data-toggle-indicator" => assigns.id,
      "id" => Spec.id("toggle", :indicator, assigns),
      "data-pressed" => presence_attr(assigns.pressed),
      "data-disabled" => assigns.disabled
    }
    |> put_dir_attr_from_assigns(assigns)
  end
end
