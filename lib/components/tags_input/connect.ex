defmodule Corex.TagsInput.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "tags-input",
    parts: [
      :root,
      :label,
      :control,
      :input,
      :hidden_input,
      value_input:
        {"tags-input:{{id}}:value-input",
         [
           "type",
           "id",
           "dir",
           "name",
           "form",
           "value",
           "defaultValue",
           "hidden",
           "aria-hidden",
           "autocomplete",
           "tabindex"
         ]}
    ]

  alias Corex.Spec

  alias Corex.Selectors

  alias Corex.TagsInput.Translation, as: TagsInputTranslation

  alias Corex.FormField

  alias Corex.TagsInput.Anatomy.{
    Control,
    HiddenInput,
    Label,
    MainInput,
    Props,
    Root,
    SsrItem,
    SsrItemInput,
    SsrItemPreview,
    SsrItemRemoveTrigger,
    SsrItemText,
    ValueInput
  }

  alias Phoenix.LiveView.JS

  @spec tag_item_dom_id(String.t(), String.t(), non_neg_integer()) :: String.t()
  def tag_item_dom_id(root_id, value, index) do
    "tags-input:#{root_id}:tag:#{value}:#{index}"
  end

  defp tag_delete_dom_id(root_id, value, index),
    do: tag_item_dom_id(root_id, value, index) <> ":delete-btn"

  defp tag_input_dom_id(root_id, value, index),
    do: tag_item_dom_id(root_id, value, index) <> ":input"

  defp tag_text_dom_id(root_id, index), do: "tags-input:#{root_id}:tag-text:#{index}"

  defp ssr_item_row_id(root_id, index), do: "tags-input:#{root_id}:ssr-item:#{index}"

  defp put_item_data_disabled(attrs, false), do: attrs
  defp put_item_data_disabled(attrs, true), do: Map.put(attrs, "data-disabled", "")

  @spec ssr_item(SsrItem.t()) :: map()
  def ssr_item(%SsrItem{} = a) do
    %{
      "data-tags-input-item" => a.root_id,
      "data-value" => a.value,
      "id" => Spec.id("tags-input", :item, %{id: a.root_id, value: a.value, index: a.index})
    }
    |> put_dir_attr_from_assigns(a)
    |> put_item_data_disabled(a.disabled)
  end

  def ignore_ssr_item(%SsrItem{} = a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("tags-input", "item"),
      to: Selectors.css_id(ssr_item_row_id(a.root_id, a.index))
    )
  end

  @spec ssr_item_preview(SsrItemPreview.t()) :: map()
  def ssr_item_preview(%SsrItemPreview{} = a) do
    %{
      "data-tags-input-item-preview" => a.root_id,
      "id" =>
        Spec.id("tags-input", :item_preview, %{id: a.root_id, value: a.value, index: a.index}),
      "data-value" => a.value
    }
    |> put_dir_attr_from_assigns(a)
    |> put_item_data_disabled(a.disabled)
  end

  def ignore_ssr_item_preview(%SsrItemPreview{} = a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("tags-input", "itemPreview"),
      to: Selectors.css_id(tag_item_dom_id(a.root_id, a.value, a.index))
    )
  end

  @spec ssr_item_text(SsrItemText.t()) :: map()
  def ssr_item_text(%SsrItemText{} = a) do
    %{
      "data-tags-input-item-text" => a.root_id,
      "id" =>
        Spec.id("tags-input", :item_text, %{
          id: a.root_id,
          value: Map.get(a, :value),
          index: a.index
        })
    }
  end

  def ignore_ssr_item_text(%SsrItemText{} = a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("tags-input", "itemText"),
      to: Selectors.css_id(tag_text_dom_id(a.root_id, a.index))
    )
  end

  @spec ssr_item_remove_trigger(SsrItemRemoveTrigger.t()) :: map()
  def ssr_item_remove_trigger(%SsrItemRemoveTrigger{} = a) do
    base =
      %{
        "data-tags-input-item-remove-trigger" => a.root_id,
        "type" => "button",
        "id" =>
          Spec.id("tags-input", :item_remove_trigger, %{
            id: a.root_id,
            value: a.value,
            index: a.index
          }),
        "tabindex" => "-1",
        "aria-disabled" => if(a.disabled, do: "true", else: "false"),
        "aria-label" => a.aria_label
      }
      |> put_dir_attr_from_assigns(a)
      |> put_item_data_disabled(a.disabled)

    if a.disabled, do: Map.put(base, "disabled", true), else: base
  end

  def ignore_ssr_item_remove_trigger(%SsrItemRemoveTrigger{} = a) do
    JS.ignore_attributes(SsrItemRemoveTrigger.ignored_attrs(),
      to: Selectors.css_id(tag_delete_dom_id(a.root_id, a.value, a.index))
    )
  end

  @spec ssr_item_input(SsrItemInput.t()) :: map()
  def ssr_item_input(%SsrItemInput{} = a) do
    base =
      %{
        "data-tags-input-item-input" => a.root_id,
        "type" => "text",
        "id" =>
          Spec.id("tags-input", :item_input, %{id: a.root_id, value: a.value, index: a.index}),
        "tabindex" => "-1",
        "hidden" => true
      }
      |> put_dir_attr_from_assigns(a)
      |> maybe_put_aria_label(a.aria_label)

    if a.disabled, do: Map.put(base, "disabled", true), else: base
  end

  defp maybe_put_aria_label(attrs, nil), do: attrs

  defp maybe_put_aria_label(attrs, label) when is_binary(label),
    do: Map.put(attrs, "aria-label", label)

  def ignore_ssr_item_input(%SsrItemInput{} = a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("tags-input", "itemInput"),
      to: Selectors.css_id(tag_input_dom_id(a.root_id, a.value, a.index))
    )
  end

  defp tags_json(tags) when is_list(tags), do: Corex.Dataset.encode_json(coerce_string_list(tags))

  @spec props(Props.t()) :: map()
  def props(assigns) do
    value = coerce_string_list(assigns.value)

    assigns
    |> base_hook_props(value)
    |> maybe_put("data-submit-name", Map.get(assigns, :submit_name))
    |> put_data_max(assigns.max)
    |> put_data_delimiter(assigns.delimiter)
    |> put_data_blur_behavior(assigns.blur_behavior)
    |> put_data_editable(assigns.editable)
    |> put_data_dir_attr_from_assigns(assigns)
    |> Map.put("data-translation", translation_json(assigns))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp base_hook_props(assigns, value) do
    encoded = tags_json(value)

    %{
      "data-tags" => nil,
      "data-default-tags" => encoded,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-readonly" => presence_attr(assigns.read_only),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-required" => presence_attr(assigns.required),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-add-on-paste" => presence_attr(assigns.add_on_paste),
      "data-allow-duplicates" => presence_attr(assigns.allow_duplicates),
      "data-allow-overflow" => presence_attr(assigns.allow_overflow),
      "data-auto-focus" => presence_attr(assigns.auto_focus),
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client,
      "data-on-input-value-change" => assigns.on_input_value_change,
      "data-on-input-value-change-client" => assigns.on_input_value_change_client,
      "data-on-highlight-change" => assigns.on_highlight_change,
      "data-on-highlight-change-client" => assigns.on_highlight_change_client,
      "data-on-value-invalid" => assigns.on_value_invalid,
      "data-on-value-invalid-client" => assigns.on_value_invalid_client
    }
  end

  defp put_data_max(attrs, n) when is_integer(n) and n > 0,
    do: Map.put(attrs, "data-max", to_string(n))

  defp put_data_max(attrs, _), do: attrs

  defp put_data_delimiter(attrs, s) when is_binary(s) and s != "",
    do: Map.put(attrs, "data-delimiter", s)

  defp put_data_delimiter(attrs, _), do: attrs

  defp put_data_blur_behavior(attrs, b) when b in ["add", "clear"],
    do: Map.put(attrs, "data-blur-behavior", b)

  defp put_data_blur_behavior(attrs, _), do: attrs

  defp put_data_editable(attrs, true), do: Map.put(attrs, "data-editable", "true")
  defp put_data_editable(attrs, false), do: Map.put(attrs, "data-editable", "false")
  defp put_data_editable(attrs, _), do: attrs

  defp translation_json(assigns) do
    case Map.get(assigns, :translation) do
      %TagsInputTranslation{} = t ->
        t
        |> TagsInputTranslation.to_camel_map()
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

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-tags-input-root" => assigns.id,
      "id" => Spec.id("tags-input", :root, assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    }
    |> put_dir_attr_from_assigns(assigns)
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-tags-input-label" => assigns.id,
      "id" => Spec.id("tags-input", :label, assigns)
    }
    |> put_dir_attr_from_assigns(assigns)
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    %{
      "data-tags-input-control" => assigns.id,
      "id" => Spec.id("tags-input", :control, assigns)
    }
    |> put_dir_attr_from_assigns(assigns)
  end

  @spec input(MainInput.t()) :: map()
  def input(assigns) do
    base =
      %{
        "data-tags-input-input" => assigns.id,
        "id" => Spec.id("tags-input", :input, assigns)
      }
      |> put_dir_attr_from_assigns(assigns)

    case Map.get(assigns, :placeholder) do
      nil -> base
      "" -> base
      p when is_binary(p) -> Map.put(base, "placeholder", p)
      _ -> base
    end
  end

  @spec hidden_input(HiddenInput.t()) :: map()
  def hidden_input(assigns) do
    %{
      "data-tags-input-hidden-input" => assigns.id,
      "type" => "text",
      "hidden" => true,
      "id" => Spec.id("tags-input", :hidden_input, assigns)
    }
  end

  @spec value_input(ValueInput.t()) :: map()
  def value_input(assigns) do
    %{
      "data-tags-input-value-input" => assigns.id,
      "type" => "text",
      "hidden" => "true",
      "aria-hidden" => "true",
      "autocomplete" => "off",
      "tabindex" => "-1",
      "id" => Spec.id("tags-input", :value_input, assigns)
    }
    |> put_dir_attr_from_assigns(assigns)
  end
end
