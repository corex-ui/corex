defmodule Corex.NativeInput do
  @moduledoc ~S'''
  Unified native input component based on  [Phoenix Core Components](https://hexdocs.pm/phoenix/components.html#corecomponents)
  Used for text, textarea, date, datetime-local, time, month, week, email, url, tel, search, color, number, password, checkbox, radio, and select.
  Optional icon slot and shared styling via `data-native-input-*`.
  Uses the same part attributes as Corex components (`data-native-input-root`, label, control, input, error).

  The icon slot is ignored for textarea, date/time types, color, number, checkbox, radio, and select.

  For text, email, url, tel, search, and password the icon slot is shown when provided.

  ## Anatomy

  ```heex
  <.native_input id="user-name" type="text" name="user[name]" class="native-input">
    <:label>Name</:label>
  </.native_input>
  ```

  Events, forms, API, and styling live in the [native_input guide](components/native_input.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form
  alias Phoenix.HTML.Form

  @types ~W(text textarea date datetime-local time month week email url tel search color number password checkbox radio select)

  attr(:type, :string, required: true, values: @types)

  form_control_attrs(
    except: [:form, :controlled, :disabled, :required],
    docs: [
      field: "A form field struct from the form, e.g. @form[:email]",
      read_only: "Read-only state; also sets HTML readonly on the input"
    ]
  )

  attr(:value, :any)
  attr(:errors, :list, default: [], doc: "List of error messages to display")
  attr(:class, :any, default: nil)
  attr(:prompt, :string, default: nil, doc: "Prompt for select inputs")

  attr(:options, :list,
    default: nil,
    doc: "Options for select and radio. Same format as options_for_select."
  )

  attr(:multiple, :boolean, default: false, doc: "Multiple flag for select inputs")
  attr(:checked, :boolean, doc: "Checked flag for checkbox. Defaults from value.")

  attr(:rest, :global,
    include:
      ~W(autocomplete disabled maxlength minlength pattern placeholder readonly required cols rows list form min max step accept) ++
        ~W(phx-change phx-blur phx-focus phx-target phx-debounce phx-throttle)
  )

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :icon,
    required: false,
    doc:
      "Optional. Ignored for textarea, date, datetime-local, time, month, week, color, number, checkbox, radio, select." do
    attr(:class, :string, required: false)
  end

  slot(:error, required: false) do
    attr(:class, :string, required: false)
  end

  def native_input(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    name = if assigns.multiple, do: field.name <> "[]", else: field.name

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(id: assigns[:id] || field.id)
    |> assign(:name, name)
    |> assign_new(:value, fn -> field.value end)
    |> assign_read_only()
    |> native_input()
  end

  @types_ignoring_icon ~W(textarea date datetime-local time month week color number checkbox radio select)

  def native_input(%{type: "checkbox"} = assigns) do
    assigns =
      assigns
      |> assign_read_only()
      |> Corex.FormField.require_id!("Corex component (native-input)")
      |> assign_new(:checked, fn ->
        Form.normalize_value("checkbox", assigns[:value])
      end)

    ~H"""
    <div id={@id} class={@class} data-native-input-root data-invalid={@invalid && ""} data-readonly={@read_only && ""}>
      <div data-native-input-control>
        <input
          type="hidden"
          name={@name}
          value="false"
          disabled={@rest[:disabled]}
        />
        <label data-native-input-label for={"#{@id}-input"}>
          <input
            type="checkbox"
            id={"#{@id}-input"}
            name={@name}
            value="true"
            checked={@checked}
            data-native-input-input
            data-invalid={@invalid && ""}
            {@rest}
          />
          <span :for={label <- @label} >{render_slot(label)}</span>
        </label>
      </div>
      <div :for={msg <- @errors} class={error_wrapper_class(@error)} data-native-input-error>
        <%= if @error != [] do %>
          {render_slot(@error, msg)}
        <% else %>
          {msg}
        <% end %>
      </div>
    </div>
    """
  end

  def native_input(%{type: "select"} = assigns) do
    assigns =
      assigns
      |> assign_read_only()
      |> Corex.FormField.require_id!("Corex component (native-input)")
      |> assign_new(:value, fn -> nil end)

    ~H"""
    <div id={@id} class={@class} data-native-input-root data-invalid={@invalid && ""} data-readonly={@read_only && ""}>
      <label :for={label <- @label} data-native-input-label for={"#{@id}-input"}>
        {render_slot(label)}
      </label>
      <div data-native-input-control>
        <select
          id={"#{@id}-input"}
          name={@name}
          multiple={@multiple}
          data-native-input-input
          data-invalid={@invalid && ""}
          {@rest}
        >
          <option :if={@prompt} value="">{@prompt}</option>
          {Phoenix.HTML.Form.options_for_select(@options || [], @value)}
        </select>
      </div>
      <div :for={msg <- @errors} class={error_wrapper_class(@error)} data-native-input-error>
        <%= if @error != [] do %>
          {render_slot(@error, msg)}
        <% else %>
          {msg}
        <% end %>
      </div>
    </div>
    """
  end

  def native_input(%{type: "radio"} = assigns) do
    assigns =
      assigns
      |> assign_read_only()
      |> Corex.FormField.require_id!("Corex component (native-input)")
      |> assign_new(:value, fn -> nil end)
      |> assign(:options, assigns[:options] || [])

    ~H"""
    <div id={@id} class={@class} data-native-input-root data-invalid={@invalid && ""} data-readonly={@read_only && ""}>
    <label :for={label <- @label} data-native-input-label>
    {render_slot(label)}
      </label>
      <div data-native-input-control data-has-items>
        <div :for={{opt_label, opt_value} <- @options} data-native-input-item>
          <input
            type="radio"
            id={"#{@id}-input-#{opt_value}"}
            name={@name}
            value={opt_value}
            checked={to_string(@value || "") == to_string(opt_value)}
            data-native-input-input
            data-invalid={@invalid && ""}
            {@rest}
          />
          <label for={"#{@id}-input-#{opt_value}"} data-invalid={@invalid && ""}>{opt_label}</label>
        </div>
      </div>
      <div :for={msg <- @errors} class={error_wrapper_class(@error)} data-native-input-error>
        <%= if @error != [] do %>
          {render_slot(@error, msg)}
        <% else %>
          {msg}
        <% end %>
      </div>
    </div>
    """
  end

  def native_input(assigns) do
    assigns =
      assigns
      |> assign_read_only()
      |> Corex.FormField.require_id!("Corex component (native-input)")
      |> assign_new(:value, fn -> nil end)
      |> assign(:show_icon, show_icon?(assigns))

    ~H"""
    <div id={@id} class={@class} data-no-icon={if @show_icon, do: nil, else: ""} data-invalid={@invalid && ""}>
      <div data-native-input-root data-readonly={@read_only && ""}>
        <label :for={label <- @label} class={Map.get(label, :class, nil)} data-native-input-label for={"#{@id}-input"}>
          {render_slot(label)}
        </label>
        <div data-native-input-control>
          <span :if={@show_icon} :for={icon <- @icon} class={Map.get(icon, :class, nil)} data-native-input-icon>
            {render_slot(icon)}
          </span>
          <textarea
            :if={@type == "textarea"}
            id={"#{@id}-input"}
            name={@name}
            data-native-input-input
            data-invalid={@invalid && ""}
            {@rest}
          >{Phoenix.HTML.Form.normalize_value("textarea", @value)}</textarea>
          <input
            :if={@type != "textarea"}
            type={@type}
            id={"#{@id}-input"}
            name={@name}
            value={Phoenix.HTML.Form.normalize_value(@type, @value)}
            data-native-input-input
            data-invalid={@invalid && ""}
            {@rest}
          />
        </div>
      </div>
      <div :for={msg <- @errors} class={error_wrapper_class(@error)} data-native-input-error>
        <%= if @error != [] do %>
          {render_slot(@error, msg)}
        <% else %>
          {msg}
        <% end %>
      </div>
    </div>
    """
  end

  defp assign_read_only(assigns) do
    read_only =
      assigns[:read_only] == true ||
        assigns.rest[:readonly] == true ||
        assigns.rest[:readonly] == "readonly"

    rest =
      if read_only do
        Map.put(assigns.rest, :readonly, true)
      else
        assigns.rest
      end

    assign(assigns, read_only: read_only, rest: rest)
  end

  defp error_wrapper_class(error_slot) do
    case List.first(List.wrap(error_slot)) do
      m when is_map(m) ->
        m
        |> Map.new(fn {k, v} -> {to_string(k), v} end)
        |> Map.get("class")

      _ ->
        nil
    end
  end

  defp show_icon?(%{type: type, icon: icon}) do
    icon != [] and type not in @types_ignoring_icon
  end
end
