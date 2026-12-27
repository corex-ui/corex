defmodule Corex.Checkbox.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "checkbox",
    parts: [
      :root,
      :hidden_input,
      :control,
      :label,
      :indicator,
      indeterminate:
        {"{{id}}:indeterminate",
         [
           "hidden",
           "data-state",
           "dir",
           "id",
           "data-active",
           "data-focus",
           "data-focus-visible",
           "data-hover",
           "data-disabled",
           "data-readonly",
           "data-invalid",
           "data-required"
         ]}
    ]

  import Corex.Checkable.Helpers, only: [visual_state: 1]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Checkable.Connect, as: CheckableConnect
  alias Corex.Checkbox.Props

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))
  def props(assigns) when is_map(assigns), do: CheckableConnect.props(assigns, "checkbox")

  @spec root(map()) :: map()
  def root(assigns) do
    state = visual_state(Map.get(assigns, :checked))
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :root, assigns, %{
      "data-orientation" => orientation,
      "htmlFor" => Spec.id("checkbox", :hidden_input, assigns),
      "for" => Spec.id("checkbox", :hidden_input, assigns),
      "data-state" => state,
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    CheckableConnect.hidden_input(assigns, "checkbox", input_value: "true")
  end

  @spec control(map()) :: map()
  def control(assigns) do
    state = visual_state(Map.get(assigns, :checked))
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :control, assigns, %{
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec label(map()) :: map()
  def label(assigns) do
    state = visual_state(Map.get(assigns, :checked))
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :label, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    state = visual_state(Map.get(assigns, :checked))
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :indicator, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec indeterminate(map()) :: map()
  def indeterminate(assigns) do
    state = visual_state(Map.get(assigns, :checked))
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :indeterminate, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
