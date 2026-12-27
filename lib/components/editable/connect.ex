defmodule Corex.Editable.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "editable",
    parts: [
      :input,
      :preview
    ]

  alias Corex.Spec.Connect

  alias Corex.Editable.Props
  alias Corex.FormField
  alias Corex.Spec

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("editable", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    value_dataset = FormField.default_value_dataset(assigns, Map.get(assigns, :value) || "")

    %{
      "data-value" => nil,
      "data-default-value" => value_dataset,
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-default-edit" => presence_attr(Map.get(assigns, :default_edit)),
      "data-placeholder" => Map.get(assigns, :placeholder),
      "data-activation-mode" => Map.get(assigns, :activation_mode),
      "data-select-on-focus" => presence_attr(Map.get(assigns, :select_on_focus)),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client)
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec input(map()) :: map()

  def input(assigns) do
    Connect.part("editable", :input, assigns, %{
      "disabled" => presence_attr(Map.get(assigns, :disabled)),
      "required" => presence_attr(Map.get(assigns, :required)),
      "readonly" => presence_attr(Map.get(assigns, :read_only)),
      "aria-label" => Map.get(assigns, :aria_label),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
    |> maybe_put("placeholder", Map.get(assigns, :placeholder))
    |> maybe_put("name", Map.get(assigns, :name))
    |> maybe_put("form", Map.get(assigns, :form))
    |> maybe_put("value", Map.get(assigns, :value))
    |> maybe_put("hidden", if(Map.get(assigns, :editing), do: nil, else: ""))
  end

  @spec preview(map()) :: map()
  def preview(assigns) do
    Connect.part("editable", :preview, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-placeholder-shown" => presence_attr(Map.get(assigns, :empty)),
      "aria-label" => Map.get(assigns, :aria_label),
      "tabindex" => "0",
      "hidden" => if(Map.get(assigns, :editing), do: "", else: nil)
    })
  end
end
