defmodule Corex.FormField do
  @moduledoc """
  Use `invalid?/1` when you need an explicit `invalid={...}` from visible
  changeset errors. Prefer `auto_invalid` on the component for the common case.
  Explicit `invalid` wins over `auto_invalid`.

  See the [Forms](forms.html) guide.
  """

  import Phoenix.Component

  alias Corex.FormField.Checkable

  # Failed create/update/etc. — show every field error (submit attempted).
  # `:validate` still gates on `used_input?/1` so typing does not spam siblings.
  @persistence_actions [:insert, :update, :replace, :delete]

  @spec assign_errors(map(), Phoenix.HTML.FormField.t()) :: map()
  def assign_errors(assigns, %Phoenix.HTML.FormField{} = field) do
    assign(assigns, :errors, visible_errors(field))
  end

  defp visible_errors(field), do: translate_errors(field_errors_visible?(field), field)

  defp translate_errors(true, field), do: Enum.map(field.errors, &Corex.Gettext.translate_error/1)
  defp translate_errors(false, _field), do: []

  @doc """
  Returns true when the field has visible errors.

  On `phx-change` validation (`form.action == :validate`), errors follow
  `used_input?/1`. After a failed save (`:insert` / `:update` / …), all
  field errors are shown.

      <.select field={@form[:country]} invalid={Corex.FormField.invalid?(@form[:country])} />
  """
  @spec invalid?(Phoenix.HTML.FormField.t()) :: boolean()
  def invalid?(%Phoenix.HTML.FormField{} = field), do: field_errors_visible?(field)

  defp field_errors_visible?(%Phoenix.HTML.FormField{errors: []}), do: false

  defp field_errors_visible?(%Phoenix.HTML.FormField{form: %{action: action}})
       when action in @persistence_actions,
       do: true

  defp field_errors_visible?(field), do: Phoenix.Component.used_input?(field)

  @spec assign_ids(map(), Phoenix.HTML.FormField.t()) :: map()
  def assign_ids(assigns, %Phoenix.HTML.FormField{} = field) do
    assigns
    |> assign(:id, field.id)
    |> assign(:name, field.name)
    |> assign(:form, field.form.id)
  end

  @doc """
  Fills an assign from the form field only when the caller left it blank.

  `assign_new/3` cannot serve here: `form_control_attrs/1` declares these attrs
  with `default: nil`, so the key is always present and `assign_new/3` would
  never run. Blank means `nil` or `""`, both of which mean "not given".
  """
  @spec assign_unless_given(map(), atom(), term()) :: map()
  def assign_unless_given(assigns, key, value) when is_atom(key) do
    case Map.get(assigns, key) do
      given when given in [nil, ""] -> assign(assigns, key, value)
      _given -> assigns
    end
  end

  @spec assign_form_field(map(), Phoenix.HTML.FormField.t()) :: map()
  def assign_form_field(assigns, %Phoenix.HTML.FormField{} = field) do
    assigns =
      assigns
      |> assign(field: nil)
      |> assign(:form_field, true)
      |> assign(:field_used, field_used?(field))
      |> assign(:controlled, true)
      |> assign_ids(field)
      |> assign_errors(field)

    assign(assigns, :invalid, resolve_invalid(assigns, field))
  end

  defp field_used?(%Phoenix.HTML.FormField{form: %{action: action}})
       when action in @persistence_actions,
       do: true

  defp field_used?(field), do: used_input?(field)

  defp resolve_invalid(assigns, field) do
    case Map.get(assigns, :invalid) do
      nil ->
        if Map.get(assigns, :auto_invalid, false), do: invalid?(field), else: false

      invalid ->
        invalid
    end
  end

  @spec dataset_default_boolean(boolean() | :indeterminate) :: String.t()
  def dataset_default_boolean(checked) do
    Checkable.dataset_default_boolean(checked)
  end

  @spec dataset_default_string(String.t() | nil) :: String.t()
  def dataset_default_string(value) when is_binary(value), do: value
  def dataset_default_string(nil), do: ""

  @spec dataset_default_json(list()) :: String.t()
  def dataset_default_json(list) when is_list(list) do
    case Corex.ValueBinding.encode_list(list) do
      nil -> "[]"
      json -> json
    end
  end

  @spec dataset_default_paths(list()) :: String.t()
  def dataset_default_paths([]), do: ""

  def dataset_default_paths(paths) when is_list(paths) do
    Enum.join(paths, "\n")
  end

  @spec put_form_field_attrs(map(), map() | struct()) :: map()
  def put_form_field_attrs(attrs, assigns) do
    attrs
    |> put_flag("data-form-field", Map.get(assigns, :form_field, false))
    |> put_flag("data-field-used", Map.get(assigns, :field_used, false))
  end

  defp put_flag(attrs, key, flag) when flag not in [nil, false], do: Map.put(attrs, key, "true")
  defp put_flag(attrs, _key, _flag), do: attrs

  @spec default_value_dataset(map(), String.t() | nil) :: String.t() | nil
  def default_value_dataset(%{form_field: form_field}, value) when form_field not in [nil, false],
    do: dataset_default_string(value)

  def default_value_dataset(_assigns, value), do: value

  @spec list_submit_name(String.t() | nil) :: String.t() | nil
  def list_submit_name(nil), do: nil
  def list_submit_name(name) when is_binary(name), do: name <> "[]"

  @spec assign_list_submit(map()) :: map()
  def assign_list_submit(assigns) do
    assign(assigns, :submit_name, list_submit_name(Map.get(assigns, :name)))
  end

  @spec require_id!(map(), String.t()) :: map()
  def require_id!(assigns, component_name) when is_binary(component_name) do
    case Map.get(assigns, :id) do
      id when is_binary(id) and id != "" ->
        assigns

      _ ->
        raise ArgumentError, """
        #{component_name} requires a stable :id (or :field) for its LiveView hook host.

        Pass id explicitly, or use field={@form[:name]} so Phoenix FormField.id is used
        (Ecto changesets with to_form/1 provide stable ids automatically).
        """
    end
  end
end
