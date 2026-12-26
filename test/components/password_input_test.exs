defmodule Corex.PasswordInputTest do
  use CorexTest.ComponentCase, async: true

  alias Corex.PasswordInput
  alias Corex.PasswordInput.Anatomy.VisibilityTrigger
  alias Corex.PasswordInput.Connect

  describe "password_input/1" do
    test "renders" do
      html =
        render_component(&PasswordInput.password_input/1, id: "test-password-input", name: "pass")

      assert html =~ ~r/data-password-input-/
      assert html =~ ~r/data-password-input-root/
    end

    test "renders with all slots" do
      html = render_component(&CorexTest.ComponentHelpers.render_password_input_full/1, [])
      assert html =~ ~r/data-password-input-/
      assert html =~ ~r/Password/
      assert html =~ ~r/Show|Hide/
    end

    test "renders with field" do
      html = render_component(&CorexTest.ComponentHelpers.render_password_input_with_field/1, [])
      assert html =~ ~r/data-password-input-/
      assert html =~ ~r/name="user\[password\]"/
    end

    test "rtl applies dir on root only not on input" do
      html =
        render_component(&PasswordInput.password_input/1,
          id: "test-password-input",
          id: "rtl-markup-test",
          name: "secret",
          dir: "rtl"
        )

      assert [{"div", root_attrs, _} | _] = find_in_html(html, ~S([data-password-input-root]))
      assert {"dir", "rtl"} in root_attrs

      assert [{"input", input_attrs, _} | _] = find_in_html(html, ~S([data-password-input-input]))
      refute Enum.any?(input_attrs, fn {k, _} -> k == "dir" end)
    end
  end

  describe "Connect.root/1" do
    test "returns root attributes with dir" do
      assigns = %{id: "test-password-input", dir: "ltr"}
      result = Connect.root(assigns)
      assert result["id"] == "test-password-input:root"
      assert Enum.any?(Map.keys(result), &String.starts_with?(&1, "data-"))
      assert result["data-password-input-root"] != nil
      assert result["dir"] == "ltr"
    end

    test "returns rtl dir on root" do
      assigns = %{id: "test-password-input", dir: "rtl"}
      result = Connect.root(assigns)
      assert result["dir"] == "rtl"
    end
  end

  describe "Connect.label/1" do
    test "returns label attributes without dir" do
      assigns = %{id: "test-password-input"}
      result = Connect.label(assigns)
      assert Enum.any?(Map.keys(result), &String.starts_with?(&1, "data-"))
      assert result["data-password-input-label"] != nil
      assert result["for"] == "test-password-input:input"
      refute Map.has_key?(result, "dir")
    end
  end

  describe "Connect.control/1" do
    test "returns control attributes without dir" do
      assigns = %{id: "test-password-input"}
      result = Connect.control(assigns)
      assert result["id"] == "test-password-input:control"
      assert result["data-password-input-control"] != nil
      refute Map.has_key?(result, "dir")
    end
  end

  describe "Connect.input/1" do
    test "returns input attributes with name without dir" do
      assigns = %{id: "test-password-input", name: "pass", disabled: false}
      result = Connect.input(assigns)
      assert result["id"] == "test-password-input:input"
      assert result["name"] == "pass"
      assert result["data-password-input-input"] != nil
      refute Map.has_key?(result, "dir")
    end
  end

  describe "Connect.visibility_trigger/1" do
    test "returns visibility trigger attributes without dir" do
      assigns = %VisibilityTrigger{
        id: "test-password-input",
        aria_label: "Toggle password visibility"
      }

      result = Connect.visibility_trigger(assigns)
      assert result["data-password-input-visibility-trigger"] != nil
      assert result["aria-label"] == "Toggle password visibility"
      refute Map.has_key?(result, "dir")
    end
  end

  describe "Connect.indicator/1" do
    test "returns indicator attributes without dir" do
      assigns = %{id: "test-password-input"}
      result = Connect.indicator(assigns)
      assert result["data-password-input-indicator"] != nil
      assert result["aria-hidden"] == "true"
      refute Map.has_key?(result, "dir")
    end
  end

  describe "Connect.props/1" do
    test "maps visible to default-visible only" do
      assigns = %{
        id: "test-password-input",
        visible: true,
        disabled: false,
        invalid: false,
        read_only: false,
        required: false,
        ignore_password_managers: false,
        name: "pass",
        form: nil,
        dir: "ltr",
        auto_complete: nil,
        on_visibility_change: nil,
        on_visibility_change_client: nil
      }

      result = Connect.props(assigns)
      assert result["data-default-visible"] == ""
      refute Map.has_key?(result, "data-visible")
    end

    test "omits default-visible when not visible" do
      result =
        Connect.props(%{
          id: "test-password-input",
          visible: false,
          disabled: true,
          invalid: true,
          read_only: true,
          required: true,
          ignore_password_managers: true,
          name: "pass",
          form: "user",
          dir: "rtl",
          auto_complete: "current-password",
          on_visibility_change: "vis",
          on_visibility_change_client: "visc"
        })

      assert result["data-default-visible"] == nil
      assert result["data-disabled"] == ""
      assert result["data-form"] == "user"
    end
  end

  describe "Connect ignore helpers" do
    test "return JS for ignore functions" do
      base = %{id: "pw", dir: "ltr"}

      for fun <- [
            &Connect.ignore_root/1,
            &Connect.ignore_label/1,
            &Connect.ignore_control/1,
            &Connect.ignore_input/1,
            &Connect.ignore_visibility_trigger/1,
            &Connect.ignore_indicator/1
          ] do
        assert %Phoenix.LiveView.JS{} = fun.(base)
      end
    end
  end

  describe "password_input disabled and invalid" do
    test "renders disabled and invalid attrs" do
      html =
        render_component(&PasswordInput.password_input/1,
          id: "test-password-input",
          id: "pw-state",
          name: "secret",
          disabled: true,
          invalid: true
        )

      assert html =~ "data-disabled"
      assert html =~ "data-invalid"
    end

    test "renders visible and read_only required attrs" do
      html =
        render_component(&PasswordInput.password_input/1,
          id: "test-password-input",
          id: "pw-opts",
          name: "secret",
          visible: true,
          read_only: true,
          required: true,
          ignore_password_managers: true,
          on_visibility_change: "vis_evt"
        )

      assert html =~ "data-default-visible"
      assert html =~ "data-readonly"
      assert html =~ "data-required"
    end
  end

  describe "set_visible/2 and set_visible/3" do
    test "returns JS and pushes socket event" do
      assert %Phoenix.LiveView.JS{} = PasswordInput.set_visible("pw", true)
      socket = %Phoenix.LiveView.Socket{}
      assert %Phoenix.LiveView.Socket{} = PasswordInput.set_visible(socket, "pw", false)
    end
  end

  describe "toggle_visible/1 and toggle_visible/2" do
    test "returns JS and pushes socket event" do
      assert %Phoenix.LiveView.JS{} = PasswordInput.toggle_visible("pw")
      socket = %Phoenix.LiveView.Socket{}
      assert %Phoenix.LiveView.Socket{} = PasswordInput.toggle_visible(socket, "pw")
    end
  end

  describe "focus/1 and focus/2" do
    test "returns JS and pushes socket event" do
      assert %Phoenix.LiveView.JS{} = PasswordInput.focus("pw")
      socket = %Phoenix.LiveView.Socket{}
      assert %Phoenix.LiveView.Socket{} = PasswordInput.focus(socket, "pw")
    end
  end
end
