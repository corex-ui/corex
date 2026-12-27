defmodule Corex.AngleSlider do
  @moduledoc ~S'''
  Circular angle control for Phoenix LiveView forms. Behavior follows [Zag.js Angle Slider](https://zagjs.com/components/react/angle-slider).
  WAI-ARIA circular angle control. Use `angle_slider/1` with an optional label slot and marks.

  ## Anatomy

  ```heex
  <.angle_slider class="angle-slider">
    <:label>Angle</:label>
  </.angle_slider>
  ```

  Events, forms, API, and styling live in the [angle_slider guide](components/angle_slider.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, [:api, :form]

  import Corex.Api.Doc

  alias Corex.AngleSlider.Connect
  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:form, :controlled, :required],
    docs: [
      id: "The id of the angle slider",
      field:
        "A form field struct retrieved from the form, for example: @form[:angle]. Automatically sets id, name, value, and errors from the form field",
      name: "Name for form submission",
      read_only: "Whether the slider is read-only"
    ]
  )

  attr(:value, :float, default: nil, doc: "The initial value in degrees")
  attr(:step, :float, default: 1.0, doc: "Step value")
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Direction")
  attr(:orientation, :string, default: "horizontal", values: ["horizontal", "vertical"])

  attr(:value_text_as, :string,
    default: "degree",
    values: ["raw", "degree"],
    doc: "Displayed value format: raw (api.value) or degree (api.valueAsDegree)"
  )

  attr(:compound, :boolean,
    default: false,
    doc:
      "Enable compound mode. Use with :let={ctx} and sub-components to fully control structure."
  )

  attr(:on_value_change, :string,
    default: nil,
    doc: "Server event when value changes during drag"
  )

  attr(:on_value_change_client, :string,
    default: nil,
    doc: "Client event when value changes during drag"
  )

  attr(:on_value_change_end, :string,
    default: nil,
    doc: "Server event when the user releases the thumb"
  )

  attr(:on_value_change_end_client, :string,
    default: nil,
    doc: "Client event when the user releases the thumb"
  )

  attr(:markers, :boolean,
    default: false,
    doc: "Show tick marks on the dial. Use marker_values to customize positions."
  )

  attr(:marker_values, :list,
    default: nil,
    doc: "Tick positions when markers is true (defaults to quarter steps between min and max)"
  )

  attr(:errors, :list, default: [], doc: "List of error messages to display")

  attr(:rest, :global)

  slot(:inner_block, required: false)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :value_text, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def angle_slider(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    value = angle_field_value(field.value)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value)
    |> angle_slider()
  end

  def angle_slider(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (angle-slider)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:field_used, fn -> false end)
      |> update(:value, &normalize_angle_value/1)

    hidden_name = angle_hidden_input_name(assigns)
    marker_values = effective_marker_values(assigns)

    ctx = %{
      id: assigns.id,
      dir: assigns.dir,
      orientation: assigns.orientation,
      value: assigns.value,
      step: assigns.step,
      disabled: assigns.disabled,
      read_only: assigns.read_only,
      invalid: assigns.invalid,
      name: hidden_name,
      markers: assigns.markers,
      marker_values: marker_values,
      value_text_as: assigns.value_text_as
    }

    assigns =
      assigns
      |> assign(:ctx, ctx)
      |> assign(:hidden_name, hidden_name)
      |> assign(:marker_values, marker_values)

    ~H"""
    <div
      id={@id}
      phx-hook="AngleSlider"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        field_used: @field_used,
        value: @value,
        step: @step,
        disabled: @disabled,
        read_only: @read_only,
        invalid: @invalid,
        name: @hidden_name,
        submit_name: @name,
        dir: @dir,
        orientation: @orientation,
        on_value_change: @on_value_change,
        on_value_change_client: @on_value_change_client,
        on_value_change_end: @on_value_change_end,
        on_value_change_end_client: @on_value_change_end_client,
        value_text_as: @value_text_as
      })}
    >
      {if @compound do render_slot(@inner_block, @ctx) end}

      <div
        :if={not @compound}
        {Connect.root(%{id: @id, dir: @dir, value: @value, disabled: @disabled, read_only: @read_only, invalid: @invalid, orientation: @orientation})}
      >
        <div
          :if={@label != []}
          {Connect.label(%{id: @id, dir: @dir, disabled: @disabled, read_only: @read_only, invalid: @invalid, orientation: @orientation})}
        >
          {render_slot(@label)}
        </div>
        <div
          {Connect.control(%{id: @id, dir: @dir, disabled: @disabled, read_only: @read_only, invalid: @invalid, orientation: @orientation})}
        >
          <div
            {Connect.thumb(%{id: @id, dir: @dir, value: @value, disabled: @disabled, read_only: @read_only, invalid: @invalid, orientation: @orientation})}
            title="Thumb"
            />
          <div
            :if={@marker_values != []}
            {Connect.marker_group(%{id: @id, dir: @dir, orientation: @orientation})}
          >
            <div
              :for={val <- @marker_values}
              {Connect.marker(%{id: @id, value: val, slider_value: @value, disabled: @disabled, dir: @dir, orientation: @orientation})}
            />
          </div>
        </div>
        <div
          {Connect.value_text(%{id: @id, dir: @dir, value: @value, orientation: @orientation})}
        >
          {render_slot(@value_text, value_text_string(@value, @value_text_as))}
          <span
            :if={@value_text != []}
            class={Map.get(Enum.at(@value_text, 0), :class, nil)}
            {Connect.value(%{})}
          >
            {value_text_string(@value, @value_text_as)}
          </span>
          <span :if={@value_text == []} {Connect.value(%{})}>{value_text_string(@value, @value_text_as)}</span>
        </div>
        <input
          {Connect.hidden_input(%{id: @id, name: @hidden_name, value: @value, disabled: @disabled, dir: @dir, orientation: @orientation})}
        />
      </div>

      <Corex.Component.Errors.field_errors :if={not @compound} scope="angle-slider" errors={@errors} error={@error} />
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map,
    required: true,
    doc: "The context map yielded by the parent angle_slider via :let={ctx}"
  )

  attr(:rest, :global)
  slot(:inner_block, required: true)

  def angle_slider_root(assigns) do
    root =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        value: assigns.ctx.value,
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :root, root)

    ~H"""
    <div {Connect.root(@root)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def angle_slider_label(assigns) do
    label =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :label, label)

    ~H"""
    <div {Connect.label(@label)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def angle_slider_control(assigns) do
    control =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :control, control)

    ~H"""
    <div {Connect.control(@control)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)

  def angle_slider_thumb(assigns) do
    thumb =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        value: assigns.ctx.value,
        orientation: assigns.ctx.orientation,
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :thumb, thumb)

    ~H"""
    <div {Connect.thumb(@thumb)} {@rest} />
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)

  slot :value_text, required: false do
    attr(:class, :string, required: false)
  end

  def angle_slider_value_text(assigns) do
    value_text_props = %{
      id: assigns.ctx.id,
      dir: assigns.ctx.dir,
      value: assigns.ctx.value,
      orientation: assigns.ctx.orientation
    }

    assigns = assign(assigns, :value_text_props, value_text_props)

    ~H"""
    <div
      {Connect.value_text(@value_text_props)}
      {@rest}
    >
      {render_slot(@value_text, value_text_string(@ctx.value, @ctx.value_text_as))}
      <.angle_slider_value :if={@value_text == []} ctx={@ctx}>
        {value_text_string(@ctx.value, @ctx.value_text_as)}
      </.angle_slider_value>
      <.angle_slider_value
        :if={@value_text != []}
        ctx={@ctx}
        class={Map.get(Enum.at(@value_text, 0), :class, nil)}
      >
        {value_text_string(@ctx.value, @ctx.value_text_as)}
      </.angle_slider_value>
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def angle_slider_value(assigns) do
    ~H"""
    <span {Connect.value(%{})} {@rest}>
      {render_slot(@inner_block)}
    </span>
    """
  end

  @doc type: :compound
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def angle_slider_text(assigns) do
    ~H"""
    <span {Connect.text(%{})} {@rest}>
      {render_slot(@inner_block)}
    </span>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def angle_slider_marker_group(assigns) do
    marker_group = %{
      id: assigns.ctx.id,
      dir: assigns.ctx.dir,
      orientation: assigns.ctx.orientation
    }

    assigns = assign(assigns, :marker_group, marker_group)

    ~H"""
    <div {Connect.marker_group(@marker_group)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:value, :float, required: true)
  attr(:disabled, :boolean, default: false)
  attr(:rest, :global)

  def angle_slider_marker(assigns) do
    marker =
      %{
        id: assigns.ctx.id,
        value: assigns.value,
        slider_value: assigns.ctx.value,
        disabled: assigns.disabled,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation
      }

    assigns = assign(assigns, :marker, marker)

    ~H"""
    <div {Connect.marker(@marker)} {@rest} />
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)

  def angle_slider_hidden_input(assigns) do
    hidden_input =
      %{
        id: assigns.ctx.id,
        name: assigns.ctx.name,
        value: assigns.ctx.value,
        disabled: assigns.ctx.disabled,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation
      }

    assigns = assign(assigns, :hidden_input, hidden_input)

    ~H"""
    <input {Connect.hidden_input(@hidden_input)} {@rest} />
    """
  end

  @doc type: :component
  @doc """
  Renders a loading skeleton for the angle slider. No hook; static `data-angle-slider-*` markup for styling.
  """

  attr(:rest, :global)

  def angle_slider_skeleton(assigns) do
    ~H"""
    <div {@rest}>
      <div data-angle-slider-root data-loading>
        <div data-angle-slider-label aria-hidden="true"></div>
        <div data-angle-slider-control>
          <div data-angle-slider-thumb></div>
          <div data-angle-slider-marker-group>
            <span data-angle-slider-marker data-value="0"></span>
            <span data-angle-slider-marker data-value="90"></span>
            <span data-angle-slider-marker data-value="180"></span>
            <span data-angle-slider-marker data-value="270"></span>
          </div>
        </div>
        <div data-angle-slider-value-text>
          <span data-angle-slider-value></span>
          <span data-angle-slider-text></span>
        </div>
      </div>
    </div>
    """
  end

  api_doc("Set the angle from a control (`phx-click`). `value` is degrees (number).")

  @spec set_value(String.t(), number()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(angle_slider_id, value) when is_binary(angle_slider_id) and is_number(value) do
    Commands.dispatch(angle_slider_id, "angle-slider", :set_value, %{value: value})
  end

  api_doc("Set the angle from `handle_event`. Accepts a number or a numeric string.")

  def set_value(socket, angle_slider_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(angle_slider_id) do
    Commands.push(socket, "angle-slider", :set_value, %{
      id: angle_slider_id,
      value: coerce_angle(value)
    })
  end

  defp coerce_angle(value) when is_number(value), do: value

  defp coerce_angle(value) when is_binary(value) do
    case Float.parse(value) do
      {angle, _rest} -> angle
      :error -> fallback_angle(value)
    end
  end

  defp coerce_angle(value), do: fallback_angle(value)

  defp fallback_angle(value) do
    Corex.Dev.warn(
      "Corex.AngleSlider.set_value/3 expected a number, got #{inspect(value)}, using 0"
    )

    0
  end

  defp effective_marker_values(%{markers: false}), do: []

  defp effective_marker_values(%{markers: true} = assigns) do
    case Map.get(assigns, :marker_values) do
      values when is_list(values) and values != [] -> values
      _ -> default_angle_marker_values(0, 360)
    end
  end

  defp default_angle_marker_values(min, max) do
    span = max - min

    if span <= 0 do
      [min]
    else
      [
        min,
        min + span * 0.25,
        min + span * 0.5,
        min + span * 0.75,
        max
      ]
    end
  end

  @doc false
  @spec value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def value(angle_slider_id) when is_binary(angle_slider_id), do: value(angle_slider_id, [])

  api_doc(
    "Read the current value from `phx-click`. Optional `respond_to:` `:server` (default), `:client`, or `:both`."
  )

  def value(angle_slider_id, opts) when is_binary(angle_slider_id) and is_list(opts) do
    Commands.dispatch(angle_slider_id, "angle-slider", :value, respond_to_fields(opts))
  end

  api_doc(
    "Read the value from `handle_event`. Same `respond_to` behavior as [`value/2`](#value/2)."
  )

  def value(socket, angle_slider_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(angle_slider_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "angle-slider",
      :value,
      Map.merge(%{id: angle_slider_id}, respond_to_fields(opts))
    )
  end

  defp angle_field_value(nil), do: nil
  defp angle_field_value(""), do: nil
  defp angle_field_value(value), do: value |> angle_value_to_float() |> clamp_angle()

  defp normalize_angle_value(nil), do: nil
  defp normalize_angle_value(value), do: clamp_angle(value)

  defp angle_hidden_input_name(assigns), do: assigns.name

  defp angle_value_to_float(value) when is_float(value), do: value

  defp angle_value_to_float(value) when is_integer(value), do: value * 1.0

  defp angle_value_to_float(value) when is_binary(value) do
    case Float.parse(value) do
      {num, _} -> num
      :error -> 0.0
    end
  end

  defp angle_value_to_float(_), do: 0.0

  defp clamp_angle(value) when is_float(value), do: min(max(value, 0.0), 359.0)

  defp clamp_angle(value) when is_integer(value), do: min(max(value * 1.0, 0.0), 359.0)

  defp clamp_angle(_), do: 0.0

  defp value_text_string(nil, value_text_as), do: value_text_string(0.0, value_text_as)

  defp value_text_string(value, value_text_as) do
    formatted = Connect.format_number(value)

    case value_text_as do
      "raw" -> formatted
      "degree" -> formatted <> "deg"
    end
  end
end
