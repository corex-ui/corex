defmodule Corex.FileUpload.Connect do
  @moduledoc false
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

  alias Corex.Spec.Connect

  alias Corex.FileUpload.Props
  alias Corex.FormField
  alias Corex.Spec

  defp zid(id), do: id

  defp maybe_put_int(map, _key, nil), do: map

  defp maybe_put_int(map, key, value) when is_integer(value) do
    Map.put(map, key, Integer.to_string(value))
  end

  defp maybe_put_int(map, _key, _value), do: map

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("file-upload", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    %{
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-dir" => Map.get(assigns, :dir),
      "data-max-files" => Integer.to_string(Map.get(assigns, :max_files)),
      "data-allow-drop" => if(Map.get(assigns, :allow_drop), do: "true", else: "false"),
      "data-prevent-document-drop" =>
        if(Map.get(assigns, :prevent_document_drop), do: "true", else: "false"),
      "data-accept" => Map.get(assigns, :accept),
      "data-directory" => presence_attr(Map.get(assigns, :directory)),
      "data-on-file-change" => Map.get(assigns, :on_file_change),
      "data-on-file-change-client" => Map.get(assigns, :on_file_change_client),
      "data-on-file-accept" => Map.get(assigns, :on_file_accept),
      "data-on-file-accept-client" => Map.get(assigns, :on_file_accept_client),
      "data-on-file-reject" => Map.get(assigns, :on_file_reject),
      "data-on-file-reject-client" => Map.get(assigns, :on_file_reject_client),
      "data-translation-dropzone" => Map.get(assigns, :dropzone)
    }
    |> maybe_put_int("data-max-file-size", Map.get(assigns, :max_file_size))
    |> maybe_put_int("data-min-file-size", Map.get(assigns, :min_file_size))
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
    |> FormField.put_form_field_attrs(assigns)
  end

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("file-upload", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("file-upload", :label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "for" => "#{zid(Map.get(assigns, :id))}:input"
    })
  end

  @spec dropzone(map()) :: map()
  def dropzone(assigns) do
    Connect.part("file-upload", :dropzone, assigns)
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    base =
      Connect.part("file-upload", :hidden_input, assigns, %{
        "type" => "file",
        "tabindex" => -1,
        "aria-hidden" => true,
        "style" => visually_hidden_style(),
        "disabled" => presence_attr(Map.get(assigns, :disabled)),
        "name" => Map.get(assigns, :name),
        "form" => Map.get(assigns, :form)
      })

    Map.reject(base, fn {_k, v} -> is_nil(v) end)
  end

  @spec input_sentinel(map()) :: map()
  def input_sentinel(assigns) do
    base = %{
      "type" => "hidden",
      "form" => Map.get(assigns, :form),
      "value" => "",
      "id" => "#{Map.get(assigns, :id)}:sentinel",
      "data-file-upload-hidden-input-sentinel" => Map.get(assigns, :id),
      "data-corex-file-upload-sentinel" => ""
    }

    base =
      case Map.get(assigns, :name) do
        name when is_binary(name) and name != "" -> Map.put(base, "name", name)
        _ -> base
      end

    base
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
    |> Map.put("phx-mounted", ignore_input_sentinel(assigns))
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("file-upload", :trigger, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "type" => "button"
    })
  end

  @spec item_group(map()) :: map()
  def item_group(assigns) do
    assigns =
      Map.put(
        assigns,
        :group_id,
        Map.get(assigns, :group_id) || Map.get(assigns, :type) || "accepted"
      )

    Connect.part("file-upload", :item_group, assigns, %{
      "data-file-type" => Map.get(assigns, :type),
      "data-type" => Map.get(assigns, :type),
      "dir" => Map.get(assigns, :dir),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled, false))
    })
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
  end
end
