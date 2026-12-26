defmodule Corex.GoldenSnapshotTest do
  @moduledoc """
  Golden DOM snapshots for every component's default render.

  These are the contract for the 0.3.0 spec-driven rewrite: generated markup
  must match the hand-written markup these files record, except where Zag
  next.7 legitimately changed a part name or added a part.

  Regenerate after an intended change:

      UPDATE_GOLDEN=1 mix test test/golden
  """

  use CorexTest.ComponentCase, async: true

  import Phoenix.Component
  import CorexTest.Golden

  alias CorexTest.ComponentHelpers, as: H

  @components [
    {:accordion, :render_accordion},
    {:accordion_custom_slots, :render_accordion_with_custom_slots},
    {:accordion_item_indicator, :render_accordion_with_indicator},
    {:action, :render_action},
    {:avatar, :render_avatar},
    {:carousel, :render_carousel},
    {:checkbox, :render_checkbox},
    {:clipboard, :render_clipboard},
    {:collapsible, :render_collapsible},
    {:color_picker, :render_color_picker},
    {:combobox, :render_combobox},
    {:combobox_grouped, :render_combobox_grouped},
    {:combobox_multiple, :render_combobox_default_multiple},
    {:date_picker, :render_date_picker},
    {:dialog, :render_dialog},
    {:dialog_controlled, :render_dialog_controlled},
    {:editable, :render_editable},
    {:file_upload, :render_file_upload_full},
    {:floating_panel, :render_floating_panel},
    {:listbox, :render_listbox},
    {:listbox_controlled, :render_listbox_controlled},
    {:listbox_grouped, :render_listbox_grouped},
    {:marquee, :render_marquee},
    {:menu, :render_menu},
    {:menu_grouped, :render_menu_grouped},
    {:menu_nested, :render_menu_nested},
    {:pagination, :render_pagination},
    {:password_input, :render_password_input_full},
    {:radio_group, :render_radio_group_with_form},
    {:radio_group_controlled, :render_radio_group_controlled},
    {:select, :render_select},
    {:select_controlled_multiple, :render_select_controlled_multiple},
    {:select_grouped, :render_select_grouped},
    {:slider, :render_slider},
    {:slider_range, :render_slider_range},
    {:signature_pad, :render_signature_pad},
    {:switch, :render_switch},
    {:tabs, :render_tabs},
    {:tabs_indicator, :render_tabs_with_indicator},
    {:tags_input, :render_tags_input},
    {:timer, :render_timer},
    {:toggle, :render_toggle},
    {:toggle_group, :render_toggle_group},
    {:tree_view, :render_tree_view},
    {:tree_view_node_group, :render_tree_view_with_branch}
  ]

  for {name, helper} <- @components do
    @snapshot_name to_string(name)
    @helper helper

    test "snapshot #{@snapshot_name}" do
      html = render_component(&apply(H, @helper, [&1]), [])
      assert_matches!(@snapshot_name, html)
    end
  end
end
