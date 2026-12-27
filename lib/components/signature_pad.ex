defmodule Corex.SignaturePad do
  @moduledoc ~S'''
  Signature pad for Phoenix LiveView forms. Behavior follows [Zag.js Signature Pad](https://zagjs.com/components/react/signature-pad).

  ## Anatomy

  ```heex
  <.signature_pad class="signature-pad">
    <:label>Sign here</:label>
    <:clear_trigger>
      <.heroicon name="hero-x-mark" />
    </:clear_trigger>
  </.signature_pad>
  ```

  Events, forms, API, and styling live in the [signature_pad guide](components/signature_pad.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc

  alias Corex.Selectors

  alias Corex.SignaturePad.Connect
  alias Corex.Spec.Commands
  alias Phoenix.LiveView.JS

  @doc """
  Renders a signature pad component.
  """

  form_control_attrs(
    except: [:controlled, :disabled, :read_only, :required],
    docs: [
      id: "The id of the signature pad, useful for API to identify the signature pad",
      field:
        "A form field from the form, e.g. @form[:signature]. Sets id, name, paths, and errors. Errors are filtered with `used_input?/1` (see the Phoenix Form Integration section).",
      name: "The name of the signature pad input for form submission",
      form: "The id of the form this signature pad belongs to"
    ]
  )

  attr(:drawing_fill, :string,
    default: "black",
    doc: "CSS color for drawing strokes (e.g. `var(--color-ink)` or `var(--color-accent)`)"
  )

  attr(:drawing_size, :integer,
    default: 2,
    doc: "The size/thickness of drawing strokes"
  )

  attr(:drawing_simulate_pressure, :boolean,
    default: false,
    doc: "Whether to simulate pressure for drawing strokes"
  )

  attr(:drawing_smoothing, :float,
    default: 0.9,
    doc: "Smoothing factor for drawing strokes (0–1, perfect-freehand option)"
  )

  attr(:drawing_easing, :string,
    default: nil,
    doc: "Easing function for drawing strokes (perfect-freehand option)"
  )

  attr(:drawing_thinning, :float,
    default: nil,
    doc: "Thinning factor for drawing strokes (perfect-freehand option)"
  )

  attr(:drawing_streamline, :float,
    default: 0.1,
    doc: "Streamline factor for drawing strokes (perfect-freehand option)"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the signature pad. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:on_draw_end, :string,
    default: nil,
    doc: "The server event name when drawing ends"
  )

  attr(:on_draw_end_client, :string,
    default: nil,
    doc: "The client event name when drawing ends"
  )

  attr(:paths, :any,
    default: nil,
    doc:
      "Initial stroke paths: a list of SVG d strings, or one string with lines separated by newline, sent as `data-default-paths` to the hook."
  )

  attr(:errors, :list,
    default: [],
    doc: "List of error messages to display"
  )

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :clear_trigger, required: false do
    attr(:class, :string, required: false)

    attr(:aria_label, :string,
      doc:
        "Accessibility label for the clear button. Defaults to 'Clear signature' if not provided."
    )
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def signature_pad(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    paths_value =
      case field.value do
        nil -> []
        "" -> []
        value when is_list(value) -> Enum.filter(value, &is_binary/1)
        value when is_binary(value) -> path_d_strings(value)
        _ -> []
      end

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:paths, paths_value)
    |> assign(:list_submit, list_submit?(field))
    |> signature_pad_render(true, Phoenix.Component.used_input?(field))
  end

  def signature_pad(assigns) do
    signature_pad_render(assigns, false, false)
  end

  defp signature_pad_render(assigns, form_field, field_used) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (signature-pad)")
      |> then(fn a -> assign(a, :paths, paths_from_paths_attr(a[:paths])) end)
      |> assign_new(:list_submit, fn -> false end)
      |> assign_signature_submit()

    connect_props =
      Connect.props(%{
        id: assigns.id,
        form_field: form_field,
        field_used: field_used,
        invalid: assigns.invalid,
        paths: assigns.paths,
        drawing_fill: assigns.drawing_fill,
        drawing_size: assigns.drawing_size,
        drawing_simulate_pressure: assigns.drawing_simulate_pressure,
        drawing_smoothing: assigns.drawing_smoothing,
        drawing_easing: assigns.drawing_easing,
        drawing_thinning: assigns.drawing_thinning,
        drawing_streamline: assigns.drawing_streamline,
        dir: assigns.dir,
        on_draw_end: assigns.on_draw_end,
        on_draw_end_client: assigns.on_draw_end_client,
        name: assigns.name,
        submit_name: assigns.submit_name
      })

    assigns =
      assign(assigns,
        connect_props: connect_props,
        empty_array_name: assigns.submit_name
      )

    ~H"""
    <div
      id={@id}
      phx-hook="SignaturePad"
      {Corex.Hook.loading()}
      {@rest}
      {@connect_props}
    >
      <div {Connect.root(%{id: @id, dir: @dir})}>
        <div
          :if={@submit_name}
          data-signature-pad-array-inputs
          id={"signature-pad:#{@id}:array-inputs"}
        >
          <input
            :for={{path, index} <- Enum.with_index(@paths)}
            type="hidden"
            id={"signature-pad:#{@id}:array-input-#{index}"}
            data-signature-pad-array-input
            name={@submit_name}
            value={path}
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("signature-pad:#{@id}:array-input-#{index}")
              )
            }
          />
          <input
            :if={@paths == []}
            type="hidden"
            id={"signature-pad:#{@id}:array-input-empty"}
            data-signature-pad-array-input
            data-empty
            name={@empty_array_name}
            value=""
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("signature-pad:#{@id}:array-input-empty")
              )
            }
          />
        </div>
        <label
          :if={@label != []}
          {Connect.label(%{id: @id, dir: @dir})}
        >
          {render_slot(@label)}
        </label>
        <div {Connect.control(%{id: @id, dir: @dir})}>
          <svg {Connect.segment(%{id: @id, dir: @dir})} fill={@drawing_fill}>
            <path
              :for={{path, idx} <- Enum.with_index(@paths)}
              {Connect.path(%{id: @id, index: idx})}
              d={path}
            />
          </svg>
          <button
            :if={@clear_trigger != []}
            {Connect.clear_trigger(%{
              id: @id,
              dir: @dir,
              has_paths: has_paths?(@paths),
              aria_label: case @clear_trigger do
                [entry | _] -> Map.get(entry, :aria_label)
                _ -> nil
              end
            })}
          >
            {render_slot(@clear_trigger)}
          </button>
          <div {Connect.guide(%{id: @id, dir: @dir})} />
        </div>
        <input
          value={if(@submit_name, do: "", else: hidden_input_value(@paths))}
          {Connect.hidden_input(%{id: @id, dir: @dir, name: if(@submit_name, do: nil, else: @name), form: @form})}
        />
      </div>
      <div
      :if={!Enum.empty?(@errors)}
      :for={{msg, idx} <- Enum.with_index(@errors)}
      class={Map.get(Enum.at(@error, 0), :class)}
      {Connect.error(%{id: @id, index: idx})}
    >
      {render_slot(@error, msg)}
    </div>
    </div>
    """
  end

  api_doc("Clear all strokes from a control (`phx-click`).")

  @spec clear(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear(signature_pad_id) when is_binary(signature_pad_id) do
    Commands.dispatch(signature_pad_id, "signature-pad", :clear, %{
      id: signature_pad_id
    })
  end

  api_doc("Clear strokes from `handle_event`.")

  def clear(socket, signature_pad_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(signature_pad_id) do
    Commands.push(socket, "signature-pad", :clear, %{
      signature_pad_id: signature_pad_id
    })
  end

  defp paths_from_paths_attr(nil), do: []
  defp paths_from_paths_attr(paths) when is_list(paths), do: Enum.filter(paths, &is_binary/1)
  defp paths_from_paths_attr(paths) when is_binary(paths), do: path_d_strings(paths)
  defp paths_from_paths_attr(_), do: []

  defp has_paths?([]), do: false
  defp has_paths?(paths) when is_list(paths), do: true
  defp has_paths?(_), do: false

  defp hidden_input_value([]), do: ""
  defp hidden_input_value(paths) when is_list(paths), do: Enum.join(paths, "\n")

  defp assign_signature_submit(assigns) do
    if list_submit?(assigns) do
      Corex.FormField.assign_list_submit(assigns)
    else
      assign(assigns, :submit_name, nil)
    end
  end

  defp list_submit?(%Phoenix.HTML.FormField{} = field) do
    is_list(field.value) or list_name?(field.name) or array_schema_field?(field)
  end

  defp list_submit?(assigns) when is_map(assigns) do
    Map.get(assigns, :list_submit, false) or list_name?(Map.get(assigns, :name))
  end

  defp array_schema_field?(%Phoenix.HTML.FormField{form: form, field: field_name}) do
    schema_module = schema_module(form.source)

    is_atom(schema_module) and function_exported?(schema_module, :__schema__, 2) and
      match?({:array, _}, schema_module.__schema__(:type, field_name))
  end

  defp schema_module(%{data: %{__struct__: module}}), do: module
  defp schema_module(%{__struct__: module}), do: module
  defp schema_module(_), do: nil

  defp list_name?(name) when is_binary(name), do: String.ends_with?(name, "[]")
  defp list_name?(_), do: false

  defp path_d_strings(s) when is_binary(s) do
    s
    |> String.split("\n")
    |> Enum.map(&String.trim/1)
    |> Enum.reject(&(&1 == ""))
  end
end
