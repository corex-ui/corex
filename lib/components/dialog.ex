defmodule Corex.Dialog do
  @moduledoc ~S'''
  Modal dialog for Phoenix LiveView. Behavior follows [Zag.js Dialog](https://zagjs.com/components/react/dialog).

  ## Anatomy

  ```heex
  <.dialog id="dialog-1" class="dialog">
    <:trigger>Open</:trigger>
    <:content>
      <p>Minimal content.</p>
    </:content>
    <:close_trigger>
      <.heroicon name="hero-x-mark" class="icon" />
    </:close_trigger>
  </.dialog>
  ```

  Events, forms, API, and styling live in the [dialog guide](components/dialog.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.Dialog.Connect
  alias Corex.Dialog.Translation
  alias Corex.Spec.Commands

  @doc """
  Renders a dialog component.
  """

  attr(:id, :string,
    required: false,
    doc: "The id of the dialog, useful for API to identify the dialog"
  )

  attr(:open, :boolean,
    default: nil,
    doc: "The initial open state or the open state"
  )

  attr(:modal, :boolean,
    default: false,
    doc: "Whether the dialog is modal"
  )

  attr(:close_on_interact_outside, :boolean,
    default: true,
    doc: "Whether to close the dialog when clicking outside"
  )

  attr(:close_on_escape, :boolean,
    default: true,
    doc: "Whether to close the dialog when pressing Escape"
  )

  attr(:prevent_scroll, :boolean,
    default: false,
    doc: "Whether to prevent body scroll when dialog is open"
  )

  attr(:restore_focus, :boolean,
    default: true,
    doc: "Whether to restore focus when dialog closes"
  )

  attr(:role, :string,
    default: "dialog",
    values: [nil, "dialog", "alertdialog"],
    doc: "ARIA role for the dialog content (`dialog` or `alertdialog`)"
  )

  attr(:initial_focus, :string,
    default: nil,
    doc:
      "Id of a focusable element inside the dialog to receive focus when opened (for alerts, use the least destructive action)"
  )

  attr(:final_focus, :string,
    default: nil,
    doc:
      "Id of the element to receive focus when the dialog closes (for example the trigger id `my-dialog:trigger`)"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the dialog. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:on_open_change, :string,
    default: nil,
    doc:
      "Server event name when the open state changes. Payload: `%{id, open, previousOpen}` (TS: `DialogOpenChangedDetail`)."
  )

  attr(:on_open_change_client, :string,
    default: nil,
    doc:
      "DOM event name dispatched when the open state changes. `event.detail` matches `DialogOpenChangedDetail`. Required for `animation=\"custom\"`."
  )

  attr(:animation, :string,
    default: "js",
    values: ["instant", "js", "custom"],
    doc:
      "Open and close: native hidden (instant), Web Animations via `Corex.Animation.Scale` (js), or events only (custom)"
  )

  attr(:animation_options, Corex.Animation.Scale,
    default: %Corex.Animation.Scale{scale_start: 0.96, scale_end: 1.0},
    doc:
      "Wired to the host when `animation` is `js` only. Custom transitions ignore this assign. See `Corex.Animation.Scale` (opacity, scale, timing, `block_interaction`)."
  )

  attr(:translation, Corex.Dialog.Translation, default: nil, doc: "Override translatable strings")

  attr(:rest, :global)

  slot :trigger, required: true do
    attr(:class, :string, required: false)
    attr(:aria_label, :string, required: false)
    attr(:title, :string, required: false)
  end

  slot :content, required: true do
    attr(:class, :string, required: false)
  end

  slot :title, required: false do
    attr(:class, :string, required: false)
  end

  slot :description, required: false do
    attr(:class, :string, required: false)
  end

  slot :close_trigger, required: false do
    attr(:class, :string, required: false)
  end

  def dialog(assigns) do
    translation = Translation.resolve(assigns.translation)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (dialog)")
      |> assign(:translation, translation)

    id = assigns.id
    dir = assigns.dir
    open = assigns.open

    assigns =
      assigns
      |> assign(:trigger_struct, %{id: id, dir: dir, open: open})
      |> assign(:backdrop_struct, %{id: id, dir: dir, open: open})
      |> assign(:positioner_struct, %{id: id, dir: dir, open: open})
      |> assign(:content_struct, %{
        id: id,
        dir: dir,
        open: open,
        role: assigns.role,
        has_title: assigns.title != [],
        has_description: assigns.description != [],
        label: translation.label
      })
      |> assign(:title_struct, %{id: id, dir: dir, open: open})
      |> assign(:description_struct, %{id: id, dir: dir, open: open})
      |> assign(:close_trigger_struct, %{
        id: id,
        dir: dir,
        open: open,
        aria_label: assigns.translation.close
      })
      |> assign(:show_header, assigns.title != [] or assigns.close_trigger != [])

    ~H"""
    <div
      id={@id}
      phx-hook="Dialog"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        open: @open,
        modal: @modal,
        close_on_interact_outside: @close_on_interact_outside,
        close_on_escape: @close_on_escape,
        prevent_scroll: @prevent_scroll,
        restore_focus: @restore_focus,
        role: @role,
        initial_focus: @initial_focus,
        final_focus: @final_focus,
        dir: @dir,
        on_open_change: @on_open_change,
        on_open_change_client: @on_open_change_client,
        animation: @animation,
        animation_options: @animation_options,
        label: @translation.label
      })}
    >
      <button
        aria-label={trigger_aria_label = Map.get(List.first(@trigger), :aria_label, nil)}
        title={Map.get(List.first(@trigger), :title, trigger_aria_label)}
        {Connect.trigger(@trigger_struct)}
        class={Map.get(List.first(@trigger), :class, nil)}
      >
        {render_slot(@trigger)}
      </button>

      <div {Connect.backdrop(@backdrop_struct, @animation)}></div>
      <div {Connect.positioner(@positioner_struct)}>
        <div
          class={Map.get(List.first(@content), :class, nil)}
          {Connect.content(@content_struct, @animation)}
        >
          <div :if={@show_header} data-dialog-header>
            <h2
              :if={@title != []}
              {Connect.title(@title_struct)}
            >
              {render_slot(@title)}
            </h2>
            <button
              :if={@close_trigger != []}
              {Connect.close_trigger(@close_trigger_struct)}
            >
              {render_slot(@close_trigger)}
            </button>
          </div>
          <p
            :if={@description != []}
            {Connect.description(@description_struct)}
          >
            {render_slot(@description)}
          </p>
          {render_slot(@content)}
        </div>
      </div>
    </div>
    """
  end

  @doc type: :component
  @doc "Renders the dialog title. Use inside `<:content>` when not using the top-level `<:title>` slot. Pass the same id as the parent dialog."
  attr(:id, :string, required: true)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def dialog_title(assigns) do
    assigns =
      assign(assigns, :title_struct, %{id: assigns.id, dir: assigns.dir, open: false})

    ~H"""
    <h2
      {Connect.title(@title_struct)}
      {@rest}
    >
      {render_slot(@inner_block)}
    </h2>
    """
  end

  @doc type: :component
  @doc "Renders the dialog description. Use inside `<:content>` when not using the top-level `<:description>` slot. Pass the same id as the parent dialog."
  attr(:id, :string, required: true)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def dialog_description(assigns) do
    assigns =
      assign(assigns, :description_struct, %{
        id: assigns.id,
        dir: assigns.dir,
        open: false
      })

    ~H"""
    <p
      {Connect.description(@description_struct)}
      {@rest}
    >
      {render_slot(@inner_block)}
    </p>
    """
  end

  @doc type: :component
  @doc "Renders the dialog close button. Use inside `<:content>` when not using the top-level `<:close_trigger>` slot. Pass the same id as the parent dialog."
  attr(:id, :string, required: true)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:translation, Corex.Dialog.Translation, default: nil, doc: "Override translatable strings")
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def dialog_close_trigger(assigns) do
    translation = Translation.resolve(Map.get(assigns, :translation))

    assigns =
      assign(assigns, :close_trigger_struct, %{
        id: assigns.id,
        dir: assigns.dir,
        open: false,
        aria_label: translation.close
      })

    ~H"""
    <button
      {Connect.close_trigger(@close_trigger_struct)}
      {@rest}
    >
      {render_slot(@inner_block)}
    </button>
    """
  end

  api_doc("Set open state from a control (`phx-click`).")

  @spec set_open(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_open(dialog_id, open) when is_binary(dialog_id) and is_boolean(open) do
    Commands.dispatch(dialog_id, "dialog", :set_open, %{open: open})
  end

  api_doc("Set open state from `handle_event`.")

  def set_open(socket, dialog_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(dialog_id) and
             is_boolean(open) do
    Commands.push(socket, "dialog", :set_open, %{id: dialog_id, open: open})
  end
end
