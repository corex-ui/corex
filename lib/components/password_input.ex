defmodule Corex.PasswordInput do
  @moduledoc ~S'''
  Password input for Phoenix LiveView forms. Behavior follows [Zag.js Password Input](https://zagjs.com/components/react/password-input).

  ## Anatomy

  ```heex
  <.password_input class="password-input">
    <:label>Password</:label>
    <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
    <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
  </.password_input>
  ```

  Events, forms, API, and styling live in the [password_input guide](components/password_input.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc

  alias Corex.PasswordInput.Connect
  alias Corex.PasswordInput.Translation
  alias Corex.Spec.Commands
  alias Phoenix.HTML.Form

  form_control_attrs(
    except: [:controlled],
    docs: [
      field:
        "A form field struct retrieved from the form, for example: @form[:password]. Automatically sets id, name, form, and errors from the form field. Pass `invalid` explicitly for alert styling."
    ]
  )

  attr(:value, :string, default: nil)
  attr(:visible, :boolean, default: nil)
  attr(:ignore_password_managers, :boolean, default: true)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:orientation, :string, default: "vertical", values: ["horizontal", "vertical"])

  attr(:auto_complete, :string,
    default: "current-password",
    values: ["current-password", "new-password"]
  )

  attr(:on_visibility_change, :string, default: nil)
  attr(:on_visibility_change_client, :string, default: nil)

  attr(:errors, :list, default: [], doc: "List of error messages to display")

  attr(:translation, Corex.PasswordInput.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot(:error, required: false) do
    attr(:class, :string, required: false)
  end

  slot :visible_indicator, required: false, doc: "Icon shown when password is visible" do
    attr(:class, :string, required: false)
  end

  slot :hidden_indicator, required: false, doc: "Icon shown when password is hidden" do
    attr(:class, :string, required: false)
  end

  def password_input(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, Form.normalize_value("password", field.value))
    |> password_input()
  end

  def password_input(assigns) do
    translation = Translation.resolve(assigns.translation)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (password-input)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:translation, translation)

    ~H"""
    <div
      id={@id}
      phx-hook="PasswordInput"
      {Corex.Hook.loading()}
      data-no-icon={if @visible_indicator == [] or @hidden_indicator == [], do: "", else: nil}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        value: @value,
        visible: @visible,
        disabled: @disabled,
        invalid: @invalid,
        read_only: @read_only,
        required: @required,
        ignore_password_managers: @ignore_password_managers,
        name: @name,
        form: @form,
        dir: @dir,
        orientation: @orientation,
        auto_complete: @auto_complete,
        on_visibility_change: @on_visibility_change,
        on_visibility_change_client: @on_visibility_change_client
      })}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation, read_only: @read_only})}>
        <label :if={@label != []} {Connect.label(%{id: @id, orientation: @orientation})}>
          {render_slot(@label)}
        </label>
        <div {Connect.control(%{id: @id, orientation: @orientation})}>
          <input
            type="password"
            {Connect.input(%{
              id: @id,
              disabled: @disabled,
              name: @name,
              form: @form,
              form_field: @form_field,
              auto_complete: @auto_complete,
              orientation: @orientation
            })}
            value={@value || ""}
          />
          <button
            :if={@visible_indicator != [] and @hidden_indicator != []}
            type="button"
            {Connect.visibility_trigger(%{id: @id, aria_label: @translation.toggle_visibility, orientation: @orientation})}
          >
            <span {Connect.indicator(%{id: @id, visible: @visible, orientation: @orientation})}>
              <span data-visible="" aria-hidden="true">{render_slot(@visible_indicator)}</span>
              <span data-hidden="" aria-hidden="true">{render_slot(@hidden_indicator)}</span>
            </span>
          </button>
        </div>
      </div>
      <div :if={@error != []} :for={msg <- @errors} class={Map.get(Enum.at(@error, 0), :class, nil)} data-password-input-error>
        {render_slot(@error, msg)}
      </div>
    </div>
    """
  end

  api_doc("Set whether the password is visible from a control (`phx-click`).")

  @spec set_visible(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_visible(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_visible(password_input_id, visible)
      when is_binary(password_input_id) and is_boolean(visible) do
    Commands.dispatch(password_input_id, "password-input", :set_visible, %{
      visible: visible
    })
  end

  api_doc("Set visibility from `handle_event`.")

  def set_visible(socket, password_input_id, visible)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(password_input_id) and
             is_boolean(visible) do
    Commands.push(socket, "password-input", :set_visible, %{
      "id" => password_input_id,
      "visible" => visible
    })
  end

  api_doc("Toggle visibility from a control (`phx-click`).")

  @spec toggle_visible(String.t()) :: Phoenix.LiveView.JS.t()
  @spec toggle_visible(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def toggle_visible(password_input_id) when is_binary(password_input_id) do
    Commands.dispatch(password_input_id, "password-input", :toggle_visible, %{})
  end

  api_doc("Toggle visibility from `handle_event`.")

  def toggle_visible(socket, password_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(password_input_id) do
    Commands.push(socket, "password-input", :toggle_visible, %{
      "id" => password_input_id
    })
  end

  api_doc("Focus the input from a control (`phx-click`).")

  @spec focus(String.t()) :: Phoenix.LiveView.JS.t()
  @spec focus(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def focus(password_input_id) when is_binary(password_input_id) do
    Commands.dispatch(password_input_id, "password-input", :focus, %{})
  end

  api_doc("Focus the input from `handle_event`.")

  def focus(socket, password_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(password_input_id) do
    Commands.push(socket, "password-input", :focus, %{"id" => password_input_id})
  end
end
