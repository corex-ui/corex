defmodule Corex.Checkbox.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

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

  alias Corex.Checkbox.Anatomy.{
    Control,
    HiddenInput,
    Indeterminate,
    Indicator,
    Label,
    Props,
    Root
  }

  alias Corex.Checkable.Connect, as: CheckableConnect

  @spec props(Props.t()) :: map()
  def props(%Props{} = assigns), do: CheckableConnect.props(assigns, "checkbox")

  @spec root(Root.t()) :: map()
  def root(assigns) do
    state = visual_state(assigns.checked)
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :root, assigns, %{
      "data-orientation" => orientation,
      "htmlFor" => Spec.id("checkbox", :hidden_input, assigns),
      "for" => Spec.id("checkbox", :hidden_input, assigns),
      "data-state" => state,
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec hidden_input(HiddenInput.t()) :: map()
  def hidden_input(assigns) do
    CheckableConnect.hidden_input(assigns, "checkbox", input_value: "true")
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    state = visual_state(assigns.checked)
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :control, assigns, %{
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "data-state" => state
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    state = visual_state(assigns.checked)
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :label, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    state = visual_state(assigns.checked)
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :indicator, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec indeterminate(Indeterminate.t()) :: map()
  def indeterminate(assigns) do
    state = visual_state(assigns.checked)
    orientation = Map.get(assigns, :orientation, "horizontal")

    Connect.part("checkbox", :indeterminate, assigns, %{
      "data-orientation" => orientation,
      "data-state" => state
    })
    |> put_dir_attr(assigns.dir)
  end
end
