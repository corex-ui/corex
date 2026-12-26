defmodule Corex.PasswordInput.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "password-input",
    parts: [
      :root,
      :label,
      :control,
      :input,
      :visibility_trigger,
      :indicator
    ]

  alias Corex.Spec.Connect

  alias Corex.PasswordInput.Anatomy.{
    Control,
    Indicator,
    Input,
    Label,
    Props,
    Root,
    VisibilityTrigger
  }

  alias Corex.FormField

  defp orientation(assigns), do: Map.get(assigns, :orientation, "horizontal")

  @spec props(Props.t()) :: map()
  def props(assigns) do
    value_dataset = FormField.default_value_dataset(assigns, Map.get(assigns, :value))

    %{
      "id" => assigns.id,
      "data-value" => nil,
      "data-default-value" => value_dataset,
      "data-default-visible" => presence_attr(assigns.visible),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-readonly" => presence_attr(assigns.read_only),
      "data-required" => presence_attr(assigns.required),
      "data-ignore-password-managers" => presence_attr(assigns.ignore_password_managers),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-auto-complete" => assigns.auto_complete,
      "data-on-visibility-change" => assigns.on_visibility_change,
      "data-on-visibility-change-client" => assigns.on_visibility_change_client
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    Connect.part("password-input", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    Connect.part("password-input", :label, assigns, %{
      "data-orientation" => orientation(assigns),
      "for" => "#{assigns.id}:input"
    })
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    Connect.part("password-input", :control, assigns, %{
      "data-orientation" => orientation(assigns)
    })
  end

  @spec input(Input.t()) :: map()
  def input(assigns) do
    base =
      Connect.part("password-input", :input, assigns, %{
        "disabled" => presence_attr(assigns.disabled),
        "name" => Map.get(assigns, :name),
        "form" =>
          if(Map.get(assigns, :form_field, false), do: nil, else: Map.get(assigns, :form)),
        "autocomplete" => Map.get(assigns, :auto_complete),
        "data-orientation" => orientation(assigns)
      })

    Map.reject(base, fn {_k, v} -> is_nil(v) end)
  end

  @spec visibility_trigger(VisibilityTrigger.t()) :: map()
  def visibility_trigger(assigns) do
    Connect.part("password-input", :visibility_trigger, assigns, %{
      "type" => "button",
      "data-orientation" => orientation(assigns),
      "aria-label" => assigns.aria_label
    })
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    Connect.part("password-input", :indicator, assigns, %{
      "data-orientation" => orientation(assigns),
      "aria-hidden" => "true",
      "data-state" => if(Map.get(assigns, :visible, false), do: "visible", else: "hidden")
    })
  end
end
