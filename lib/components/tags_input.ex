defmodule Corex.TagsInput do
  @moduledoc ~S'''
  Tags input for Phoenix LiveView forms. Behavior follows [Zag.js Tags Input](https://zagjs.com/components/react/tags-input).

  ## Anatomy

  ```heex
  <.tags_input class="tags-input" value={["alpha", "beta"]}>
    <:close><.heroicon name="hero-x-mark" /></:close>
  </.tags_input>
  ```

  Events, forms, API, and styling live in the [tags_input guide](components/tags_input.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, :api

  import Corex.Api.Doc

  import Corex.Component, only: [form_control_attrs: 1]

  alias Corex.Selectors

  alias Corex.TagsInput.Connect

  alias Corex.TagsInput.Translation, as: TagsInputTranslation

  alias Phoenix.HTML.Form

  alias Phoenix.LiveView

  alias Corex.Spec.Commands
  alias Phoenix.LiveView.JS

  form_control_attrs(
    except: [:controlled],
    docs: [
      field:
        "Form field; sets id, name, form, value from the field value, and errors when used_input?/1"
    ]
  )

  attr(:value, :list,
    default: nil,
    doc: "Initial list of tag strings; JSON-encoded for the hook"
  )

  attr(:errors, :list, default: [], doc: "Error messages when not using field=")

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "When nil, derived from document"
  )

  attr(:max, :integer, default: nil, doc: "Maximum number of tags")

  attr(:delimiter, :string,
    default: nil,
    doc:
      "Delimiter for splitting typed or pasted text into new tags in the UI (default comma). Form submission always uses name[] list params when field or name is set."
  )

  attr(:blur_behavior, :string,
    default: nil,
    values: [nil, "add", "clear"],
    doc: "Blur behavior for pending input text"
  )

  attr(:add_on_paste, :boolean, default: false)
  attr(:allow_duplicates, :boolean, default: false)
  attr(:allow_overflow, :boolean, default: false)
  attr(:editable, :boolean, default: nil)
  attr(:auto_focus, :boolean, default: false)
  attr(:placeholder, :string, default: nil)

  attr(:translation, TagsInputTranslation,
    default: %TagsInputTranslation{},
    doc: "Translatable strings for placeholder and Zag delete/edit labels."
  )

  attr(:on_value_change, :string, default: nil)
  attr(:on_value_change_client, :string, default: nil)
  attr(:on_input_value_change, :string, default: nil)
  attr(:on_input_value_change_client, :string, default: nil)
  attr(:on_highlight_change, :string, default: nil)
  attr(:on_highlight_change_client, :string, default: nil)

  attr(:on_value_invalid, :string,
    default: nil,
    doc:
      "LiveView event name for Zag onValueInvalid; push_event payload %{\"id\" => id, \"reason\" => \"rangeOverflow\" | \"invalidTag\"}. See moduledoc section on on_value_invalid."
  )

  attr(:on_value_invalid_client, :string,
    default: nil,
    doc:
      "DOM event name on the hook root for Zag onValueInvalid; detail %{id, reason} with reason rangeOverflow or invalidTag. See moduledoc section on on_value_invalid."
  )

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot(:close, required: true, doc: "Content for each delete trigger")

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def tags_input(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    value = Form.input_value(field.form, field.field)
    tags = tags_from_field_value(value)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, tags)
    |> tags_input_render(true, Phoenix.Component.used_input?(field))
  end

  def tags_input(assigns) do
    tags_input_render(assigns, false, false)
  end

  defp tags_input_render(assigns, form_field, field_used) do
    assigns = prepare_tags_input(assigns, form_field, field_used)

    ~H"""
    <div
      id={@id}
      phx-hook="TagsInput"
      {Corex.Hook.loading()}
      {@rest}
      {@connect_props}
    >
      <div
        {Connect.root(%{id: @id, dir: @dir, read_only: @read_only})}
      >
        <div
          :if={@submit_name}
          data-tags-input-array-inputs
          id={"tags-input:#{@id}:array-inputs"}
        >
          <input
            :for={{tag, index} <- Enum.with_index(@value_list)}
            type="hidden"
            id={"tags-input:#{@id}:array-input-#{index}"}
            data-tags-input-array-input
            name={@submit_name}
            value={tag}
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("tags-input:#{@id}:array-input-#{index}")
              )
            }
          />
          <input
            :if={@value_list == []}
            type="hidden"
            id={"tags-input:#{@id}:array-input-empty"}
            data-tags-input-array-input
            data-empty
            name={@empty_array_name}
            value=""
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("tags-input:#{@id}:array-input-empty")
              )
            }
          />
        </div>
        <label
          :if={@label != []}
          class={Map.get(Enum.at(@label, 0), :class)}
          {Connect.label(%{id: @id, dir: @dir})}
        >
          {render_slot(@label)}
        </label>
        <div {Connect.control(%{id: @id, dir: @dir})}>
            <span
              :for={{tag, index} <- Enum.with_index(@value_list)}
              phx-mounted={
                Connect.ignore_ssr_item(%{
                  root_id: @id,
                  dir: @dir,
                  value: tag,
                  index: index,
                  disabled: @disabled
                })
              }
              {Connect.ssr_item(%{
                root_id: @id,
                dir: @dir,
                value: tag,
                index: index,
                disabled: @disabled
              })}
            >
              <div
                phx-mounted={
                  Connect.ignore_ssr_item_preview(%{
                    root_id: @id,
                    dir: @dir,
                    value: tag,
                    index: index,
                    disabled: @disabled
                  })
                }
                {Connect.ssr_item_preview(%{
                  root_id: @id,
                  dir: @dir,
                  value: tag,
                  index: index,
                  disabled: @disabled
                })}
              >
                <span
                  phx-mounted={
                    Connect.ignore_ssr_item_text(%{root_id: @id, index: index})
                  }
                  {Connect.ssr_item_text(%{root_id: @id, index: index})}
                >{tag}</span>
                <button
                  phx-update="ignore"
                  phx-mounted={
                    Connect.ignore_ssr_item_remove_trigger(%{
                      root_id: @id,
                      dir: @dir,
                      value: tag,
                      index: index,
                      disabled: @disabled
                    })
                  }
                  {Connect.ssr_item_remove_trigger(%{
                    root_id: @id,
                    dir: @dir,
                    value: tag,
                    index: index,
                    disabled: @disabled,
                    aria_label:
                      TagsInputTranslation.format_tag(
                        @translation.delete_tag_trigger_label,
                        tag
                      )
                  })}
                >
                  {render_slot(@close)}
                </button>
              </div>
              <input
                phx-mounted={
                  Connect.ignore_ssr_item_input(%{
                    root_id: @id,
                    dir: @dir,
                    value: tag,
                    index: index,
                    disabled: @disabled
                  })
                }
                {Connect.ssr_item_input(%{
                  root_id: @id,
                  dir: @dir,
                  value: tag,
                  index: index,
                  disabled: @disabled,
                  aria_label:
                    TagsInputTranslation.format_tag(@translation.tag_edited, tag)
                })}
              />
            </span>
            <input
              {Connect.input(%{id: @id, dir: @dir, placeholder: @placeholder_resolved})}
            />
        </div>
        <input
          :if={@name}
          {Connect.hidden_input(%{id: @id})}
        />
      </div>
      <Corex.Component.Errors.field_errors scope="tags-input" errors={@errors} error={@error} />
      <div
        id={"tags-input:#{@id}:templates"}
        style="display: none;"
        data-templates="tags-input"
        phx-update="ignore"
      >
        <span
          data-tags-input-item
          data-template="true"
          data-value=""
        >
          <div data-tags-input-item-preview>
            <span data-tags-input-item-text></span>
            <button type="button" data-tags-input-item-remove-trigger>
              {render_slot(@close)}
            </button>
          </div>
          <input data-tags-input-item-input />
        </span>
      </div>
    </div>
    """
  end

  defp prepare_tags_input(assigns, form_field, field_used) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (tags-input)")
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:value_list, coerce_string_list(assigns.value))
      |> normalize_tags_input_translation()
      |> Corex.FormField.assign_list_submit()

    connect_props =
      Connect.props(%{
        id: assigns.id,
        form_field: form_field,
        field_used: field_used,
        value: assigns.value,
        disabled: assigns.disabled,
        read_only: assigns.read_only,
        invalid: assigns.invalid,
        required: assigns.required,
        name: assigns.name,
        form: assigns.form,
        dir: assigns.dir,
        max: assigns.max,
        delimiter: assigns.delimiter,
        blur_behavior: assigns.blur_behavior,
        add_on_paste: assigns.add_on_paste,
        allow_duplicates: assigns.allow_duplicates,
        allow_overflow: assigns.allow_overflow,
        editable: assigns.editable,
        auto_focus: assigns.auto_focus,
        on_value_change: assigns.on_value_change,
        on_value_change_client: assigns.on_value_change_client,
        on_input_value_change: assigns.on_input_value_change,
        on_input_value_change_client: assigns.on_input_value_change_client,
        on_highlight_change: assigns.on_highlight_change,
        on_highlight_change_client: assigns.on_highlight_change_client,
        on_value_invalid: assigns.on_value_invalid,
        on_value_invalid_client: assigns.on_value_invalid_client,
        translation: assigns.translation,
        submit_name: assigns.submit_name
      })

    assign(assigns,
      connect_props: connect_props,
      empty_array_name: empty_array_name(field_used, assigns.submit_name)
    )
  end

  defp empty_array_name(_field_used, submit_name), do: submit_name

  api_doc(
    "Replace all tags from `phx-click`. Dispatches `corex:tags-input:set-value` with `detail.value` as a string list."
  )

  @spec set_value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(tags_input_id, value) when is_binary(tags_input_id) and is_list(value) do
    v = Corex.Value.coerce_string_list(value, "Corex.TagsInput.set_value/2")

    Commands.dispatch(tags_input_id, "tags-input", :set_value, %{value: v})
  end

  api_doc("Replace all tags from `handle_event` (`tags_input_set_value`).")

  def set_value(socket, tags_input_id, value)
      when is_struct(socket, LiveView.Socket) and is_binary(tags_input_id) and is_list(value) do
    v = Corex.Value.coerce_string_list(value, "Corex.TagsInput.set_value/2")

    Commands.push(socket, "tags-input", :set_value, %{
      id: tags_input_id,
      value: v
    })
  end

  api_doc("Clear tags from `phx-click`. Dispatches `corex:tags-input:clear-value`.")

  @spec clear_value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear_value(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear_value(tags_input_id) when is_binary(tags_input_id) do
    Commands.dispatch(tags_input_id, "tags-input", :clear_value, %{})
  end

  api_doc("Clear tags from `handle_event` (`tags_input_clear_value`).")

  def clear_value(socket, tags_input_id)
      when is_struct(socket, LiveView.Socket) and is_binary(tags_input_id) do
    Commands.push(socket, "tags-input", :clear_value, %{id: tags_input_id})
  end

  api_doc(
    "Append one tag from `phx-click`. Dispatches `corex:tags-input:add-value` with `detail.value`."
  )

  @spec add_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec add_value(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def add_value(tags_input_id, value)
      when is_binary(tags_input_id) and is_binary(value) and value != "" do
    Commands.dispatch(tags_input_id, "tags-input", :add_value, %{value: value})
  end

  api_doc("Append one tag from `handle_event` (`tags_input_add_value`).")

  def add_value(socket, tags_input_id, value)
      when is_struct(socket, LiveView.Socket) and is_binary(tags_input_id) and is_binary(value) and
             value != "" do
    Commands.push(socket, "tags-input", :add_value, %{id: tags_input_id, value: value})
  end

  api_doc(
    "Remove one tag from `phx-click`. Dispatches `corex:tags-input:remove-value` with `detail.value`."
  )

  @spec remove_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec remove_value(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def remove_value(tags_input_id, value)
      when is_binary(tags_input_id) and is_binary(value) and value != "" do
    Commands.dispatch(tags_input_id, "tags-input", :remove_value, %{value: value})
  end

  api_doc("Remove one tag from `handle_event` (`tags_input_remove_value`).")

  def remove_value(socket, tags_input_id, value)
      when is_struct(socket, LiveView.Socket) and is_binary(tags_input_id) and is_binary(value) and
             value != "" do
    Commands.push(socket, "tags-input", :remove_value, %{
      id: tags_input_id,
      value: value
    })
  end

  defp tags_from_field_value(tags) when is_list(tags), do: Enum.map(tags, &to_string/1)
  defp tags_from_field_value(_), do: []

  defp normalize_tags_input_translation(assigns) do
    merged = TagsInputTranslation.resolve(assigns.translation)

    placeholder_resolved =
      case Map.get(assigns, :placeholder) do
        nil -> merged.placeholder
        "" -> merged.placeholder
        p when is_binary(p) -> p
      end

    assigns
    |> assign(:translation, merged)
    |> assign(:placeholder_resolved, placeholder_resolved)
  end
end
