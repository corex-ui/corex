defmodule Corex.Editable.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "editable",
    parts: [
      :input,
      :preview,
      form_value:
        {"{{id}}-value",
         ["id", "name", "value", "form", "type", "hidden", "tabindex", "aria-hidden"]}
    ]

  alias Corex.Spec

  alias Corex.FormField

  alias Corex.Editable.Anatomy.{
    FormValue,
    Input,
    Preview,
    Props
  }

  defp orientation(assigns), do: Map.get(assigns, :orientation, "horizontal")

  @spec props(Props.t()) :: map()
  def props(assigns) do
    value_dataset = FormField.default_value_dataset(assigns, assigns.value || "")

    %{
      "id" => assigns.id,
      "data-value" => nil,
      "data-default-value" => value_dataset,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-readonly" => presence_attr(assigns.read_only),
      "data-required" => presence_attr(assigns.required),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-dir" => assigns.dir,
      "data-orientation" => orientation(assigns),
      "data-default-edit" => presence_attr(assigns.default_edit),
      "data-placeholder" => assigns.placeholder,
      "data-activation-mode" => assigns.activation_mode,
      "data-select-on-focus" => presence_attr(assigns.select_on_focus),
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec form_value(FormValue.t()) :: map()
  def form_value(assigns) do
    %{
      "type" => "text",
      "hidden" => "true",
      "tabindex" => "-1",
      "aria-hidden" => "true",
      "autocomplete" => "off",
      "data-editable-form-value" => assigns.id,
      "id" => "#{assigns.id}-value",
      "value" => assigns.value || ""
    }
    |> maybe_put("name", assigns.name)
    |> maybe_put("form", assigns.form)
  end

  @spec input(Input.t()) :: map()
  def input(assigns) do
    %{
      "data-editable-input" => assigns.id,
      "disabled" => presence_attr(assigns.disabled),
      "id" => Spec.id("editable", :input, assigns),
      "required" => presence_attr(assigns.required),
      "readonly" => presence_attr(assigns.read_only),
      "aria-label" => assigns.aria_label,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-readonly" => presence_attr(assigns.read_only),
      "dir" => assigns.dir,
      "data-orientation" => orientation(assigns)
    }
    |> maybe_put("placeholder", assigns.placeholder)
    |> maybe_put("name", assigns.name)
    |> maybe_put("form", assigns.form)
    |> maybe_put("value", assigns.value)
    |> maybe_put("hidden", if(assigns.editing, do: nil, else: ""))
  end

  @spec preview(Preview.t()) :: map()
  def preview(assigns) do
    %{
      "data-editable-preview" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation(assigns),
      "id" => Spec.id("editable", :preview, assigns),
      "data-placeholder-shown" => presence_attr(assigns.empty),
      "aria-label" => assigns.aria_label,
      "tabindex" => "0",
      "hidden" => if(assigns.editing, do: "", else: nil)
    }
  end
end
