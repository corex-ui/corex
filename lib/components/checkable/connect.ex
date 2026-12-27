defmodule Corex.Checkable.Connect do
  @moduledoc false
  use Corex.Component, :connect

  import Corex.Checkable.Helpers, only: [native_checked: 1]

  alias Corex.FormField
  alias Corex.Selectors
  alias Corex.Spec
  alias Phoenix.LiveView.JS

  @spec props(map() | struct(), String.t()) :: map()
  def props(%_{} = props, scope), do: props(Spec.Props.to_assigns(props), scope)

  def props(assigns, scope) when is_map(assigns) do
    scope
    |> Spec.Dataset.write(assigns)
    |> Map.merge(%{
      "data-label" => Map.get(assigns, :label),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-on-checked-change" => Map.get(assigns, :on_checked_change),
      "data-on-checked-change-client" => Map.get(assigns, :on_checked_change_client)
    })
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec hidden_input(map(), String.t(), keyword()) :: map()
  def hidden_input(assigns, scope, opts \\ []) do
    input_value = Keyword.get(opts, :input_value, Map.get(assigns, :value))

    %{
      "id" => Spec.id(scope, :hidden_input, assigns),
      "type" => "checkbox",
      "checked" => native_checked(Map.get(assigns, :checked)),
      "value" => input_value,
      "name" => Map.get(assigns, :name),
      "required" => presence_attr(Map.get(assigns, :required)),
      "disabled" => presence_attr(Map.get(assigns, :disabled)),
      "aria-labelledby" => Spec.id(scope, :label, assigns),
      "aria-invalid" => if(Map.get(assigns, :invalid), do: "true", else: "false"),
      "style" => visually_hidden_style()
    }
    |> Map.merge(Corex.Part.attr(scope, "hidden-input", Map.get(assigns, :id)))
    |> Map.put(
      "phx-mounted",
      JS.ignore_attributes(
        Spec.ignored_attrs(scope, "hiddenInput"),
        to: Selectors.css_id(Spec.id(scope, :hidden_input, assigns))
      )
    )
  end
end
