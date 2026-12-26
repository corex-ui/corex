defmodule Corex.Combobox.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "combobox",
    parts: [
      :root,
      :label,
      :control,
      :input,
      :trigger,
      :clear_trigger,
      :positioner,
      :content,
      :list,
      :item_group,
      :item_group_label,
      :item,
      :empty
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.Combobox.Translation, as: ComboboxTranslation

  alias Corex.Connect.ItemNav

  alias Phoenix.LiveView.JS

  alias Corex.ValueBinding

  @spec props(map()) :: map()
  def props(assigns) do
    vlist = coerce_string_list(Map.get(assigns, :value))
    controlled = Map.get(assigns, :controlled, false)
    {value_str, default_value_str} = ValueBinding.list_pair(vlist, controlled)

    items_json =
      Map.get(assigns, :items_json) || Corex.Dataset.encode_json(Map.get(assigns, :items))

    base = %{
      "id" => Map.get(assigns, :id),
      "data-items" => items_json,
      "data-controlled" => presence_attr(controlled),
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-placeholder" => Map.get(assigns, :placeholder),
      "data-close-on-select" => presence_attr(Map.get(assigns, :close_on_select)),
      "data-always-submit-on-enter" => presence_attr(Map.get(assigns, :always_submit_on_enter)),
      "data-auto-focus" => presence_attr(Map.get(assigns, :auto_focus)),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-input-behavior" => Map.get(assigns, :input_behavior),
      "data-loop-focus" => presence_attr(Map.get(assigns, :loop_focus)),
      "data-multiple" => presence_attr(Map.get(assigns, :multiple)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client),
      "data-on-input-value-change" => Map.get(assigns, :on_input_value_change),
      "data-on-input-value-change-client" => Map.get(assigns, :on_input_value_change_client),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-highlight-change" => Map.get(assigns, :on_highlight_change),
      "data-on-highlight-change-client" => Map.get(assigns, :on_highlight_change_client),
      "data-on-select" => Map.get(assigns, :on_select),
      "data-on-select-client" => Map.get(assigns, :on_select_client),
      "data-filter" => presence_attr(Map.get(assigns, :filter)),
      "data-redirect" => presence_attr(Map.get(assigns, :redirect)),
      "data-allow-custom-value" => presence_attr(Map.get(assigns, :allow_custom_value)),
      "data-selection-behavior" => Map.get(assigns, :selection_behavior),
      "data-clear-on-empty" => presence_attr(Map.get(assigns, :clear_on_empty)),
      "data-translation" => translation_json(assigns)
    }

    base
    |> Map.merge(Corex.Positioning.to_dataset(Map.get(assigns, :positioning)))
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> maybe_put_optional_boolean("data-open-on-click", Map.get(assigns, :open_on_click))
    |> maybe_put_optional_boolean("data-open-on-change", Map.get(assigns, :open_on_change))
    |> maybe_put_optional_boolean("data-open-on-key-press", Map.get(assigns, :open_on_key_press))
    |> maybe_put_optional_boolean("data-composite", Map.get(assigns, :composite))
    |> maybe_put_optional_boolean("data-disable-layer", Map.get(assigns, :disable_layer))
    |> maybe_put_name_form(assigns)
  end

  defp maybe_put_optional_boolean(attrs, _key, nil), do: attrs

  defp maybe_put_optional_boolean(attrs, key, value) when is_boolean(value),
    do: Map.put(attrs, key, presence_attr(value))

  defp maybe_put_name_form(attrs, assigns) do
    if Map.get(assigns, :form_field, false) do
      attrs
    else
      attrs
      |> maybe_put("data-name", Map.get(assigns, :name))
      |> maybe_put("data-form", Map.get(assigns, :form))
    end
  end

  defp translation_json(assigns) do
    case Map.get(assigns, :translation) do
      %ComboboxTranslation{} = t ->
        t
        |> ComboboxTranslation.to_camel_map()
        |> Enum.reject(fn {_, v} -> v in [nil, ""] end)
        |> Map.new()
        |> then(fn
          m when map_size(m) == 0 -> nil
          m -> Corex.Dataset.encode_json(m)
        end)

      _ ->
        nil
    end
  end

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("combobox", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("combobox", :label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "htmlFor" => "#{Map.get(assigns, :id)}:input",
      "for" => "#{Map.get(assigns, :id)}:input",
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("combobox", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
  end

  @spec input(map()) :: map()
  def input(assigns) do
    Connect.part("combobox", :input, assigns, %{
      "autoComplete" => "off",
      "autoCorrect" => "off",
      "autoCapitalize" => "off",
      "spellCheck" => "false",
      "type" => "text",
      "role" => "combobox",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "aria-controls" => "#{Map.get(assigns, :id)}:content",
      "placeholder" => Map.get(assigns, :placeholder),
      "autoFocus" => presence_attr(Map.get(assigns, :auto_focus)),
      "aria-expanded" => "false"
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("combobox", :trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
  end

  @spec clear_trigger(map()) :: map()
  def clear_trigger(assigns) do
    Connect.part("combobox", :clear_trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("combobox", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "style" => "display: none;"
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    Connect.part("combobox", :content, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "tabindex" => -1,
      "role" => "listbox",
      "hidden" => "true",
      "aria-labelledby" => "#{Map.get(assigns, :id)}:label"
    })
  end

  @spec list(map()) :: map()
  def list(assigns) do
    Connect.part("combobox", :list, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_group(map()) :: map()
  def item_group(assigns) do
    Connect.part("combobox", :item_group, assigns, %{
      "data-id" => Map.get(assigns, :group_id),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  def item_group_template(assigns), do: Map.drop(item_group(assigns), ["id"])

  @spec item_group_label(map()) :: map()
  def item_group_label(assigns) do
    Connect.part("combobox", :item_group_label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  def item_group_label_template(assigns), do: Map.drop(item_group_label(assigns), ["id"])

  @spec item(map()) :: map()
  def item(assigns) do
    base =
      Connect.part("combobox", :item, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  def item_template(assigns), do: Map.drop(item(assigns), ["id"])

  defp item_value(item) when is_map(item) do
    item
    |> Map.new(fn {k, v} -> {to_string(k), v} end)
    |> then(fn m -> Map.get(m, "value") || "" end)
  end

  @spec item_text(map()) :: map()
  def item_text(assigns) do
    val = item_value(Map.get(assigns, :item))

    Connect.part("combobox", :item_text, Map.put(assigns, :value, val), %{
      "data-value" => val,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  def item_text_template(assigns), do: Map.drop(item_text(assigns), ["id"])

  def ignore_item_text(assigns) do
    val = item_value(Map.get(assigns, :item))

    JS.ignore_attributes(Corex.Spec.ignored_attrs("combobox", "itemText"),
      to: Selectors.css_id(Spec.id("combobox", :item_text, Map.put(assigns, :value, val)))
    )
  end

  @spec item_indicator(map()) :: map()
  def item_indicator(assigns) do
    val = item_value(Map.get(assigns, :item))

    Connect.part("combobox", :item_indicator, Map.put(assigns, :value, val), %{
      "data-value" => val,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  def item_indicator_template(assigns), do: Map.drop(item_indicator(assigns), ["id"])

  def ignore_item_indicator(assigns) do
    val = item_value(Map.get(assigns, :item))

    JS.ignore_attributes(Corex.Spec.ignored_attrs("combobox", "itemIndicator"),
      to: Selectors.css_id(Spec.id("combobox", :item_indicator, Map.put(assigns, :value, val)))
    )
  end

  @spec empty(map()) :: map()
  def empty(assigns) do
    Connect.part("combobox", :empty, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  def empty_template(assigns), do: Map.drop(empty(assigns), ["id"])
end
