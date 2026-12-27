defmodule Corex.Switch.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "switch",
    parts: [
      :root,
      :hidden_input,
      :control,
      :thumb,
      :label
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Checkable.Connect, as: CheckableConnect
  alias Corex.Switch.Props

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    CheckableConnect.props(assigns, "switch")
  end

  @spec root(map()) :: map()
  def root(assigns) do
    state = data_state(Map.get(assigns, :checked), "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("switch", :root, assigns, %{
      "data-orientation" => orientation,
      "htmlFor" => Spec.id("switch", :hidden_input, assigns),
      "for" => Spec.id("switch", :hidden_input, assigns),
      "data-state" => state,
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    CheckableConnect.hidden_input(assigns, "switch")
  end

  @spec control(map()) :: map()
  def control(assigns) do
    state = data_state(Map.get(assigns, :checked), "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("switch", :control, assigns, %{
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec thumb(map()) :: map()
  def thumb(assigns) do
    state = data_state(Map.get(assigns, :checked), "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("switch", :thumb, assigns, %{
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec label(map()) :: map()
  def label(assigns) do
    state = data_state(Map.get(assigns, :checked), "checked", "unchecked")
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("switch", :label, assigns, %{
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
