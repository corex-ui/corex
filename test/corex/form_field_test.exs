defmodule Corex.FormFieldTest do
  use ExUnit.Case, async: true

  import Phoenix.Component
  import Phoenix.LiveViewTest
  import Ecto.Changeset

  alias Corex.FormField

  defp name_field(params, action) do
    changeset =
      {%{}, %{name: :string}}
      |> cast(params, [:name])
      |> validate_required([:name])

    form = to_form(changeset, as: :user, action: action)
    form[:name]
  end

  defp render_errors(field) do
    render_component(
      fn assigns ->
        assigns = FormField.assign_errors(assigns, assigns.field)

        ~H"""
        {Enum.join(@errors, "|")}
        """
      end,
      %{field: field, invalid: false}
    )
  end

  test "require_id! keeps assigns when id is present" do
    assigns = %{id: "user_name"}
    assert FormField.require_id!(assigns, "native_input") == assigns
  end

  test "require_id! raises when id is missing" do
    assert_raise ArgumentError,
                 ~r/requires a stable :id \(or :field\)/,
                 fn ->
                   FormField.require_id!(%{}, "native_input")
                 end
  end

  test "require_id! raises when id is empty" do
    assert_raise ArgumentError,
                 ~r/requires a stable :id \(or :field\)/,
                 fn ->
                   FormField.require_id!(%{id: ""}, "select")
                 end
  end

  test "assign_ids uses stable FormField.id across renders" do
    form = to_form(%{"name" => "Ada"}, as: :user)
    field = form[:name]

    first =
      render_component(
        fn assigns ->
          assigns = FormField.assign_ids(assigns, assigns.field)

          ~H"""
          {@id}|{@name}
          """
        end,
        %{field: field}
      )

    second =
      render_component(
        fn assigns ->
          assigns = FormField.assign_ids(assigns, assigns.field)

          ~H"""
          {@id}|{@name}
          """
        end,
        %{field: field}
      )

    assert first == second
    assert first == "user_name|user[name]"
  end

  test "assign_errors shows errors only when used_input?" do
    field = name_field(%{"name" => ""}, :validate)

    assert used_input?(field)
    assert render_errors(field) =~ "blank"
  end

  test "assign_errors hides errors when field not used" do
    field = name_field(%{}, :validate)

    refute used_input?(field)
    assert render_errors(field) == ""
  end

  test "assign_errors shows unused field errors after failed insert" do
    field = name_field(%{}, :insert)

    refute used_input?(field)
    assert render_errors(field) =~ "blank"
  end

  test "assign_form_field marks field_used on failed insert" do
    field = name_field(%{}, :insert)

    result = FormField.assign_form_field(%{invalid: nil, __changed__: %{}}, field)

    assert result.field_used == true
    assert result.controlled == true
    assert result.errors != []
  end

  test "assign_form_field leaves invalid false by default with visible errors" do
    field = name_field(%{"name" => ""}, :validate)

    result = FormField.assign_form_field(%{invalid: nil, __changed__: %{}}, field)

    assert result.errors != []
    assert result.invalid == false
  end

  test "assign_form_field sets invalid from visible errors when auto_invalid" do
    field = name_field(%{"name" => ""}, :validate)

    result =
      FormField.assign_form_field(%{invalid: nil, auto_invalid: true, __changed__: %{}}, field)

    assert result.errors != []
    assert result.invalid == true
  end

  test "invalid? is true when field has visible errors" do
    field = name_field(%{"name" => ""}, :validate)

    assert FormField.invalid?(field)
    refute FormField.invalid?(name_field(%{}, :validate))
  end

  test "assign_form_field keeps invalid false when errors are hidden" do
    field = name_field(%{}, :validate)

    result = FormField.assign_form_field(%{invalid: nil, __changed__: %{}}, field)

    assert result.errors == []
    assert result.invalid == false
  end

  test "assign_form_field preserves explicit invalid when there are no errors" do
    field = name_field(%{"name" => "ok"}, :validate)

    result = FormField.assign_form_field(%{invalid: true, __changed__: %{}}, field)

    assert result.errors == []
    assert result.invalid == true
  end

  test "assign_form_field respects invalid false opt-out with visible errors" do
    field = name_field(%{"name" => ""}, :validate)

    result = FormField.assign_form_field(%{invalid: false, __changed__: %{}}, field)

    assert result.errors != []
    assert result.invalid == false
  end

  test "assign_form_field explicit invalid wins over auto_invalid" do
    field = name_field(%{"name" => ""}, :validate)

    result =
      FormField.assign_form_field(
        %{invalid: false, auto_invalid: true, __changed__: %{}},
        field
      )

    assert result.errors != []
    assert result.invalid == false
  end

  test "list_submit_name appends []" do
    assert FormField.list_submit_name("admin[tags]") == "admin[tags][]"
    assert FormField.list_submit_name(nil) == nil
  end

  test "assign_form_field sets field_used from used_input?" do
    field = name_field(%{"name" => ""}, :validate)

    result = FormField.assign_form_field(%{invalid: nil, __changed__: %{}}, field)

    assert result.field_used == true
    assert result.errors != []
  end

  test "put_form_field_attrs adds data-field-used when field was used" do
    attrs = FormField.put_form_field_attrs(%{}, %{form_field: true, field_used: true})
    assert attrs["data-field-used"] == "true"
  end

  test "assign_form_field overwrites nil name from attr default" do
    field = name_field(%{"name" => "x"}, :validate)

    result =
      FormField.assign_form_field(%{name: nil, invalid: false, __changed__: %{}}, field)

    assert result.name == field.name
    assert FormField.list_submit_name(result.name) == field.name <> "[]"
  end

  test "assign_stable_id keeps explicit id" do
    assigns = %{id: "my-accordion", __changed__: %{}}
    assert FormField.assign_stable_id(assigns, "accordion").id == "my-accordion"
  end

  test "assign_stable_id derives from name when id missing" do
    assigns = %{name: "country", __changed__: %{}}
    result = FormField.assign_stable_id(assigns, "accordion")
    assert result.id == "accordion-country"
  end

  test "assign_stable_id falls back to prefixed random id" do
    assigns = %{__changed__: %{}}
    result = FormField.assign_stable_id(assigns, "menu")
    assert result.id =~ ~r/^menu-\d+$/
  end

  test "assign_stable_id sanitizes name fragments" do
    assigns = %{name: "user[country]", __changed__: %{}}
    result = FormField.assign_stable_id(assigns, "listbox")
    assert result.id == "listbox-user-country"
  end
end
