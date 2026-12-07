defmodule E2eWeb.CheckboxEventsLiveTest do
  use E2eWeb.ConnCase

  import Phoenix.LiveViewTest

  test "checkbox_changed inserts a log row", %{conn: conn} do
    {view, _html} = live_ok!(conn, ~p"/checkbox/events")

    html =
      render_click(view, "checkbox_changed", %{
        "id" => "checkbox-on-checked-change-server",
        "checked" => true
      })

    assert html =~ ~S(data-data-table-row)
  end
end
