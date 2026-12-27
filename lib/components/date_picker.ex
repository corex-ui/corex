defmodule Corex.DatePicker do
  @moduledoc ~S'''
  Date picker for Phoenix LiveView forms. Behavior follows [Zag.js Date Picker](https://zagjs.com/components/react/date-picker).

  ## Anatomy

  ```heex
  <.date_picker>
    <:label>Select a date</:label>
    <:trigger>
      <.heroicon name="hero-calendar" />
    </:trigger>
           <:previous_trigger>
          <.heroicon name="hero-chevron-left" class="icon" />
        </:previous_trigger>
        <:next_trigger>
          <.heroicon name="hero-chevron-right" class="icon" />
        </:next_trigger>
  </.date_picker>
  ```

  Events, forms, API, and styling live in the [date_picker guide](components/date_picker.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc
  alias Corex.DatePicker.Connect
  alias Corex.DatePicker.Translation, as: DatePickerTranslation
  alias Corex.Selectors
  alias Corex.Spec.Commands
  alias Phoenix.LiveView.JS

  @doc """
  Renders a date picker component.
  """
  form_control_attrs(
    except: [:form, :controlled],
    docs: [
      id:
        "The unique identifier for the date picker. Required; use field={} to derive from field.id.",
      field:
        "A form field struct from the form, e.g. @form[:birth_date]. Sets id, name, value, and errors from the field for form submission and LiveView resync.",
      name: "The name attribute of the input element",
      read_only: "Whether the calendar is read-only",
      disabled: "Whether the calendar is disabled"
    ]
  )

  attr(:value, :string,
    default: nil,
    doc: "The initial value (ISO date string)"
  )

  attr(:locale, :string,
    default: nil,
    doc: "The locale for date formatting"
  )

  attr(:time_zone, :string,
    default: nil,
    doc: "The time zone for date operations"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the date picker. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:on_value_change, :string,
    default: nil,
    doc: "The server event name when the value changes"
  )

  attr(:on_focus_change, :string,
    default: nil,
    doc: "The server event name when focus changes"
  )

  attr(:on_view_change, :string,
    default: nil,
    doc: "The server event name when the view changes"
  )

  attr(:outside_day_selectable, :boolean,
    default: false,
    doc: "Whether day outside the visible range can be selected"
  )

  attr(:close_on_select, :boolean,
    default: false,
    doc:
      "If true, close the popover when selection is complete. For `selection_mode` :multiple or :range, the default false keeps the panel open until dismissed unless you set this to true."
  )

  attr(:min, :string,
    default: nil,
    doc: "The minimum date that can be selected (ISO date string)"
  )

  attr(:max, :string,
    default: nil,
    doc: "The maximum date that can be selected (ISO date string)"
  )

  attr(:focused_value, :string,
    default: nil,
    doc:
      "The initial focused date when the calendar opens (ISO date string). Used as default in the picker."
  )

  attr(:start_of_week, :integer,
    default: 0,
    doc: "The first day of the week (0=Sunday, 1=Monday, etc.)"
  )

  attr(:fixed_weeks, :boolean,
    default: true,
    doc: "Whether the calendar should have a fixed number of weeks (6 weeks)"
  )

  attr(:selection_mode, :string,
    default: "single",
    values: ["single", "multiple", "range"],
    doc: "The selection mode of the calendar"
  )

  attr(:placeholder, :string,
    default: nil,
    doc: "The placeholder text to display in the input"
  )

  attr(:translation, :any,
    default: nil,
    doc:
      "Partial `Corex.DatePicker.Translation` struct; omitted fields use gettext defaults (see localization section)."
  )

  attr(:max_selected_dates, :integer,
    default: nil,
    doc:
      "When `selection_mode` is \"multiple\", limits how many days can be selected. Omit for no cap."
  )

  attr(:view, :string,
    default: "day",
    values: ["day", "month", "year"],
    doc:
      "The initial view of the calendar (day, month, or year); passed to the client as the default view"
  )

  attr(:min_view, :string,
    default: "day",
    values: ["day", "month", "year"],
    doc: "The minimum view of the calendar"
  )

  attr(:max_view, :string,
    default: "year",
    values: ["day", "month", "year"],
    doc: "The maximum view of the calendar"
  )

  attr(:positioning, Corex.Positioning,
    default: %Corex.Positioning{},
    doc: "Positioning options for the date picker content"
  )

  attr(:on_visible_range_change, :string,
    default: nil,
    doc: "The server event name when the visible range changes"
  )

  attr(:on_open_change, :string,
    default: nil,
    doc: "The server event name when the calendar opens or closes"
  )

  attr(:on_value_change_client, :string,
    default: nil,
    doc:
      "Fires a window-bubbling CustomEvent with this name when the value changes (optional; use with on_value_change for both)"
  )

  attr(:on_open_change_client, :string,
    default: nil,
    doc:
      "Fires a window-bubbling CustomEvent with this name when the calendar opens or closes (optional; use with on_open_change for both)"
  )

  attr(:on_focus_change_client, :string,
    default: nil,
    doc: "The client event name when focus changes"
  )

  attr(:on_view_change_client, :string,
    default: nil,
    doc: "The client event name when the view changes"
  )

  attr(:on_visible_range_change_client, :string,
    default: nil,
    doc: "The client event name when the visible range changes"
  )

  attr(:errors, :list,
    default: [],
    doc: "List of error messages to display"
  )

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  slot :trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :previous_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :next_trigger, required: false do
    attr(:class, :string, required: false)
  end

  def date_picker(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    mode = Map.get(assigns, :selection_mode, "single")

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, date_field_value(assigns[:value] || field.value, mode))
    |> date_picker_render(Phoenix.Component.used_input?(field))
  end

  def date_picker(assigns), do: date_picker_render(assigns, false)

  defp assign_connect_props(assigns) do
    assign(
      assigns,
      :connect_props,
      Connect.props(%{
        id: assigns.id,
        form_field: assigns.form_field,
        field_used: assigns.field_used,
        value: assigns.value,
        locale: assigns.locale,
        time_zone: assigns.time_zone,
        name: assigns.name,
        disabled: assigns.disabled,
        read_only: assigns.read_only,
        required: assigns.required,
        invalid: assigns.invalid,
        outside_day_selectable: assigns.outside_day_selectable,
        close_on_select: assigns.close_on_select,
        min: assigns.min,
        max: assigns.max,
        focused_value: assigns.focused_value,
        start_of_week: assigns.start_of_week,
        fixed_weeks: assigns.fixed_weeks,
        selection_mode: assigns.selection_mode,
        placeholder: assigns.placeholder,
        view: assigns.view,
        min_view: assigns.min_view,
        max_view: assigns.max_view,
        positioning: assigns.positioning,
        dir: assigns.dir,
        on_value_change: assigns.on_value_change,
        on_focus_change: assigns.on_focus_change,
        on_view_change: assigns.on_view_change,
        on_visible_range_change: assigns.on_visible_range_change,
        on_open_change: assigns.on_open_change,
        on_value_change_client: assigns.on_value_change_client,
        on_focus_change_client: assigns.on_focus_change_client,
        on_view_change_client: assigns.on_view_change_client,
        on_visible_range_change_client: assigns.on_visible_range_change_client,
        on_open_change_client: assigns.on_open_change_client,
        max_selected_dates: assigns.max_selected_dates,
        translation: assigns.translation,
        submit_name: assigns.submit_name
      })
    )
  end

  defp date_picker_render(assigns, field_used) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (date-picker)")
      |> assign(:field_used, field_used)
      |> merge_date_picker_assigns()
      |> assign_array_form_submit(field_used)
      |> assign_connect_props()

    ~H"""
    <div
      id={@id}
      phx-hook="DatePicker"
      {Corex.Hook.loading()}
      {@rest}
      {@connect_props}
    >
      <div {Connect.root(%{id: @id, dir: @dir, read_only: @read_only})}>
        <label
          :if={@label != []}
          {Connect.label(%{id: @id, dir: @dir})}
        >
          {render_slot(@label)}
        </label>
        <div {Connect.control(%{id: @id, dir: @dir})}>
          <div
            :if={@array_form_submit}
            data-date-picker-array-inputs
            id={"date-picker:#{@id}:array-inputs"}
          >
            <input
              :for={{iso, index} <- Enum.with_index(@array_iso_values)}
              type="hidden"
              id={"date-picker:#{@id}:array-input-#{index}"}
              data-date-picker-array-input
              name={@submit_name}
              value={iso}
              phx-mounted={
                JS.ignore_attributes(["value", "name"],
                  to: Selectors.css_id("date-picker:#{@id}:array-input-#{index}")
                )
              }
            />
            <input
              :if={@array_iso_values == []}
              type="hidden"
              id={"date-picker:#{@id}:array-input-empty"}
              data-date-picker-array-input
              data-empty
              name={@empty_array_name}
              value=""
              phx-mounted={
                JS.ignore_attributes(["value", "name"],
                  to: Selectors.css_id("date-picker:#{@id}:array-input-empty")
                )
              }
            />
          </div>
          <input
            :if={!@array_form_submit}
            type="text"
            hidden
            id={"#{@id}-value"}
            name={@name}
            value={normalize_date_value(@value) || ""}
            data-date-picker-value-input
            aria-hidden="true"
            phx-mounted={Connect.ignore_value_input(@id)}
          />
          <%= if @selection_mode == "range" do %>
            <div data-date-picker-control-inputs data-range>
              <span data-date-picker-range-label id={"#{@id}-range-start-label"}>{@translation.range_start}</span>
              <input
                {Connect.input(%{id: @id, dir: @dir, index: 0})}
                aria-labelledby={@id <> "-range-start-label"}
                aria-label={@translation.input}
              />
              <span data-date-picker-range-label id={"#{@id}-range-end-label"}>{@translation.range_end}</span>
              <input
                {Connect.input(%{id: @id, dir: @dir, index: 1})}
                aria-labelledby={@id <> "-range-end-label"}
                aria-label={@translation.input}
              />
            </div>
          <% else %>
            <input
              {Connect.input(%{id: @id, dir: @dir, index: 0})}
              aria-label={@translation.input}
            />
          <% end %>
          <button
            :if={@trigger != []}
            {Connect.trigger(%{id: @id, dir: @dir})}
            aria-label={@translation.open_calendar}
          >
            {render_slot(@trigger)}
          </button>
        </div>
        <div
          :if={@error != []}
          :for={{msg, idx} <- Enum.with_index(@errors)}
          class={Map.get(Enum.at(@error, 0), :class)}
          {Connect.error(%{id: @id, index: idx})}
        >
          {render_slot(@error, msg)}
        </div>
        <div
          {Connect.positioner(%{id: @id, dir: @dir, positioning: @positioning})}
        >
          <div {Connect.content(%{id: @id, dir: @dir})}>
            <div id={@id <> "-day-view"} data-date-picker-day-view hidden>
              <div data-date-picker-view-control data-view="day">
                <button
                  {Connect.view_prev(%{id: @id, view: "day", dir: @dir || "ltr"})}
                >
                {render_slot(@previous_trigger)}
                </button>
                <button
                  {Connect.view_trigger(%{id: @id, view: "day", dir: @dir || "ltr"})}
                ></button>
                <button
                  {Connect.view_next(%{id: @id, view: "day", dir: @dir || "ltr"})}
                >
                {render_slot(@next_trigger)}
                </button>
              </div>
              <table data-date-picker-day-table>
                <thead data-date-picker-day-table-header>
                  <tr data-date-picker-day-table-row>
                  </tr>
                </thead>
                <tbody data-date-picker-day-table-body>

                </tbody>
              </table>
            </div>
            <div data-date-picker-month-view hidden>
              <div data-date-picker-view-control data-view="month">
                <button
                  {Connect.view_prev(%{id: @id, view: "month", dir: @dir || "ltr"})}
                >
                {render_slot(@previous_trigger)}
                </button>
                <button
                  {Connect.view_trigger(%{id: @id, view: "month", dir: @dir || "ltr"})}
                ></button>
                <button
                  {Connect.view_next(%{id: @id, view: "month", dir: @dir || "ltr"})}
                >
                {render_slot(@next_trigger)}
                </button>
              </div>
              <table data-date-picker-month-table>
                <tbody data-date-picker-month-table-body>
                </tbody>
              </table>
            </div>
            <div data-date-picker-year-view hidden>
              <div data-date-picker-view-control data-view="year">
                <button
                  {Connect.view_prev(%{id: @id, view: "year", dir: @dir || "ltr"})}
                >
                {render_slot(@previous_trigger)}
                </button>
                <span {Connect.decade(%{id: @id, dir: @dir || "ltr"})}></span>
                <button
                  {Connect.view_next(%{id: @id, view: "year", dir: @dir || "ltr"})}
                >
                {render_slot(@next_trigger)}
                </button>
              </div>
              <table data-date-picker-year-table>
                <tbody data-date-picker-year-table-body>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
    """
  end

  api_doc(
    "Set the selected date from a control (`phx-click`). Pass an ISO-8601 date string or `Date`."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(date_picker_id, value) when is_binary(date_picker_id) do
    case normalize_date_value(value) do
      nil ->
        raise ArgumentError,
              "set_value/2 expected an ISO-8601 date string or a Date, got: #{inspect(value)}"

      iso ->
        Commands.dispatch(date_picker_id, "date-picker", :set_value, %{value: iso})
    end
  end

  api_doc(
    "Set the selected date from `handle_event`. Accepts ISO strings or `Date` (same as [`set_value/2`](#set_value/2))."
  )

  def set_value(socket, date_picker_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(date_picker_id) do
    case normalize_date_value(value) do
      nil ->
        raise ArgumentError,
              "set_value/3 expected an ISO-8601 date string or a Date, got: #{inspect(value)}"

      iso ->
        Commands.push(socket, "date-picker", :set_value, %{
          date_picker_id: date_picker_id,
          value: iso
        })
    end
  end

  @selection_modes ~W(single multiple range)

  @doc """
  Formats a date picker value for flash messages, toasts, and logs.

  `mode` is `"single"`, `"multiple"`, or `"range"`. Accepts `%Date{}`, ISO strings,
  lists of dates, or comma-separated ISO strings. Never produces `~D[...]` output.
  """
  @spec format_value(String.t(), term()) :: String.t()
  def format_value("single", %Date{} = date), do: Date.to_iso8601(date)
  def format_value("single", value) when is_binary(value), do: String.trim(value)
  def format_value("single", nil), do: ""

  def format_value(mode, value) when mode in ["multiple", "range"] and is_list(value) do
    value
    |> Enum.map(&format_value("single", &1))
    |> Enum.reject(&(&1 == ""))
    |> Enum.join(", ")
  end

  def format_value(mode, value) when mode in ["multiple", "range"] and is_binary(value) do
    format_value(mode, split_iso_list(value))
  end

  def format_value(_mode, nil), do: ""
  def format_value(_mode, _), do: ""

  @doc """
  Normalizes form or `on_value_change` params for Ecto `cast/3`.

  Returns a map with the field key for the mode: `"date"`, `"dates"`, or `"date_range"`.
  Accepts ISO strings, comma-separated strings, lists, or `%Date{}` values.
  """
  @spec cast_params(String.t(), map()) :: map()
  def cast_params(mode, params) when mode in @selection_modes and is_map(params) do
    case mode do
      "single" -> %{"date" => cast_single_param(params)}
      "multiple" -> %{"dates" => cast_list_param(params, "dates")}
      "range" -> %{"date_range" => cast_list_param(params, "date_range")}
    end
  end

  defp cast_single_param(params) do
    params
    |> Map.get("date", Map.get(params, "value"))
    |> param_to_iso_string()
  end

  defp cast_list_param(params, field) do
    values =
      cond do
        is_list(params[field]) -> params[field]
        is_binary(params[field]) -> split_iso_list(params[field])
        is_binary(params["value"]) -> split_iso_list(params["value"])
        true -> []
      end

    values
    |> Enum.map(&param_to_iso_string/1)
    |> Enum.reject(&(&1 == ""))
  end

  defp param_to_iso_string(%Date{} = date), do: Date.to_iso8601(date)
  defp param_to_iso_string(value) when is_binary(value), do: String.trim(value)
  defp param_to_iso_string(nil), do: ""
  defp param_to_iso_string(_), do: ""

  defp split_iso_list(value) when is_binary(value) do
    value
    |> String.split(",")
    |> Enum.map(&String.trim/1)
    |> Enum.reject(&(&1 == ""))
  end

  defp merge_date_picker_assigns(%{} = assigns) do
    assigns
    |> assign_new(:form_field, fn -> false end)
    |> assign(translation: DatePickerTranslation.resolve(Map.get(assigns, :translation)))
  end

  defp assign_array_form_submit(%{selection_mode: mode, name: name} = assigns, field_used)
       when mode in ["multiple", "range"] and is_binary(name) do
    assigns =
      assigns
      |> Corex.FormField.assign_list_submit()
      |> assign(:array_form_submit, true)
      |> assign(
        :array_iso_values,
        iso_values_for_array_submit(assigns.value, assigns.selection_mode)
      )

    assign(assigns, :empty_array_name, empty_array_name(field_used, assigns.submit_name))
  end

  defp assign_array_form_submit(assigns, _field_used) do
    assigns
    |> assign(:array_form_submit, false)
    |> assign(:submit_name, nil)
    |> assign(:empty_array_name, nil)
    |> assign(:array_iso_values, [])
  end

  defp empty_array_name(_field_used, submit_name), do: submit_name

  defp iso_values_for_array_submit(nil, _), do: []

  defp iso_values_for_array_submit(value, _mode) when is_list(value) do
    Enum.map(value, &to_string/1)
  end

  defp iso_values_for_array_submit(value, _mode) when is_binary(value) do
    value
    |> String.split(",")
    |> Enum.map(&String.trim/1)
    |> Enum.reject(&(&1 == ""))
  end

  defp iso_values_for_array_submit(_, _), do: []

  defp normalize_date_value(nil), do: nil
  defp normalize_date_value(%Date{} = d), do: Date.to_iso8601(d)
  defp normalize_date_value(s) when is_binary(s), do: s
  defp normalize_date_value(_), do: nil

  defp date_field_value(nil, _), do: nil
  defp date_field_value(%Date{} = d, _), do: Date.to_iso8601(d)
  defp date_field_value(s, _) when is_binary(s), do: s

  defp date_field_value([single | _], "single"), do: date_field_value(single, "single")
  defp date_field_value([], "single"), do: nil

  defp date_field_value(values, mode) when is_list(values) and mode in ["multiple", "range"] do
    values
    |> Enum.map(&date_field_value(&1, "single"))
    |> Enum.reject(&is_nil/1)
    |> case do
      [] -> nil
      list -> Enum.join(list, ",")
    end
  end

  defp date_field_value(_, _), do: nil
end
