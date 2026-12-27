defmodule Corex.DatePicker.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "date-picker",
    parts: [
      :root,
      :control,
      :trigger,
      :positioner,
      :content,
      decade: {"{{id}}:decade", ["id", "dir"]}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.FormField

  alias Corex.Positioning

  alias Corex.Selectors

  alias Corex.DatePicker.Props
  alias Phoenix.LiveView.JS

  defp zag_input_id(id, index), do: Spec.id("date-picker", :input, %{id: id, index: index})

  defp zag_prev_id(id, view),
    do: Spec.id("date-picker", :previous_trigger, %{id: id, value: view})

  defp zag_next_id(id, view), do: Spec.id("date-picker", :next_trigger, %{id: id, value: view})

  defp zag_view_trigger_id(id, view),
    do: Spec.id("date-picker", :view_trigger, %{id: id, value: view})

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge(
      "date-picker",
      normalize_value_assign(assigns),
      props_raw(assigns)
    )
  end

  defp normalize_value_assign(assigns) do
    case Map.get(assigns, :value) do
      nil ->
        assigns

      value when is_list(value) ->
        Map.put(assigns, :value, iso_values_from_assigns(value))

      value ->
        case single_default_value(value) do
          nil -> assigns
          iso -> Map.put(assigns, :value, [iso])
        end
    end
  end

  defp props_raw(assigns) do
    default_raw = default_value_for_props(assigns)
    default_attr = FormField.default_value_dataset(assigns, default_raw)

    %{
      "data-default-value" => default_attr,
      "data-value" => nil,
      "data-locale" => Map.get(assigns, :locale),
      "data-time-zone" => Map.get(assigns, :time_zone),
      "data-name" => Map.get(assigns, :name),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-outside-day-selectable" => presence_attr(Map.get(assigns, :outside_day_selectable)),
      "data-close-on-select" => presence_attr(Map.get(assigns, :close_on_select)),
      "data-min" => Map.get(assigns, :min),
      "data-max" => Map.get(assigns, :max),
      "data-focused-value" => Map.get(assigns, :focused_value),
      "data-start-of-week" => Map.get(assigns, :start_of_week),
      "data-fixed-weeks" => presence_attr(Map.get(assigns, :fixed_weeks)),
      "data-selection-mode" => Map.get(assigns, :selection_mode),
      "data-placeholder" => Map.get(assigns, :placeholder),
      "data-default-view" => Map.get(assigns, :view),
      "data-min-view" => Map.get(assigns, :min_view),
      "data-max-view" => Map.get(assigns, :max_view),
      "data-dir" => Map.get(assigns, :dir),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-focus-change" => Map.get(assigns, :on_focus_change),
      "data-on-view-change" => Map.get(assigns, :on_view_change),
      "data-on-visible-range-change" => Map.get(assigns, :on_visible_range_change),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-focus-change-client" => Map.get(assigns, :on_focus_change_client),
      "data-on-view-change-client" => Map.get(assigns, :on_view_change_client),
      "data-on-visible-range-change-client" => Map.get(assigns, :on_visible_range_change_client),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client),
      "data-translation" => translation_json(assigns),
      "data-max-selected-dates" =>
        case Map.get(assigns, :max_selected_dates) do
          n when is_integer(n) and n > 0 -> Integer.to_string(n)
          _ -> nil
        end
    }
    |> Map.merge(Corex.Positioning.to_dataset(Map.get(assigns, :positioning)))
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp default_value_for_props(assigns) do
    array_mode = Map.get(assigns, :selection_mode) in ["multiple", "range"]

    if array_mode do
      Map.get(assigns, :value)
      |> iso_values_from_assigns()
      |> Corex.ValueBinding.encode_list()
    else
      single_default_value(Map.get(assigns, :value))
    end
  end

  defp single_default_value(nil), do: nil
  defp single_default_value(value) when is_binary(value), do: value
  defp single_default_value(%Date{} = date), do: Date.to_iso8601(date)

  defp single_default_value(values) when is_list(values) do
    values
    |> Enum.map(&single_default_value/1)
    |> Enum.find(&(is_binary(&1) and &1 != ""))
  end

  defp single_default_value(_), do: nil

  defp iso_values_from_assigns(nil), do: []

  defp iso_values_from_assigns(value) when is_list(value), do: Enum.map(value, &to_string/1)

  defp iso_values_from_assigns(value) when is_binary(value) do
    case Corex.Json.decode(value) do
      {:ok, list} when is_list(list) ->
        Enum.map(list, &to_string/1)

      _ ->
        value
        |> String.split(",")
        |> Enum.map(&String.trim/1)
        |> Enum.reject(&(&1 == ""))
    end
  end

  defp iso_values_from_assigns(_), do: []

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  defp translation_json(assigns),
    do: Corex.Translation.dataset_json(Map.get(assigns, :translation))

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("date-picker", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-state" => "closed",
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("date-picker", :label, Map.put_new(assigns, :index, 0), %{
      "dir" => Map.get(assigns, :dir),
      "htmlFor" => zag_input_id(Map.get(assigns, :id), 0),
      "data-state" => "closed"
    })
  end

  def ignore_label(assigns) do
    assigns = Map.put_new(assigns, :index, 0)

    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "label"),
      to: Selectors.css_id(Spec.id("date-picker", :label, assigns))
    )
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("date-picker", :control, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec input(map() | map()) :: map()
  def input(assigns) do
    i = input_index(assigns)

    Connect.part("date-picker", :input, Map.put(assigns, :index, i), %{
      "data-index" => Integer.to_string(i),
      "dir" => Map.get(assigns, :dir)
    })
  end

  def ignore_input(assigns) do
    i = input_index(assigns)

    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "input"),
      to: Selectors.css_id(zag_input_id(Map.get(assigns, :id), i))
    )
  end

  @spec ignore_value_input(String.t()) :: Phoenix.LiveView.JS.t()
  def ignore_value_input(id) when is_binary(id) do
    JS.ignore_attributes(["value"], to: Selectors.css_id("#{id}-value"))
  end

  defp input_index(assigns) do
    Map.get(assigns, :index) || 0
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("date-picker", :trigger, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec positioner(map() | map()) :: map()
  def positioner(assigns) do
    positioning = positioner_positioning(assigns)

    Connect.part("date-picker", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "style" => positioner_initial_floating_style(positioning)
    })
  end

  defp positioner_positioning(%{positioning: p}) when not is_nil(p), do: p
  defp positioner_positioning(%{positioning: nil}), do: %Positioning{}
  defp positioner_positioning(m) when is_map(m), do: Map.get(m, :positioning) || %Positioning{}

  defp positioner_initial_floating_style(%Positioning{} = p) do
    parts =
      [
        "position: #{p.strategy}",
        "isolation: isolate",
        "top: 0px",
        "left: 0px",
        "transform: translate3d(0, -100vh, 0)",
        "pointer-events: none",
        "z-index: var(--z-index)"
      ]
      |> then(fn acc ->
        if p.same_width do
          acc ++ ["width: var(--reference-width)"]
        else
          acc ++ ["min-width: max-content"]
        end
      end)
      |> then(fn acc ->
        if p.fit_viewport do
          acc ++ ["max-width: var(--available-width)", "max-height: var(--available-height)"]
        else
          acc
        end
      end)

    Enum.join(parts, "; ") <> ";"
  end

  @spec content(map()) :: map()
  def content(assigns) do
    Connect.part("date-picker", :content, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "hidden" => true,
      "data-state" => "closed"
    })
  end

  @spec view_prev(%{id: String.t(), view: String.t(), dir: String.t()}) :: map()
  def view_prev(%{id: _id, view: view, dir: dir} = assigns) do
    Connect.part("date-picker", :previous_trigger, Map.put(assigns, :value, view), %{
      "type" => "button",
      "dir" => dir
    })
  end

  def ignore_view_prev(%{id: id, view: view}) do
    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "previousTrigger"),
      to: Selectors.css_id(zag_prev_id(id, view))
    )
  end

  @spec view_next(%{id: String.t(), view: String.t(), dir: String.t()}) :: map()
  def view_next(%{id: _id, view: view, dir: dir} = assigns) do
    Connect.part("date-picker", :next_trigger, Map.put(assigns, :value, view), %{
      "type" => "button",
      "dir" => dir
    })
  end

  def ignore_view_next(%{id: id, view: view}) do
    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "nextTrigger"),
      to: Selectors.css_id(zag_next_id(id, view))
    )
  end

  @spec view_trigger(%{id: String.t(), view: String.t(), dir: String.t()}) :: map()
  def view_trigger(%{id: _id, view: view, dir: dir} = assigns) do
    Connect.part("date-picker", :view_trigger, Map.put(assigns, :value, view), %{
      "type" => "button",
      "dir" => dir
    })
  end

  def ignore_view_trigger(%{id: id, view: view}) do
    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "viewTrigger"),
      to: Selectors.css_id(zag_view_trigger_id(id, view))
    )
  end

  @spec decade(map()) :: map()
  def decade(assigns) do
    Connect.part("date-picker", :decade, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  defp error_dom_id(id, index), do: "datepicker:#{id}:error:#{index}"

  @spec error(map()) :: map()
  def error(assigns) do
    Connect.part("date-picker", :error, assigns)
  end

  def ignore_error(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("date-picker", "root"),
      to: Selectors.css_id(error_dom_id(Map.get(assigns, :id), Map.get(assigns, :index)))
    )
  end
end
