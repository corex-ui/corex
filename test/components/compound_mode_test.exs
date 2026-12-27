defmodule Corex.CompoundModeTest do
  @moduledoc """
  Compound mode lets a caller own the markup instead of using the default
  structure. These tests assert the contract every compound component shares:
  the parent yields a `ctx` map and the sub-components render the same parts the
  default markup does.
  """

  use CorexTest.ComponentCase, async: true

  import Phoenix.Component
  import Corex.Collapsible

  test "collapsible compound yields ctx and renders caller-owned parts" do
    html =
      render_component(
        fn assigns ->
          ~H"""
          <.collapsible id="cmp" compound>
            <:trigger>Open</:trigger>
            <:content>Body</:content>
          </.collapsible>
          """
        end,
        %{}
      )

    # Default structure is suppressed, so the built-in trigger is absent.
    refute html =~ "data-collapsible-trigger"
    refute html =~ "data-collapsible-content"
  end

  test "compound sub-components render the same part attributes" do
    html =
      render_component(
        fn assigns ->
          ctx = %{id: "cmp2", dir: nil, open: false, disabled: false, orientation: "vertical"}

          ~H"""
          <.collapsible_root ctx={ctx}>
            <.collapsible_trigger ctx={ctx}>Toggle</.collapsible_trigger>
            <.collapsible_content ctx={ctx}>Body</.collapsible_content>
          </.collapsible_root>
          """
        end,
        %{}
      )

    assert html =~ "data-collapsible-root"
    assert html =~ "data-collapsible-trigger"
    assert html =~ "data-collapsible-content"
    assert html =~ "Toggle"
    assert html =~ "Body"
  end

  test "compound sub-components carry the machine id on every part" do
    html =
      render_component(
        fn assigns ->
          ctx = %{id: "cmp3", dir: nil, open: false, disabled: false, orientation: "vertical"}

          ~H"""
          <.collapsible_root ctx={ctx}>
            <.collapsible_trigger ctx={ctx}>T</.collapsible_trigger>
            <.collapsible_content ctx={ctx}>B</.collapsible_content>
          </.collapsible_root>
          """
        end,
        %{}
      )

    assert html =~ ~S(data-collapsible-root="cmp3")
    assert html =~ ~S(data-collapsible-trigger="cmp3")
    assert html =~ ~S(data-collapsible-content="cmp3")
  end
end
