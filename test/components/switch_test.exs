defmodule Corex.SwitchTest do
  use CorexTest.ComponentCase, async: true

  alias Corex.Switch
  alias Corex.Switch.Connect

  describe "switch/1" do
    test "renders" do
      html = render_component(&Switch.switch/1, id: "test-switch", checked: false, name: "sw")
      assert html =~ ~r/data-switch-/
      assert html =~ ~r/data-switch-root/
      assert html =~ ~r//
    end

    test "renders controlled with checked true has data-checked and no data-default-checked" do
      html =
        render_component(&Switch.switch/1,
          id: "test-switch",
          controlled: true,
          checked: true,
          name: "sw"
        )

      assert html =~ ~r/data-controlled/
      assert html =~ ~r/data-checked/
      refute html =~ ~r/data-default-checked/
    end

    test "renders uncontrolled with checked true has data-default-checked and no data-checked" do
      html =
        render_component(&Switch.switch/1,
          id: "test-switch",
          controlled: false,
          checked: true,
          name: "sw"
        )

      assert html =~ ~r/data-default-checked/
      refute html =~ ~r/data-checked/
    end

    test "renders with field from form has correct hidden input name" do
      form = Phoenix.Component.to_form(%{"notifications" => false}, as: :user)
      html = render_component(&Switch.switch/1, id: "test-switch", field: form[:notifications])
      assert html =~ ~r/name="user\[notifications\]"/
    end
  end

  describe "set_checked/2" do
    test "returns JS command when checked is true" do
      js = Switch.set_checked("my-switch", true)
      assert %Phoenix.LiveView.JS{} = js
    end

    test "returns JS command when checked is false" do
      js = Switch.set_checked("my-switch", false)
      assert %Phoenix.LiveView.JS{} = js
    end
  end

  describe "set_checked/3" do
    test "pushes event to socket with true" do
      socket = %Phoenix.LiveView.Socket{}
      result = Switch.set_checked(socket, "my-switch", true)
      assert %Phoenix.LiveView.Socket{} = result
    end

    test "pushes event to socket with false" do
      socket = %Phoenix.LiveView.Socket{}
      result = Switch.set_checked(socket, "my-switch", false)
      assert %Phoenix.LiveView.Socket{} = result
    end
  end

  describe "toggle_checked/1" do
    test "returns JS command" do
      js = Switch.toggle_checked("my-switch")
      assert %Phoenix.LiveView.JS{} = js
    end
  end

  describe "toggle_checked/2" do
    test "pushes event to socket" do
      socket = %Phoenix.LiveView.Socket{}
      result = Switch.toggle_checked(socket, "my-switch")
      assert %Phoenix.LiveView.Socket{} = result
    end
  end

  describe "Connect.root/1" do
    test "returns root attributes" do
      assigns = %{id: "test-switch", dir: "ltr", checked: false}
      result = Connect.root(assigns)
      assert result["id"] == "switch:test-switch"
      assert Enum.any?(Map.keys(result), &String.starts_with?(&1, "data-"))
      assert result["data-switch-root"] != nil
      assert result["data-state"] == "unchecked"
      assert result["htmlFor"] == "switch:test-switch:input"
    end

    test "data-state is checked when checked is true" do
      assigns = %{id: "test-switch", dir: "ltr", checked: true}
      result = Connect.root(assigns)
      assert result["data-state"] == "checked"
    end

    test "computes root with rtl direction" do
      assigns = %{id: "test-switch", dir: "rtl", checked: false}
      result = Connect.root(assigns)
      assert result["dir"] == "rtl"
    end
  end

  describe "Connect.hidden_input/1" do
    test "returns hidden input attributes when uncontrolled" do
      assigns = %{
        id: "test-switch",
        name: "notifications",
        checked: false,
        disabled: false,
        required: false,
        invalid: false,
        value: "true",
        controlled: false
      }

      result = Connect.hidden_input(assigns)
      assert result["id"] == "switch:test-switch:input"
      assert result["type"] == "checkbox"
      assert result["name"] == "notifications"
      assert result["value"] == "true"
      assert result["checked"] == false
    end

    test "returns checked when controlled and checked" do
      assigns = %{
        id: "test-switch",
        name: nil,
        checked: true,
        disabled: false,
        required: false,
        invalid: false,
        value: "true",
        controlled: true
      }

      result = Connect.hidden_input(assigns)
      assert result["checked"] == true
    end

    test "returns checked false when controlled and unchecked" do
      assigns = %{
        id: "test-switch",
        name: nil,
        checked: false,
        disabled: false,
        required: false,
        invalid: false,
        value: "true",
        controlled: true
      }

      result = Connect.hidden_input(assigns)
      assert result["checked"] == false
    end
  end

  describe "Connect.control/1" do
    test "returns control attributes when unchecked" do
      assigns = %{id: "test-switch", dir: "ltr", checked: false}
      result = Connect.control(assigns)
      assert result["id"] == "switch:test-switch:control"
      assert Enum.any?(Map.keys(result), &String.starts_with?(&1, "data-"))
      assert result["data-switch-control"] != nil
      assert result["data-state"] == "unchecked"
    end

    test "returns control attributes when checked" do
      assigns = %{id: "test-switch", dir: "ltr", checked: true}
      result = Connect.control(assigns)
      assert result["data-state"] == "checked"
    end
  end

  describe "Connect.thumb/1" do
    test "returns thumb attributes" do
      assigns = %{id: "test-switch", dir: "ltr", checked: false}
      result = Connect.thumb(assigns)
      assert result["id"] == "switch:test-switch:thumb"
      assert result["data-switch-thumb"] != nil
    end
  end

  describe "Connect.label/1" do
    test "returns label attributes" do
      assigns = %{id: "test-switch", dir: "ltr", checked: false}
      result = Connect.label(assigns)
      assert result["id"] == "switch:test-switch:label"
      assert result["data-switch-label"] != nil
    end
  end
end
