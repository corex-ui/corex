defmodule Corex.ToggleTest do
  use CorexTest.ComponentCase, async: true

  import Phoenix.Component

  alias Corex.Toggle
  alias Corex.Toggle.Connect

  describe "toggle/1" do
    test "renders" do
      html = render_component(&CorexTest.ComponentHelpers.render_toggle/1, [])
      assert html =~ ~r/data-toggle-/
      assert html =~ ~r/phx-hook="Toggle"/
    end

    test "controlled pressed true sets data-pressed" do
      html =
        render_component(&CorexTest.ComponentHelpers.render_toggle/1,
          pressed: true
        )

      refute html =~ ~r/data-controlled/
      assert html =~ ~r/data-pressed="true"/
    end

    test "omitting pressed writes neither data-pressed nor data-default-pressed" do
      html =
        render_component(&CorexTest.ComponentHelpers.render_toggle/1, [])

      refute html =~ ~r/\bdata-pressed="/
      refute html =~ ~r/data-default-pressed/
    end
  end

  describe "set_pressed/2" do
    test "returns JS" do
      assert %Phoenix.LiveView.JS{} = Toggle.set_pressed("tid", true)
    end
  end

  describe "set_pressed/3" do
    test "pushes event" do
      socket = %Phoenix.LiveView.Socket{}
      assert %Phoenix.LiveView.Socket{} = Toggle.set_pressed(socket, "tid", false)
    end
  end

  describe "toggle_pressed/1" do
    test "returns JS" do
      assert %Phoenix.LiveView.JS{} = Toggle.toggle_pressed("tid")
    end
  end

  describe "toggle_pressed/3" do
    test "pushes event" do
      socket = %Phoenix.LiveView.Socket{}
      assert %Phoenix.LiveView.Socket{} = Toggle.toggle_pressed(socket, "tid")
    end
  end

  describe "Connect.props/1" do
    test "controlled pressed true and false" do
      base = %{
        id: "t",
        disabled: false,
        dir: "ltr",
        on_pressed_change: nil,
        on_pressed_change_client: nil
      }

      on = Connect.props(Map.merge(base, %{pressed: true}))
      assert on["data-pressed"] == "true"
      assert on["data-default-pressed"] == nil

      off = Connect.props(Map.merge(base, %{pressed: false}))
      assert off["data-pressed"] == "false"
    end

    test "omitting pressed writes neither data-pressed nor data-default-pressed" do
      p =
        Connect.props(%{
          id: "t",
          disabled: false,
          dir: "rtl",
          on_pressed_change: nil,
          on_pressed_change_client: nil
        })

      assert p["data-default-pressed"] == nil
      assert p["data-pressed"] == nil
      assert p["data-dir"] == "rtl"
    end

    test "includes event attributes" do
      p =
        Connect.props(%{
          id: "t",
          pressed: false,
          disabled: true,
          dir: "ltr",
          on_pressed_change: "pc",
          on_pressed_change_client: "pcc"
        })

      assert p["data-disabled"] == ""
      assert p["data-on-pressed-change"] == "pc"
      assert p["data-on-pressed-change-client"] == "pcc"
    end
  end

  describe "Connect.root/1" do
    test "returns root attrs" do
      r = Connect.root(%{id: "x", dir: "ltr", pressed: true, disabled: false})
      assert Enum.any?(Map.keys(r), &String.starts_with?(&1, "data-"))
      assert r["data-toggle-root"] != nil
      assert r["data-pressed"] == ""
    end

    test "off state and disabled" do
      r = Connect.root(%{id: "x", dir: "ltr", pressed: false, disabled: true})
      refute r["data-pressed"]
      assert r["data-disabled"] == true
    end
  end

  describe "Connect.indicator/1" do
    test "returns indicator attrs for on and off" do
      on = Connect.indicator(%{id: "x", dir: "ltr", pressed: true, disabled: false})
      assert on["data-toggle-indicator"] != nil
      assert on["data-pressed"] == ""

      off = Connect.indicator(%{id: "x", dir: "ltr", pressed: false, disabled: false})
      refute off["data-pressed"]
    end
  end

  describe "Connect ignore helpers" do
    test "returns JS for ignore functions" do
      base = %{id: "tog", dir: "ltr", pressed: false, disabled: true}
      assert %Phoenix.LiveView.JS{} = Connect.ignore_root(base)
      assert %Phoenix.LiveView.JS{} = Connect.ignore_indicator(base)
    end
  end

  describe "toggle disabled" do
    test "renders disabled state" do
      html =
        render_component(
          fn assigns ->
            ~H"""
            <Corex.Toggle.toggle id="tog-off" disabled aria_label="Off">
              Off
            </Corex.Toggle.toggle>
            """
          end,
          %{}
        )

      assert html =~ "data-disabled"
    end

    test "renders indicator slot and event attrs" do
      html =
        render_component(
          fn assigns ->
            ~H"""
            <Corex.Toggle.toggle
              id="tog-full"
              class="toggle"
              on_pressed_change="toggle_pressed_changed"
            >
              <:indicator><span data-indicator>B</span></:indicator>
              Bold
            </Corex.Toggle.toggle>
            """
          end,
          %{}
        )

      assert html =~ "data-indicator"
      assert html =~ ~r/data-on-pressed-change="toggle_pressed_changed"/
    end
  end
end
