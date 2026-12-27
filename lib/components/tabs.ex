defmodule Corex.Tabs do
  @moduledoc ~S'''
  Tabs for Phoenix LiveView. Behavior follows [Zag.js Tabs](https://zagjs.com/components/react/tabs).

  ## Anatomy

  ```heex
  <.tabs id="tabs-1"
    class="tabs"
    items={Corex.Content.new([
      [label: "Lorem", content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."],
      [label: "Duis", content: "Nullam eget vestibulum ligula, at interdum tellus."],
      [label: "Donec", content: "Congue molestie ipsum gravida a. Sed ac eros luctus."]
    ])}
  />
  ```

  Events, forms, API, and styling live in the [tabs guide](components/tabs.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, :api

  import Corex.Api.Doc

  alias Corex.Spec.Commands
  alias Corex.Tabs.Connect

  @doc """
  Renders a tabs component.

  You can use either:
  - The `:trigger` and `:content` slots for manual tab definition with full control
  - The `:items` attribute for programmatic tab generation from a list of content items

  Use `Corex.Content.new/1` to create items.

  When using `:trigger` and `:content` slots:
  - Each `:trigger` slot should have a `value` attribute to identify the tab
  - Each `:content` slot should have a matching `value` attribute
  - Triggers are rendered in the list, content panels are rendered outside the list
  """

  attr(:id, :string,
    required: false,
    doc: "The id of the tabs, useful for API to identify the tabs"
  )

  attr(:items, :list,
    default: nil,
    doc: "Items from `Corex.Content.new/1` (see `Corex.Content` for the full contract)"
  )

  attr(:compound, :boolean,
    default: false,
    doc:
      "Enable compound mode. Use with :let={ctx} and tabs_root, tabs_list, tabs_trigger, tabs_content, tabs_indicator once inside tabs_list."
  )

  attr(:value, :string,
    default: nil,
    doc: "The initial value or the value of the tabs, must be a string"
  )

  attr(:collapsible, :boolean, default: true, doc: "Whether the tabs is collapsible")

  attr(:multiple, :boolean,
    default: true,
    doc: "Whether the tabs allows multiple items to be selected"
  )

  attr(:orientation, :string,
    default: "horizontal",
    values: ["horizontal", "vertical"],
    doc: "The orientation of the tabs"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the tabs. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:indicator, :boolean,
    default: true,
    doc: "Whether to show an indicator on the trigger list"
  )

  attr(:on_value_change, :string,
    default: nil,
    doc: "The server event name when the value change"
  )

  attr(:on_value_change_client, :string,
    default: nil,
    doc: "The client event name when the value change"
  )

  attr(:on_focus_change, :string,
    default: nil,
    doc: "The server event name when the focus change"
  )

  attr(:on_focus_change_client, :string,
    default: nil,
    doc: "The client event name when the focus change"
  )

  attr(:rest, :global)

  slot(:inner_block,
    required: false,
    doc: """
    Compound mode inner content. Use with the `compound` attribute and `:let={ctx}`.
    `ctx` is a map with keys: `id`, `values`, `orientation`, `dir`.
    """
  )

  slot :trigger,
    required: false,
    doc:
      "Optional slot for custom trigger rendering. When provided with content, replaces default item rendering. Use :let={item} to access the item." do
    attr(:value, :string, required: false)
    attr(:class, :string, required: false)
  end

  slot :content,
    required: false,
    doc:
      "Optional slot for custom content rendering. When provided with trigger, replaces default item rendering. Use :let={item} to access the item." do
    attr(:class, :string, required: false)
    attr(:value, :string, required: false)
  end

  def tabs(assigns) do
    values = if is_binary(assigns[:value]), do: [assigns.value], else: []

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (tabs)")
      |> assign(:values, values)
      |> tabs_assign_panels()

    ctx = %{
      id: assigns.id,
      values: values,
      orientation: assigns.orientation,
      dir: assigns.dir
    }

    assigns = assign(assigns, :ctx, ctx)

    ~H"""
    <div id={@id} phx-hook="Tabs" {Corex.Hook.loading()}{@rest}
    {Connect.props(%{
      id: @id,
      value: @value,
      collapsible: @collapsible,
      multiple: @multiple,
      orientation: @orientation,
      dir: @dir,
      on_value_change: @on_value_change,
      on_value_change_client: @on_value_change_client,
      on_focus_change: @on_focus_change,
      on_focus_change_client: @on_focus_change_client
    })}>
      {if @compound do
        render_slot(@inner_block, @ctx)
      end}
      <div :if={not @compound}
        {Connect.root(%{id: @id, orientation: @orientation, dir: @dir})}
      >
        <div
          {Connect.list(%{id: @id, orientation: @orientation, dir: @dir})}
        >
          <button
            :for={panel <- @panels}
            class={tabs_panel_class(panel, :trigger_slot)}
            {Connect.trigger(tabs_panel_trigger(panel, @id, @values, @orientation, @dir))}
          >
            {cond do
              panel.source == :slots -> render_slot(panel.trigger_slot)
              @trigger != [] -> render_slot(@trigger, %{label: panel.item_entry.label, meta: panel.item_entry.meta || %{}})
              true -> panel.item_entry.label
            end}
          </button>
        </div>
        <span
          :if={@indicator}
          {Connect.indicator(%{
            id: @id,
            values: @values,
            orientation: @orientation,
            dir: @dir
          })}
        ></span>

        <div
          :for={panel <- @panels}
          class={tabs_panel_class(panel, :content_slot)}
          {Connect.content(tabs_panel_content(panel, @id, @values, @orientation, @dir))}
        >
          {cond do
            panel.source == :slots -> render_slot(panel.content_slot)
            @content != [] -> render_slot(@content, %{content: panel.item_entry.content, meta: panel.item_entry.meta || %{}})
            is_binary(panel.item_entry.content) -> tabs_text_content(%{text: panel.item_entry.content})
            true -> panel.item_entry.content
          end}
        </div>
      </div>
    </div>
    """
  end

  defp tabs_assign_panels(assigns) do
    panels =
      cond do
        assigns.compound ->
          []

        is_list(assigns.items) and assigns.items != [] ->
          _ = Corex.Content.assert_content_items!(assigns, "Tabs", required: false)

          assigns.items
          |> Enum.with_index()
          |> Enum.map(fn {entry, index} ->
            %{
              source: :items,
              value: entry.value || "item-#{index}",
              disabled: entry.disabled,
              item_entry: entry
            }
          end)

        is_nil(assigns.items) and (assigns.trigger != [] or assigns.content != []) ->
          Corex.Slot.resolve_panels!(
            %{trigger: assigns.trigger, content: assigns.content},
            required: [:trigger, :content],
            component: "Tabs"
          )
          |> Enum.map(fn p ->
            %{
              source: :slots,
              value: p.value,
              disabled: p.disabled,
              trigger_slot: p.trigger,
              content_slot: p.content
            }
          end)

        true ->
          []
      end

    assign(assigns, :panels, panels)
  end

  defp tabs_panel_class(%{source: :items, item_entry: e}, _slot_key), do: Map.get(e, :class, nil)

  defp tabs_panel_class(%{source: :slots} = panel, slot_key),
    do: Map.get(panel[slot_key], :class, nil)

  attr(:text, :string, required: true)

  defp tabs_text_content(assigns) do
    ~H"""
    <p>{@text}</p>
    """
  end

  defp tabs_panel_trigger(panel, id, values, orientation, dir) do
    %{
      id: id,
      value: panel.value,
      disabled: panel.disabled,
      values: values,
      orientation: orientation,
      dir: dir,
      data: %{}
    }
  end

  defp tabs_panel_content(panel, id, values, orientation, dir) do
    %{
      id: id,
      value: panel.value,
      disabled: panel.disabled,
      values: values,
      orientation: orientation,
      dir: dir,
      data: %{}
    }
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def tabs_root(assigns) do
    root = %{
      id: assigns.ctx.id,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir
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

  def tabs_list(assigns) do
    list = %{
      id: assigns.ctx.id,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir
    }

    assigns = assign(assigns, :list, list)

    ~H"""
    <div {Connect.list(@list)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:value, :string, required: true)
  attr(:disabled, :boolean, default: false)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def tabs_trigger(assigns) do
    trigger = %{
      id: assigns.ctx.id,
      value: assigns.value,
      disabled: assigns.disabled,
      values: assigns.ctx.values,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir,
      data: %{}
    }

    assigns = assign(assigns, :trigger, trigger)

    ~H"""
    <button
      type="button"
      {Connect.trigger(@trigger)}
      {@rest}
    >
      {render_slot(@inner_block)}
    </button>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def tabs_indicator(assigns) do
    indicator = %{
      id: assigns.ctx.id,
      values: assigns.ctx.values,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir
    }

    assigns = assign(assigns, :indicator, indicator)

    ~H"""
    <span {Connect.indicator(@indicator)} {@rest}>
      {render_slot(@inner_block)}
    </span>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:value, :string, required: true)
  attr(:disabled, :boolean, default: false)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def tabs_content(assigns) do
    content = %{
      id: assigns.ctx.id,
      value: assigns.value,
      disabled: assigns.disabled,
      values: assigns.ctx.values,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir,
      data: %{}
    }

    assigns = assign(assigns, :content, content)

    ~H"""
    <div {Connect.content(@content)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :component
  @doc """
  Renders a loading skeleton for the tabs component.
  """
  attr(:count, :integer, default: 3)
  attr(:rest, :global)

  slot :trigger do
    attr(:class, :string, required: false)
  end

  slot :indicator do
    attr(:class, :string, required: false)
  end

  slot :content do
    attr(:class, :string, required: false)
  end

  def tabs_skeleton(assigns) do
    ~H"""
    <div {@rest}>
    <div data-tabs-root data-loading>
    <div :for={item <- 1..@count} data-tabs-item>
      <div data-tabs-item-trigger>
      <span data-tabs-item-text>
      {render_slot(@trigger)}
      </span>
      <span data-tabs-item-indicator>
      {render_slot(@indicator)}
      </span>
      </div>
      </div>
    </div>
    </div>
    """
  end

  api_doc(
    "Set the active tab from a control (`phx-click`). `value` is the tab item value (same as items' `value`)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(tabs_id, value) when is_binary(tabs_id) do
    Commands.dispatch(tabs_id, "tabs", :set_value, %{
      value: coerce_string_value(value, "Corex.Tabs.set_value/2")
    })
  end

  api_doc("Set the active tab from `handle_event`.")

  def set_value(socket, tabs_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(tabs_id) do
    Commands.push(socket, "tabs", :set_value, %{
      tabs_id: tabs_id,
      value: coerce_string_value(value, "Corex.Tabs.set_value/2")
    })
  end
end
