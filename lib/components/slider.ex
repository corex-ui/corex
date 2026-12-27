defmodule Corex.Slider do
  @moduledoc ~S'''
  Linear slider for Phoenix LiveView forms. Behavior follows [Zag.js Slider](https://zagjs.com/components/react/slider)
  (the same machine powers [range slider](https://zagjs.com/components/react/range-slider)).
  Use `slider/1` with one value for a single thumb, or a list for multiple thumbs.

  ## Anatomy

  ```heex
  <.slider class="slider">
    <:label>Volume</:label>
  </.slider>
  ```

  Events, forms, API, and styling live in the [slider guide](components/slider.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, [:api, :form]

  import Corex.Api.Doc

  alias Corex.Slider.Connect

  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:controlled],
    docs: [
      id: "The id of the slider",
      field:
        "A form field struct retrieved from the form, for example: @form[:volume]. Automatically sets id, name, value, and errors from the form field",
      name: "Name for form submission. Multi-thumb sliders append []",
      read_only: "Whether the slider is read-only"
    ]
  )

  attr(:value, :any,
    default: nil,
    doc: "Initial value. A number is one thumb; a list of numbers is a range (or N thumbs)"
  )

  attr(:min, :float, default: 0.0, doc: "Minimum value")
  attr(:max, :float, default: 100.0, doc: "Maximum value")
  attr(:step, :float, default: 1.0, doc: "Step value")
  attr(:large_step, :float, default: nil, doc: "Step when Shift or PageUp/PageDown is used")
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Direction")
  attr(:orientation, :string, default: "horizontal", values: ["horizontal", "vertical"])

  attr(:origin, :string,
    default: "start",
    values: ["start", "center", "end"],
    doc: "Where the range fill starts for a single thumb"
  )

  attr(:thumb_alignment, :string,
    default: nil,
    values: [nil, "contain", "center"],
    doc: "Thumb alignment relative to the track"
  )

  attr(:min_steps_between_thumbs, :integer,
    default: nil,
    doc: "Minimum steps between thumbs for a range slider"
  )

  attr(:thumb_collision_behavior, :string,
    default: nil,
    values: [nil, "none", "push", "swap"],
    doc: "How thumbs behave when they collide"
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
    doc: "Server event when the user releases a thumb"
  )

  attr(:on_value_change_end_client, :string,
    default: nil,
    doc: "Client event when the user releases a thumb"
  )

  attr(:markers, :boolean,
    default: false,
    doc: "Show tick marks on the track. Use marker_values to customize positions."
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

  def slider(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    value = field_value(field.value)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value)
    |> slider()
  end

  def slider(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (slider)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:field_used, fn -> false end)
      |> assign_new(:form, fn -> nil end)
      |> assign_new(:required, fn -> false end)
      |> then(fn assigns ->
        assign(assigns, :value_present, assigns.form_field == true or not is_nil(assigns.value))
      end)
      |> update(:value, &normalize_value/1)

    display_value = Connect.effective_values(assigns.value)
    submit_name = slider_submit_name(assigns.name, display_value)
    hidden_name = slider_hidden_input_name(assigns, submit_name)
    marker_values = effective_marker_values(assigns)

    ctx = %{
      id: assigns.id,
      dir: assigns.dir,
      orientation: assigns.orientation,
      origin: assigns.origin,
      thumb_alignment: assigns.thumb_alignment,
      markers: assigns.markers,
      value: display_value,
      min: assigns.min,
      max: assigns.max,
      step: assigns.step,
      disabled: assigns.disabled,
      read_only: assigns.read_only,
      invalid: assigns.invalid,
      required: assigns.required,
      name: hidden_name,
      form: assigns.form,
      marker_values: marker_values
    }

    assigns =
      assigns
      |> assign(:ctx, ctx)
      |> assign(:display_value, display_value)
      |> assign(:hidden_name, hidden_name)
      |> assign(:submit_name, submit_name)
      |> assign(:marker_values, marker_values)

    ~H"""
    <div
      id={@id}
      phx-hook="Slider"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        field_used: @field_used,
        value: if(@value_present, do: @display_value),
        min: @min,
        max: @max,
        step: @step,
        large_step: @large_step,
        disabled: @disabled,
        read_only: @read_only,
        invalid: @invalid,
        required: @required,
        name: @hidden_name,
        submit_name: @submit_name,
        form: @form,
        dir: @dir,
        orientation: @orientation,
        origin: @origin,
        thumb_alignment: @thumb_alignment,
        min_steps_between_thumbs: @min_steps_between_thumbs,
        thumb_collision_behavior: @thumb_collision_behavior,
        on_value_change: @on_value_change,
        on_value_change_client: @on_value_change_client,
        on_value_change_end: @on_value_change_end,
        on_value_change_end_client: @on_value_change_end_client
      })}
    >
      {if @compound do render_slot(@inner_block, @ctx) end}

      <div
        :if={not @compound}
        {Connect.root(%{
          id: @id,
          dir: @dir,
          value: @display_value,
          min: @min,
          max: @max,
          origin: @origin,
          thumb_alignment: @thumb_alignment,
          disabled: @disabled,
          read_only: @read_only,
          invalid: @invalid,
          orientation: @orientation
        })}
      >
        <div
          :if={@label != []}
          {Connect.label(%{
            id: @id,
            dir: @dir,
            disabled: @disabled,
            read_only: @read_only,
            invalid: @invalid,
            orientation: @orientation
          })}
        >
          {render_slot(@label)}
        </div>
        <div
          {Connect.control(%{
            id: @id,
            dir: @dir,
            disabled: @disabled,
            read_only: @read_only,
            invalid: @invalid,
            orientation: @orientation
          })}
        >
          <div
            {Connect.track(%{
              id: @id,
              dir: @dir,
              disabled: @disabled,
              read_only: @read_only,
              invalid: @invalid,
              orientation: @orientation
            })}
          >
            <div
              {Connect.range(%{
                id: @id,
                dir: @dir,
                value: @display_value,
                min: @min,
                max: @max,
                origin: @origin,
                disabled: @disabled,
                read_only: @read_only,
                invalid: @invalid,
                orientation: @orientation
              })}
            />
          </div>
          <div
            :for={{thumb_value, index} <- Enum.with_index(@display_value)}
            {Connect.thumb(%{
              id: @id,
              dir: @dir,
              index: index,
              value: thumb_value,
              min: @min,
              max: @max,
              disabled: @disabled,
              read_only: @read_only,
              invalid: @invalid,
              orientation: @orientation
            })}
            title="Thumb"
          >
            <input
              {Connect.hidden_input(%{
                id: @id,
                name: @hidden_name,
                value: thumb_value,
                index: index,
                disabled: @disabled,
                dir: @dir,
                form: @form,
                required: @required,
                orientation: @orientation
              })}
            />
          </div>
        </div>
        <div
          :if={@marker_values != []}
          {Connect.marker_group(%{id: @id, dir: @dir, orientation: @orientation})}
        >
          <div
            :for={val <- @marker_values}
            {Connect.marker(%{
              id: @id,
              value: val,
              slider_value: @display_value,
              min: @min,
              max: @max,
              thumb_alignment: @thumb_alignment,
              disabled: @disabled,
              dir: @dir,
              orientation: @orientation
            })}
          />
        </div>
        <div
          {Connect.value_text(%{
            id: @id,
            dir: @dir,
            value: @display_value,
            orientation: @orientation
          })}
        >
          {render_slot(@value_text, Connect.value_text_string(@display_value))}
          <span
            :if={@value_text != []}
            class={Map.get(Enum.at(@value_text, 0), :class, nil)}
            {Connect.value(%{})}
          >
            {Connect.value_text_string(@display_value)}
          </span>
          <span :if={@value_text == []} {Connect.value(%{})}>
            {Connect.value_text_string(@display_value)}
          </span>
        </div>
      </div>

      <Corex.Component.Errors.field_errors :if={not @compound} scope="slider" errors={@errors} error={@error} />
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map,
    required: true,
    doc: "The context map yielded by the parent slider via :let={ctx}"
  )

  attr(:rest, :global)
  slot(:inner_block, required: true)

  def slider_root(assigns) do
    root =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        origin: Map.get(assigns.ctx, :origin, "start"),
        thumb_alignment: Map.get(assigns.ctx, :thumb_alignment),
        value: assigns.ctx.value,
        min: Map.get(assigns.ctx, :min, 0),
        max: Map.get(assigns.ctx, :max, 100),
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

  def slider_label(assigns) do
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

  def slider_control(assigns) do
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
  slot(:inner_block, required: false)

  def slider_track(assigns) do
    track =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :track, track)

    ~H"""
    <div {Connect.track(@track)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)

  def slider_range(assigns) do
    range =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        origin: Map.get(assigns.ctx, :origin, "start"),
        value: assigns.ctx.value,
        min: Map.get(assigns.ctx, :min, 0),
        max: Map.get(assigns.ctx, :max, 100),
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :range, range)

    ~H"""
    <div {Connect.range(@range)} {@rest} />
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:index, :integer, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def slider_thumb(assigns) do
    values = List.wrap(assigns.ctx.value)
    thumb_value = Enum.at(values, assigns.index) || 0

    thumb =
      %{
        id: assigns.ctx.id,
        dir: assigns.ctx.dir,
        orientation: assigns.ctx.orientation,
        index: assigns.index,
        value: thumb_value,
        min: Map.get(assigns.ctx, :min, 0),
        max: Map.get(assigns.ctx, :max, 100),
        disabled: assigns.ctx.disabled,
        read_only: assigns.ctx.read_only,
        invalid: assigns.ctx.invalid
      }

    assigns = assign(assigns, :thumb, thumb)

    ~H"""
    <div {Connect.thumb(@thumb)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)

  slot :value_text, required: false do
    attr(:class, :string, required: false)
  end

  def slider_value_text(assigns) do
    value_text_props = %{
      id: assigns.ctx.id,
      dir: assigns.ctx.dir,
      value: assigns.ctx.value,
      orientation: assigns.ctx.orientation
    }

    assigns = assign(assigns, :value_text_props, value_text_props)

    ~H"""
    <div {Connect.value_text(@value_text_props)} {@rest}>
      {render_slot(@value_text, Connect.value_text_string(@ctx.value))}
      <.slider_value :if={@value_text == []} ctx={@ctx}>
        {Connect.value_text_string(@ctx.value)}
      </.slider_value>
      <.slider_value
        :if={@value_text != []}
        ctx={@ctx}
        class={Map.get(Enum.at(@value_text, 0), :class, nil)}
      >
        {Connect.value_text_string(@ctx.value)}
      </.slider_value>
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def slider_value(assigns) do
    ~H"""
    <span {Connect.value(%{})} {@rest}>
      {render_slot(@inner_block)}
    </span>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def slider_marker_group(assigns) do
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

  def slider_marker(assigns) do
    marker =
      %{
        id: assigns.ctx.id,
        value: assigns.value,
        slider_value: List.wrap(assigns.ctx.value),
        min: Map.get(assigns.ctx, :min, 0),
        max: Map.get(assigns.ctx, :max, 100),
        thumb_alignment: Map.get(assigns.ctx, :thumb_alignment),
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
  attr(:index, :integer, default: 0)
  attr(:rest, :global)

  def slider_hidden_input(assigns) do
    values = List.wrap(assigns.ctx.value)
    thumb_value = Enum.at(values, assigns.index) || 0

    hidden_input =
      %{
        id: assigns.ctx.id,
        name: assigns.ctx.name,
        value: thumb_value,
        index: assigns.index,
        disabled: assigns.ctx.disabled,
        dir: assigns.ctx.dir,
        form: Map.get(assigns.ctx, :form),
        required: Map.get(assigns.ctx, :required, false),
        orientation: assigns.ctx.orientation
      }

    assigns = assign(assigns, :hidden_input, hidden_input)

    ~H"""
    <input {Connect.hidden_input(@hidden_input)} {@rest} />
    """
  end

  @doc type: :component
  @doc """
  Renders a loading skeleton for the slider. No hook; static `data-slider-*` markup for styling.
  """

  attr(:rest, :global)

  def slider_skeleton(assigns) do
    ~H"""
    <div {@rest}>
      <div data-slider-root data-loading data-orientation="horizontal">
        <div data-slider-label aria-hidden="true"></div>
        <div data-slider-control data-orientation="horizontal">
          <div data-slider-track>
            <div data-slider-range></div>
          </div>
          <div data-slider-thumb data-index="0"></div>
        </div>
        <div data-slider-marker-group>
          <span data-slider-marker data-value="0"></span>
          <span data-slider-marker data-value="50"></span>
          <span data-slider-marker data-value="100"></span>
        </div>
        <div data-slider-value-text>
          <span data-slider-value></span>
        </div>
      </div>
    </div>
    """
  end

  api_doc(
    "Set the slider value from a control (`phx-click`). `value` is a number or a list of numbers."
  )

  @spec set_value(String.t(), number() | [number()] | String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(slider_id, value) when is_binary(slider_id) do
    Commands.dispatch(slider_id, "slider", :set_value, %{value: coerce_values(value)})
  end

  api_doc(
    "Set the slider value from `handle_event`. Accepts a number, a list, or a numeric string."
  )

  def set_value(socket, slider_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) do
    Commands.push(socket, "slider", :set_value, %{
      id: slider_id,
      value: coerce_values(value)
    })
  end

  api_doc("Set one thumb from a control (`phx-click`).")

  @spec set_thumb_value(String.t(), integer(), number()) :: Phoenix.LiveView.JS.t()
  @spec set_thumb_value(Phoenix.LiveView.Socket.t(), String.t(), integer(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_thumb_value(slider_id, index, value)
      when is_binary(slider_id) and is_integer(index) do
    Commands.dispatch(slider_id, "slider", :set_thumb_value, %{
      index: index,
      value: coerce_number(value)
    })
  end

  api_doc("Set one thumb from `handle_event`.")

  def set_thumb_value(socket, slider_id, index, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) and
             is_integer(index) do
    Commands.push(socket, "slider", :set_thumb_value, %{
      id: slider_id,
      index: index,
      value: coerce_number(value)
    })
  end

  api_doc("Increment the first thumb from a control (`phx-click`).")

  @spec increment(String.t()) :: Phoenix.LiveView.JS.t()
  @spec increment(String.t(), integer()) :: Phoenix.LiveView.JS.t()
  @spec increment(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  @spec increment(Phoenix.LiveView.Socket.t(), String.t(), integer()) ::
          Phoenix.LiveView.Socket.t()
  def increment(slider_id) when is_binary(slider_id), do: increment(slider_id, 0)

  def increment(slider_id, index) when is_binary(slider_id) and is_integer(index) do
    Commands.dispatch(slider_id, "slider", :increment, %{index: index})
  end

  api_doc("Increment from `handle_event`. Optional thumb `index` (default 0).")

  def increment(socket, slider_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) do
    increment(socket, slider_id, 0)
  end

  def increment(socket, slider_id, index)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) and
             is_integer(index) do
    Commands.push(socket, "slider", :increment, %{id: slider_id, index: index})
  end

  api_doc("Decrement the first thumb from a control (`phx-click`).")

  @spec decrement(String.t()) :: Phoenix.LiveView.JS.t()
  @spec decrement(String.t(), integer()) :: Phoenix.LiveView.JS.t()
  @spec decrement(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  @spec decrement(Phoenix.LiveView.Socket.t(), String.t(), integer()) ::
          Phoenix.LiveView.Socket.t()
  def decrement(slider_id) when is_binary(slider_id), do: decrement(slider_id, 0)

  def decrement(slider_id, index) when is_binary(slider_id) and is_integer(index) do
    Commands.dispatch(slider_id, "slider", :decrement, %{index: index})
  end

  api_doc("Decrement from `handle_event`. Optional thumb `index` (default 0).")

  def decrement(socket, slider_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) do
    decrement(socket, slider_id, 0)
  end

  def decrement(socket, slider_id, index)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) and
             is_integer(index) do
    Commands.push(socket, "slider", :decrement, %{id: slider_id, index: index})
  end

  @doc false
  @spec value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def value(slider_id) when is_binary(slider_id), do: value(slider_id, [])

  api_doc(
    "Read the current value from `phx-click`. Optional `respond_to:` `:server` (default), `:client`, or `:both`."
  )

  def value(slider_id, opts) when is_binary(slider_id) and is_list(opts) do
    Commands.dispatch(slider_id, "slider", :value, respond_to_fields(opts))
  end

  api_doc(
    "Read the value from `handle_event`. Same `respond_to` behavior as [`value/2`](#value/2)."
  )

  def value(socket, slider_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(slider_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "slider",
      :value,
      Map.merge(%{id: slider_id}, respond_to_fields(opts))
    )
  end

  defp field_value(nil), do: nil
  defp field_value(""), do: nil
  defp field_value(value), do: normalize_value(value)

  defp normalize_value(nil), do: nil
  defp normalize_value(value) when is_number(value), do: [to_float(value)]

  defp normalize_value(value) when is_binary(value) do
    trimmed = String.trim(value)

    cond do
      trimmed == "" ->
        nil

      String.starts_with?(trimmed, "[") ->
        case Corex.Json.decode(trimmed) do
          {:ok, list} when is_list(list) and list != [] -> Enum.map(list, &to_float/1)
          _ -> [parse_float(trimmed)]
        end

      true ->
        [parse_float(trimmed)]
    end
  end

  defp normalize_value(values) when is_list(values) do
    case Enum.map(values, &to_float/1) do
      [] -> nil
      nums -> nums
    end
  end

  defp normalize_value(_), do: nil

  defp slider_submit_name(nil, _values), do: nil

  defp slider_submit_name(name, values) when is_binary(name) and is_list(values) do
    if length(values) > 1, do: Corex.FormField.list_submit_name(name), else: name
  end

  defp slider_hidden_input_name(_assigns, submit_name), do: submit_name

  defp coerce_values(value) when is_list(value), do: Enum.map(value, &coerce_number/1)
  defp coerce_values(value), do: [coerce_number(value)]

  defp coerce_number(value) when is_number(value), do: value

  defp coerce_number(value) when is_binary(value) do
    case Float.parse(value) do
      {num, _rest} -> num
      :error -> fallback_number(value)
    end
  end

  defp coerce_number(value), do: fallback_number(value)

  defp fallback_number(value) do
    Corex.Dev.warn("Corex.Slider expected a number, got #{inspect(value)}, using 0")

    0
  end

  defp effective_marker_values(%{markers: markers, min: min, max: max} = assigns) do
    if markers != true do
      []
    else
      case Map.get(assigns, :marker_values) do
        values when is_list(values) and values != [] -> values
        _ -> default_marker_values(min, max)
      end
    end
  end

  defp default_marker_values(min, max) do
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

  defp to_float(value) when is_float(value), do: value
  defp to_float(value) when is_integer(value), do: value * 1.0
  defp to_float(value) when is_binary(value), do: parse_float(value)
  defp to_float(_), do: 0.0

  defp parse_float(value) when is_binary(value) do
    case Float.parse(value) do
      {num, _} -> num
      :error -> 0.0
    end
  end
end
