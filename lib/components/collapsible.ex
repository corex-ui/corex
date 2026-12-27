defmodule Corex.Collapsible do
  @moduledoc ~S'''
  Collapsible panel for Phoenix LiveView. Behavior follows [Zag.js Collapsible](https://zagjs.com/components/react/collapsible).

  ## Anatomy

  ```heex
  <.collapsible id="collapsible-1" class="collapsible">
    <:trigger>Toggle</:trigger>
    <:content>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </:content>
  </.collapsible>
  ```

  Events, forms, API, and styling live in the [collapsible guide](components/collapsible.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.Collapsible.Connect
  alias Corex.Spec.Commands

  @doc """
  Renders a collapsible component.

  Requires `:trigger` and `:content` slots. Optional **`:closed`** and **`:opened`** slots add visual surfaces after the trigger label (Connect `data-part` only, no Zag props). Use `:let={collapsible}` on slots to access `collapsible.open` and `collapsible.disabled`.
  """

  attr(:id, :string,
    required: false,
    doc: "The id of the collapsible, useful for API to identify the collapsible"
  )

  attr(:open, :boolean,
    default: nil,
    doc: "The initial open state or the open state"
  )

  attr(:disabled, :boolean,
    default: false,
    doc: "Whether the collapsible is disabled"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the collapsible. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation for CSS."
  )

  attr(:on_open_change, :string,
    default: nil,
    doc: "The server event name when the open state changes"
  )

  attr(:on_open_change_client, :string,
    default: nil,
    doc: "The client event name when the open state changes"
  )

  attr(:rest, :global)

  slot(:inner_block,
    required: false,
    doc: "Compound content. Use with `compound` and :let={ctx}."
  )

  slot :trigger,
    required: true,
    doc: "Trigger button content. Use :let={collapsible} to access open and disabled state." do
    attr(:class, :string, required: false)
  end

  slot :content,
    required: true,
    doc: "Expandable content. Use :let={collapsible} to access open and disabled state." do
    attr(:class, :string, required: false)
  end

  slot :closed,
    required: false,
    doc:
      "Optional surface after the trigger, visible when closed (or use with `:opened` to swap content by state)." do
    attr(:class, :string, required: false)
  end

  slot :opened,
    required: false,
    doc:
      "Optional surface after the trigger, visible when open (use with `:closed` to swap content by state)." do
    attr(:class, :string, required: false)
  end

  attr(:compound, :boolean,
    default: false,
    doc:
      "Enable compound mode. Use with :let={ctx} and collapsible_root / collapsible_trigger / collapsible_content."
  )

  def collapsible(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (collapsible)")
      |> assign(:slot_assigns, %{open: assigns.open, disabled: assigns.disabled})

    ctx = %{
      id: assigns.id,
      dir: assigns.dir,
      open: assigns.open,
      disabled: assigns.disabled,
      orientation: assigns.orientation
    }

    closed_part = %{
      id: assigns.id,
      dir: assigns.dir,
      disabled: assigns.disabled,
      orientation: assigns.orientation
    }

    opened_part = %{
      id: assigns.id,
      dir: assigns.dir,
      disabled: assigns.disabled,
      orientation: assigns.orientation
    }

    assigns =
      assigns
      |> assign(:ctx, ctx)
      |> assign(:closed_part, closed_part)
      |> assign(:opened_part, opened_part)

    ~H"""
    <div
      id={@id}
      phx-hook="Collapsible"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        open: @open,
        disabled: @disabled,
        dir: @dir,
        orientation: @orientation,
        on_open_change: @on_open_change,
        on_open_change_client: @on_open_change_client
      })}
    >
      {if @compound, do: render_slot(@inner_block, @ctx)}
      <div
        :if={not @compound}
        {Connect.root(%{id: @id, dir: @dir, open: @open, orientation: @orientation})}
      >
        <button {Connect.trigger(%{id: @id, dir: @dir, open: @open, disabled: @disabled, orientation: @orientation})}>
          {render_slot(@trigger, @slot_assigns)}
          <span
            :if={@closed != []}
            {Connect.closed_part(@closed_part)}
            class={@closed |> List.first() |> Map.get(:class)}
          >
            {render_slot(@closed, @slot_assigns)}
          </span>
          <span
            :if={@opened != []}
            {Connect.opened_part(@opened_part)}
            class={@opened |> List.first() |> Map.get(:class)}
          >
            {render_slot(@opened, @slot_assigns)}
          </span>
        </button>
        <div {Connect.content(%{id: @id, dir: @dir, open: @open, disabled: @disabled, orientation: @orientation})}>
          {render_slot(@content, @slot_assigns)}
        </div>
      </div>
    </div>
    """
  end

  @doc type: :compound
  @doc "Renders the collapsible root in compound mode."
  attr(:ctx, :map, required: true, doc: "The context map yielded by the parent collapsible.")
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def collapsible_root(assigns) do
    ~H"""
    <div
      {Connect.root(%{
        id: @ctx.id,
        dir: @ctx.dir,
        open: @ctx.open,
        orientation: @ctx.orientation
      })}
      {@rest}
    >
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  @doc "Renders the collapsible trigger in compound mode."
  attr(:ctx, :map, required: true, doc: "The context map yielded by the parent collapsible.")
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def collapsible_trigger(assigns) do
    ~H"""
    <button
      {Connect.trigger(%{
        id: @ctx.id,
        dir: @ctx.dir,
        open: @ctx.open,
        disabled: @ctx.disabled,
        orientation: @ctx.orientation
      })}
      {@rest}
    >
      {render_slot(@inner_block)}
    </button>
    """
  end

  @doc type: :compound
  @doc "Renders the collapsible content in compound mode."
  attr(:ctx, :map, required: true, doc: "The context map yielded by the parent collapsible.")
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def collapsible_content(assigns) do
    ~H"""
    <div
      {Connect.content(%{
        id: @ctx.id,
        dir: @ctx.dir,
        open: @ctx.open,
        disabled: @ctx.disabled,
        orientation: @ctx.orientation
      })}
      {@rest}
    >
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :component
  @doc """
  Renders a loading skeleton for the collapsible component.
  """

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "Same as collapsible: logical direction for the skeleton root."
  )

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Same as collapsible: layout orientation for CSS."
  )

  attr(:rest, :global)

  def collapsible_skeleton(assigns) do
    ~H"""
    <div data-dir={@dir} data-orientation={@orientation} {@rest}>
      <div
        data-collapsible-root
        data-loading
        dir={@dir}
        data-orientation={@orientation}
      >
        <button
          type="button"
          data-collapsible-trigger
          aria-hidden="true"
          tabindex="-1"
        >
        </button>
      </div>
    </div>
    """
  end

  api_doc("Set expanded or collapsed state from a control (`phx-click`).")

  @spec set_open(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_open(collapsible_id, open) when is_binary(collapsible_id) and is_boolean(open) do
    Commands.dispatch(collapsible_id, "collapsible", :set_open, %{open: open})
  end

  api_doc("Set open state from `handle_event`.")

  def set_open(socket, collapsible_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(collapsible_id) and
             is_boolean(open) do
    Commands.push(socket, "collapsible", :set_open, %{
      id: collapsible_id,
      open: open
    })
  end
end
