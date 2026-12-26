defmodule Corex.Switch.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "switch",
    parts: [
      root: "switch:{{id}}",
      hidden_input: "switch:{{id}}:input",
      control: "switch:{{id}}:control",
      thumb: "switch:{{id}}:thumb",
      label: "switch:{{id}}:label"
    ]

  alias Corex.Switch.Anatomy.{Control, HiddenInput, Label, Props, Root, Thumb}

  alias Corex.Checkable.Connect, as: CheckableConnect

  @spec props(Props.t()) :: map()
  def props(assigns) do
    CheckableConnect.props(assigns, "switch")
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    state = data_state(assigns.checked, "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    %{
      "data-switch-root" => assigns.id,
      "data-orientation" => orientation,
      "id" => "switch:#{assigns.id}",
      "htmlFor" => "switch:#{assigns.id}:input",
      "for" => "switch:#{assigns.id}:input",
      "data-state" => state,
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec hidden_input(HiddenInput.t()) :: map()
  def hidden_input(assigns) do
    CheckableConnect.hidden_input(assigns, "switch")
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    state = data_state(assigns.checked, "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    %{
      "data-switch-control" => assigns.id,
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "id" => "switch:#{assigns.id}:control",
      "data-state" => state
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec thumb(Thumb.t()) :: map()
  def thumb(assigns) do
    state = data_state(assigns.checked, "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    %{
      "data-switch-thumb" => assigns.id,
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "id" => "switch:#{assigns.id}:thumb",
      "data-state" => state
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    state = data_state(assigns.checked, "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    %{
      "data-switch-label" => assigns.id,
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "id" => "switch:#{assigns.id}:label",
      "data-state" => state
    }
    |> put_dir_attr(assigns.dir)
  end
end
