defmodule Corex.PasswordInput.Connect do
  @moduledoc false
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

  alias Corex.FormField
  alias Corex.PasswordInput.Props
  alias Corex.Spec

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("password-input", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    value_dataset = FormField.default_value_dataset(assigns, Map.get(assigns, :value))

    %{
      "data-value" => nil,
      "data-default-value" => value_dataset,
      "data-default-visible" => presence_attr(Map.get(assigns, :visible)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-ignore-password-managers" =>
        presence_attr(Map.get(assigns, :ignore_password_managers)),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-auto-complete" => Map.get(assigns, :auto_complete),
      "data-on-visibility-change" => Map.get(assigns, :on_visibility_change),
      "data-on-visibility-change-client" => Map.get(assigns, :on_visibility_change_client)
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec root(map()) :: map()

  def root(assigns) do
    Connect.part("password-input", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("password-input", :label, assigns, %{
      "data-orientation" => orientation(assigns),
      "for" => "#{Map.get(assigns, :id)}:input"
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("password-input", :control, assigns, %{
      "data-orientation" => orientation(assigns)
    })
  end

  @spec input(map()) :: map()
  def input(assigns) do
    base =
      Connect.part("password-input", :input, assigns, %{
        "disabled" => presence_attr(Map.get(assigns, :disabled)),
        "name" => Map.get(assigns, :name),
        "form" =>
          if(Map.get(assigns, :form_field, false), do: nil, else: Map.get(assigns, :form)),
        "autocomplete" => Map.get(assigns, :auto_complete),
        "data-orientation" => orientation(assigns)
      })

    Map.reject(base, fn {_k, v} -> is_nil(v) end)
  end

  @spec visibility_trigger(map()) :: map()
  def visibility_trigger(assigns) do
    Connect.part("password-input", :visibility_trigger, assigns, %{
      "type" => "button",
      "data-orientation" => orientation(assigns),
      "aria-label" => Map.get(assigns, :aria_label)
    })
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    Connect.part("password-input", :indicator, assigns, %{
      "data-orientation" => orientation(assigns),
      "aria-hidden" => "true",
      "data-state" => if(Map.get(assigns, :visible, false), do: "visible", else: "hidden")
    })
  end
end
