defmodule Corex.Checkable.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  import Corex.Checkable.Helpers,
    only: [
      checked_attr_value: 1,
      checked_default_attr: 2,
      native_checked: 1,
      normalize_checked: 1
    ]

  alias Corex.FormField

  @spec props(map(), String.t()) :: map()
  def props(assigns, _scope) do
    form_field = Map.get(assigns, :form_field, false)
    controlled = Map.get(assigns, :controlled, false)
    checked_val = checked_attr_value(normalize_checked(Map.get(assigns, :checked)))

    default_checked_out =
      if form_field do
        FormField.dataset_default_boolean(Map.get(assigns, :checked))
      else
        checked_default_attr(false, Map.get(assigns, :checked))
      end

    {checked_attr, default_checked_attr} =
      if controlled do
        {checked_val, nil}
      else
        {nil, default_checked_out}
      end

    %{
      "id" => Map.get(assigns, :id),
      "data-default-checked" => default_checked_attr,
      "data-checked" => checked_attr,
      "data-controlled" => presence_attr(controlled),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-value" => Map.get(assigns, :value),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-label" => Map.get(assigns, :label),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-on-checked-change" => Map.get(assigns, :on_checked_change),
      "data-on-checked-change-client" => Map.get(assigns, :on_checked_change_client)
    }
    |> put_data_dir_attr(Map.get(assigns, :dir))
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec hidden_input(map(), String.t(), keyword()) :: map()
  def hidden_input(assigns, scope, opts \\ []) do
    input_value = Keyword.get(opts, :input_value, Map.get(assigns, :value))

    %{
      "id" => Corex.Spec.id(scope, :hidden_input, assigns),
      "type" => "checkbox",
      "checked" => native_checked(Map.get(assigns, :checked)),
      "value" => input_value,
      "name" => Map.get(assigns, :name),
      "required" => presence_attr(Map.get(assigns, :required)),
      "disabled" => presence_attr(Map.get(assigns, :disabled)),
      "aria-labelledby" => Corex.Spec.id(scope, :label, assigns),
      "aria-invalid" => if(Map.get(assigns, :invalid), do: "true", else: "false"),
      "style" => visually_hidden_style()
    }
    |> Map.merge(Corex.Part.attr(scope, "hidden-input", Map.get(assigns, :id)))
  end
end
