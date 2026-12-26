defmodule Corex.FileUpload.Connect do
  @moduledoc false
  use Corex.Connect.Mounted
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "file-upload",
    parts: [
      :root,
      :label,
      :dropzone,
      :hidden_input,
      :trigger,
      :item_group,
      input_sentinel: {"{{id}}:sentinel", ["id", "type", "name", "form", "value"]}
    ]

  alias Corex.Spec

  alias Corex.FormField

  alias Corex.FileUpload.Anatomy.{
    Dropzone,
    HiddenInput,
    InputSentinel,
    ItemGroup,
    Label,
    Props,
    Root,
    Trigger
  }

  defp zid(id), do: id

  defp maybe_put_int(map, _key, nil), do: map

  defp maybe_put_int(map, key, value) when is_integer(value) do
    Map.put(map, key, Integer.to_string(value))
  end

  defp maybe_put_int(map, _key, _value), do: map

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-readonly" => presence_attr(assigns.read_only),
      "data-required" => presence_attr(assigns.required),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-dir" => Map.get(assigns, :dir),
      "data-max-files" => Integer.to_string(assigns.max_files),
      "data-allow-drop" => if(assigns.allow_drop, do: "true", else: "false"),
      "data-prevent-document-drop" =>
        if(assigns.prevent_document_drop, do: "true", else: "false"),
      "data-accept" => assigns.accept,
      "data-directory" => presence_attr(assigns.directory),
      "data-on-file-change" => assigns.on_file_change,
      "data-on-file-change-client" => assigns.on_file_change_client,
      "data-on-file-accept" => assigns.on_file_accept,
      "data-on-file-accept-client" => assigns.on_file_accept_client,
      "data-on-file-reject" => assigns.on_file_reject,
      "data-on-file-reject-client" => assigns.on_file_reject_client,
      "data-translation-dropzone" => assigns.dropzone
    }
    |> maybe_put_int("data-max-file-size", assigns.max_file_size)
    |> maybe_put_int("data-min-file-size", assigns.min_file_size)
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
    |> FormField.put_form_field_attrs(assigns)
  end

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-file-upload-root" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "id" => Spec.id("file-upload", :root, assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    }
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-file-upload-label" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "id" => Spec.id("file-upload", :label, assigns),
      "for" => "#{zid(assigns.id)}:input"
    }
  end

  @spec dropzone(Dropzone.t()) :: map()
  def dropzone(assigns) do
    %{
      "data-file-upload-dropzone" => assigns.id,
      "id" => Spec.id("file-upload", :dropzone, assigns)
    }
  end

  @spec hidden_input(HiddenInput.t()) :: map()
  def hidden_input(assigns) do
    base = %{
      "data-file-upload-hidden-input" => assigns.id,
      "type" => "file",
      "id" => Spec.id("file-upload", :hidden_input, assigns),
      "tabindex" => -1,
      "aria-hidden" => true,
      "style" => visually_hidden_style(),
      "disabled" => presence_attr(assigns.disabled),
      "name" => assigns.name,
      "form" => assigns.form
    }

    Map.reject(base, fn {_k, v} -> is_nil(v) end)
  end

  @spec input_sentinel(InputSentinel.t()) :: map()
  def input_sentinel(assigns) do
    base = %{
      "type" => "hidden",
      "form" => assigns.form,
      "value" => "",
      "id" => "#{assigns.id}:sentinel",
      "data-file-upload-hidden-input-sentinel" => assigns.id,
      "data-corex-file-upload-sentinel" => ""
    }

    base =
      case assigns.name do
        name when is_binary(name) and name != "" -> Map.put(base, "name", name)
        _ -> base
      end

    Map.reject(base, fn {_k, v} -> is_nil(v) end)
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    %{
      "data-file-upload-trigger" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "type" => "button",
      "id" => Spec.id("file-upload", :trigger, assigns)
    }
  end

  @spec item_group(ItemGroup.t()) :: map()
  def item_group(assigns) do
    %{
      "data-file-upload-item-group" => assigns.id,
      "data-file-type" => assigns.type,
      "data-type" => assigns.type,
      "id" =>
        Spec.id(
          "file-upload",
          :item_group,
          Map.put(assigns, :group_id, assigns.type || "accepted")
        ),
      "dir" => Map.get(assigns, :dir),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled, false))
    }
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
  end
end
