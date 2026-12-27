defmodule Corex.ColorPicker do
  @moduledoc ~S'''
  Color picker for Phoenix LiveView forms. Behavior follows [Zag.js Color Picker](https://zagjs.com/components/react/color-picker).

  ## Anatomy

  ```heex
  <.color_picker
    value="rgb(25, 9, 192, 0.9)"
    presets={["#ff0000", "#00ff00", "#0000ff", "rgb(25, 9, 192, 0.9)"]}
    class="color-picker">
    <:label>Select Color (RGBA)</:label>
  </.color_picker>
  ```

  Events, forms, API, and styling live in the [color_picker guide](components/color_picker.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc

  alias Corex.ColorPicker.Translation

  alias Corex.ColorPicker.Connect
  alias Corex.ColorPicker.Initial
  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:form, :controlled],
    docs: [
      id: "The id of the color picker",
      field: "A form field, e.g. f[:color] or @form[:color]",
      name: "The name attribute for form submission"
    ]
  )

  attr(:value, :string,
    default: nil,
    doc: "Initial color string sent as `data-default-value` for the hook"
  )

  attr(:close_on_select, :boolean, default: true)
  attr(:open_auto_focus, :boolean, default: true)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:positioning, Corex.Positioning, default: %Corex.Positioning{fit_viewport: false})
  attr(:presets, :list, default: [])
  attr(:class, :string, default: nil)
  attr(:on_value_change, :string, default: nil)
  attr(:on_value_change_client, :any, default: nil)
  attr(:on_value_change_end, :string, default: nil)
  attr(:on_value_change_end_client, :string, default: nil)
  attr(:on_open_change, :string, default: nil)
  attr(:on_open_change_client, :string, default: nil)
  attr(:on_format_change, :string, default: nil)
  attr(:on_format_change_client, :string, default: nil)
  attr(:on_pointer_down_outside, :string, default: nil)
  attr(:on_pointer_down_outside_client, :string, default: nil)
  attr(:on_focus_outside, :string, default: nil)
  attr(:on_focus_outside_client, :string, default: nil)
  attr(:on_interact_outside, :string, default: nil)
  attr(:on_interact_outside_client, :string, default: nil)

  attr(:translation, Corex.ColorPicker.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:errors, :list, default: [], doc: "Error messages to display (non-field API)")
  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def color_picker(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    v = form_field_to_color_value(field)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, v)
    |> color_picker()
  end

  def color_picker(assigns) do
    assigns = prepare_color_picker(assigns)

    ~H"""
    <div
      id={@id}
      phx-hook="ColorPicker"
      {Corex.Hook.loading()}
      class={@class || "color-picker"}
      {@rest}
      {@connect_props}
      data-presets={@presets_json}
    >
      <div {Connect.root(%{id: @id, disabled: @disabled, invalid: @invalid, read_only: @read_only, value_style: @initial.value_rgba, dir: @dir})}>
        <label :if={@label != []} {Connect.label(%{id: @id, disabled: @disabled, invalid: @invalid, read_only: @read_only, required: @required, dir: @dir})}>{render_slot(@label)}</label>
        <input {Connect.hidden_input(%{id: @id, name: @name})} />
        <div {Connect.control(%{id: @id, disabled: @disabled, invalid: @invalid, read_only: @read_only, open: false})}>
          <button {Connect.trigger(%{id: @id, disabled: @disabled, invalid: @invalid, read_only: @read_only, open: false, value_str: @value_str, content_id: "color-picker:#{@id}:content", label_id: "color-picker:#{@id}:label", dir: @dir})}>
            <div {Connect.transparency_grid(%{id: @id, size: "10px", variant: "trigger", value: "trigger"})}></div>
            <div
              {Connect.swatch(%{
                id: @id,
                color: @initial.value_rgba,
                value: @initial.hex_value,
                checked: @initial.hex_value != nil,
                variant: "main"
              })}
            ></div>
          </button>
          <input
            {Connect.channel_input(%{picker_id: @id, channel: "hex", qualifier: "control"}, %{
              "name" => "channel-input-hex",
              "value" => @initial.hex_value,
              "aria-label" => @translation.hex
            })}
          />
          <input
            {Connect.channel_input(%{picker_id: @id, channel: "alpha", qualifier: "control-alpha"}, %{
              "name" => "channel-input-alpha",
              "value" => @initial.alpha_value,
              "aria-label" => @translation.alpha
            })}
          />
        </div>
        <div {Connect.positioner(%{id: @id, dir: @dir})}>
          <div {Connect.content(%{id: @id, open: false, dir: @dir})}>
            <div {Connect.area(%{picker_id: @id, dir: @dir})}>
              <div {Connect.area_background(%{picker_id: @id})}></div>
              <div {Connect.area_thumb(%{picker_id: @id})}></div>
            </div>
            <div data-color-picker-pickers>
              <div data-color-picker-sliders>
                <div {Connect.channel_slider(%{picker_id: @id, channel: "hue"})}>
                  <div {Connect.channel_slider_track(%{picker_id: @id, channel: "hue"})}></div>
                  <div {Connect.channel_slider_thumb(%{picker_id: @id, channel: "hue"})}></div>
                </div>
                <div {Connect.channel_slider(%{picker_id: @id, channel: "alpha"})}>
                  <div {Connect.transparency_grid(%{id: @id, size: "12px", variant: "alpha", value: "alpha"})}></div>
                  <div {Connect.channel_slider_track(%{picker_id: @id, channel: "alpha"})}></div>
                  <div {Connect.channel_slider_thumb(%{picker_id: @id, channel: "alpha"})}></div>
                </div>
              </div>
            </div>
            <div data-color-picker-input-groups>
              <div data-color-picker-input-group>
                <span>R</span>
                <input
                  {Connect.channel_input(%{picker_id: @id, channel: "red", qualifier: "panel-red"}, %{
                    "name" => "channel-red",
                    "value" => @initial.red_value
                  })}
                />
              </div>
              <div data-color-picker-input-group>
                <span>G</span>
                <input
                  {Connect.channel_input(%{picker_id: @id, channel: "green", qualifier: "panel-green"}, %{
                    "name" => "channel-green",
                    "value" => @initial.green_value
                  })}
                />
              </div>
              <div data-color-picker-input-group>
                <span>B</span>
                <input
                  {Connect.channel_input(%{picker_id: @id, channel: "blue", qualifier: "panel-blue"}, %{
                    "name" => "channel-blue",
                    "value" => @initial.blue_value
                  })}
                />
              </div>
              <div data-color-picker-input-group>
                <span>A</span>
                <input
                  {Connect.channel_input(%{picker_id: @id, channel: "alpha", qualifier: "panel-alpha"}, %{
                    "name" => "channel-alpha",
                    "value" => @initial.alpha_value
                  })}
                />
              </div>
            </div>
            <div {Connect.swatch_group(%{picker_id: @id})}>
              <button
                :for={{preset, pidx} <- Enum.with_index(@presets)}
                {Connect.swatch_trigger(%{
                  id: @id,
                  value: normalize_preset_value(preset),
                  checked: preset_checked?(preset, @initial.hex_value),
                  index: pidx
                })}
              >
                <div {Connect.transparency_grid(%{id: @id, size: "var(--spacing-mini)", variant: "preset-#{pidx}", value: "preset-#{pidx}"})}></div>
                <div
                  {Connect.preset_swatch(%{
                    id: @id,
                    color: preset_color(preset),
                    value: normalize_preset_value(preset),
                    checked: preset_checked?(preset, @initial.hex_value),
                    index: pidx
                  })}
                ></div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Corex.Component.Errors.field_errors scope="color-picker" errors={@errors} error={@error} />
    </div>
    """
  end

  defp prepare_color_picker(assigns) do
    translation = Translation.resolve(assigns.translation)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (color-picker)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:errors, fn -> [] end)
      |> assign_new(:invalid, fn -> false end)
      |> assign(:translation, translation)
      |> assign(:dir, assigns.dir || "ltr")

    initial_value = initial_value(assigns)
    initial = Initial.parse(initial_value)
    value_str = initial.hex_value || fallback_value_str(assigns)

    connect_props =
      Connect.props(%{
        id: assigns.id,
        form_field: assigns.form_field,
        value: assigns.value,
        name: assigns.name,
        close_on_select: assigns.close_on_select,
        open_auto_focus: assigns.open_auto_focus,
        disabled: assigns.disabled,
        invalid: assigns.invalid,
        read_only: assigns.read_only,
        required: assigns.required,
        dir: assigns.dir,
        positioning: assigns.positioning,
        on_value_change: assigns.on_value_change,
        on_value_change_client: assigns.on_value_change_client,
        on_value_change_end: assigns.on_value_change_end,
        on_value_change_end_client: assigns.on_value_change_end_client,
        on_open_change: assigns.on_open_change,
        on_open_change_client: assigns.on_open_change_client,
        on_format_change: assigns.on_format_change,
        on_format_change_client: assigns.on_format_change_client,
        on_pointer_down_outside: assigns.on_pointer_down_outside,
        on_pointer_down_outside_client: assigns.on_pointer_down_outside_client,
        on_focus_outside: assigns.on_focus_outside,
        on_focus_outside_client: assigns.on_focus_outside_client,
        on_interact_outside: assigns.on_interact_outside,
        on_interact_outside_client: assigns.on_interact_outside_client
      })

    assigns
    |> assign(:initial, initial)
    |> assign(:value_str, value_str)
    |> assign(:connect_props, connect_props)
    |> assign(:presets_json, Corex.Dataset.encode_json(assigns.presets))
  end

  defp form_field_to_color_value(%Phoenix.HTML.FormField{} = field) do
    case field.value do
      v when is_binary(v) and v == "" -> nil
      v when is_binary(v) -> v
      nil -> nil
      v -> to_string(v)
    end
  end

  defp initial_value(%{value: v}) when is_binary(v) and v != "" do
    v
  end

  defp initial_value(_), do: nil

  defp fallback_value_str(%{form_field: true}), do: nil
  defp fallback_value_str(_), do: "#000000"

  defp normalize_preset_value(preset) when is_binary(preset) do
    case Initial.parse(preset) do
      %{hex_value: hex} when is_binary(hex) -> hex
      _ -> preset
    end
  end

  defp preset_color(preset) when is_binary(preset) do
    case Initial.parse(preset) do
      %{value_rgba: rgba} when is_binary(rgba) -> rgba
      _ -> nil
    end
  end

  defp preset_checked?(preset, current_hex) when is_binary(preset) do
    preset_hex = normalize_preset_value(preset)
    current = current_hex || ""
    String.downcase(preset_hex) == String.downcase(current)
  end

  api_doc(
    "Set the picker value from a control (`phx-click`). `value` is a color string (e.g. hex)."
  )

  @spec set_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(color_picker_id, value) when is_binary(color_picker_id) and is_binary(value) do
    Commands.dispatch(color_picker_id, "color-picker", :set_value, %{value: value})
  end

  api_doc("Set the value from `handle_event`.")

  def set_value(socket, color_picker_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(color_picker_id) do
    Commands.push(socket, "color-picker", :set_value, %{
      id: color_picker_id,
      value: to_string(value)
    })
  end
end
