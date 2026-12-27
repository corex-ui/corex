defmodule Corex.Select.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "select",
    parts: [
      :root,
      :label,
      :control,
      :trigger,
      :positioner,
      :list,
      :content,
      :hidden_select,
      item_group: "{{id}}:optgroup:{{group_id}}",
      item_group_label: "{{id}}:optgroup-label:{{group_id}}",
      item: "{{id}}:option:{{value}}",
      item_text: "{{id}}:item-text:{{value}}",
      item_indicator: "{{id}}:item-indicator:{{value}}"
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Connect.ItemNav

  alias Corex.FormField

  alias Corex.Select.Props
  alias Corex.ValueBinding

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("select", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    vlist = Map.get(assigns, :value) || []
    controlled = Map.get(assigns, :controlled, false)

    {value_str, default_value_str} = ValueBinding.list_pair(vlist, controlled)

    items_json =
      Map.get(assigns, :items_json) || Corex.Dataset.encode_json(Map.get(assigns, :items) || [])

    base = %{
      "data-items" => items_json,
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-placeholder" => Map.get(assigns, :placeholder) || "",
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-close-on-select" => presence_attr(Map.get(assigns, :close_on_select)),
      "data-loop-focus" => presence_attr(Map.get(assigns, :loop_focus)),
      "data-multiple" => presence_attr(Map.get(assigns, :multiple)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }

    base
    |> Map.merge(Corex.Positioning.to_dataset(Map.get(assigns, :positioning)))
    |> merge_optional_select_props(assigns)
    |> put_data_dir_attr(Map.get(assigns, :dir))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp merge_optional_select_props(base, assigns) do
    base
    |> maybe_put("data-on-value-change", Map.get(assigns, :on_value_change))
    |> maybe_put("data-on-value-change-client", Map.get(assigns, :on_value_change_client))
    |> maybe_put("data-redirect", presence_attr(Map.get(assigns, :redirect)))
    |> maybe_put("data-deselectable", presence_attr(Map.get(assigns, :deselectable)))
    |> maybe_put("data-hidden-select-name", Map.get(assigns, :hidden_select_name))
    |> maybe_put(
      "data-update-trigger",
      if(Map.get(assigns, :update_trigger, true), do: nil, else: "false")
    )
  end

  @spec root(map()) :: map()
  def root(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")
    dir = Map.get(assigns, :dir)

    Connect.part("select", :root, assigns, %{
      "data-orientation" => orientation,
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
    |> put_dir_attr(dir)
  end

  @spec label(map()) :: map()
  def label(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :label, assigns, %{
      "data-orientation" => orientation,
      "dir" => Map.get(assigns, :dir),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :control, assigns, %{
      "data-orientation" => orientation,
      "dir" => Map.get(assigns, :dir),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :trigger, assigns, %{
      "data-orientation" => orientation,
      "dir" => Map.get(assigns, :dir),
      "type" => "button",
      "role" => "combobox",
      "aria-haspopup" => "listbox",
      "aria-expanded" => "false",
      "aria-controls" =>
        "#{Spec.id("select", :list, assigns)} #{Spec.id("select", :content, assigns)}",
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation,
      "style" =>
        "position:fixed;isolation:isolate;width:var(--reference-width);pointer-events:none;top:0px;left:0px;transform:translate3d(0, -100vh, 0);z-index:var(--z-index);"
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :content, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation,
      "hidden" => "true"
    })
  end

  @spec list(map()) :: map()
  def list(assigns) do
    Connect.part("select", :list, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "role" => "listbox",
      "aria-labelledby" => "#{Map.get(assigns, :id)}:label",
      "tabindex" => 0
    })
  end

  @spec hidden_select(map()) :: map()
  def hidden_select(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    Connect.part("select", :hidden_select, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation,
      "aria-hidden" => "true",
      "tabindex" => -1,
      "style" => visually_hidden_style()
    })
  end

  @spec item_group(map()) :: map()
  def item_group(assigns) do
    Connect.part("select", :item_group, assigns, %{
      "data-id" => Map.get(assigns, :group_id),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_group_label(map()) :: map()
  def item_group_label(assigns) do
    Connect.part("select", :item_group_label, assigns, %{
      "data-id" => Map.get(assigns, :group_id),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item(map()) :: map()
  def item(assigns) do
    base =
      Connect.part("select", :item, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  @spec item_text(map()) :: map()
  def item_text(assigns) do
    Connect.part("select", :item_text, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_indicator(map()) :: map()
  def item_indicator(assigns) do
    Connect.part("select", :item_indicator, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end
end
