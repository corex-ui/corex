defmodule Corex.ConnectIgnoreHelpersTest do
  use CorexTest.ComponentCase, async: true
  alias Corex.Collapsible.Connect, as: CollConnect
  alias Corex.ColorPicker.Connect, as: ColorConnect
  alias Corex.Combobox.Connect, as: ComboboxConnect
  alias Corex.DatePicker.Connect, as: DateConnect
  alias Corex.FileUpload.Connect, as: FileConnect
  alias Corex.Pagination.Connect, as: PageConnect
  alias Corex.PinInput.Connect, as: PinConnect
  alias Corex.SignaturePad.Connect, as: SigConnect
  alias Corex.TagsInput.Connect, as: TagsConnect
  alias Corex.Timer.Connect, as: TimerConnect
  alias Corex.Toggle.Connect, as: ToggleConnect
  alias Corex.TreeView.Connect, as: TreeConnect
  alias Phoenix.LiveView.JS

  describe "ColorPicker.Connect" do
    test "ignore and attr helpers" do
      id = "cp"
      dir = "ltr"

      trigger = %{
        id: id,
        disabled: false,
        read_only: false,
        invalid: false,
        open: true,
        dir: dir
      }

      assert %JS{} = ColorConnect.ignore_trigger(trigger)
      assert ColorConnect.trigger(trigger)["data-state"] == "open"

      assert %JS{} = ColorConnect.ignore_hidden_input(%{id: id, name: "color"})

      assert %JS{} =
               ColorConnect.ignore_transparency_grid(%{id: id, size: "8px", variant: "main"})

      assert %JS{} =
               ColorConnect.ignore_preset_swatch(%{
                 id: id,
                 value: "#000",
                 index: 0
               })

      assert %JS{} =
               ColorConnect.ignore_channel_input(%{
                 picker_id: id,
                 qualifier: "channel",
                 channel: "red"
               })

      assert ColorConnect.channel_slider(%{picker_id: id, channel: "hue"})[
               "data-color-picker-channel-slider"
             ] == id
    end
  end

  describe "FileUpload.Connect" do
    test "ignore helpers accept maps" do
      id = "fu"
      base = %{id: id, dir: "ltr"}

      for fun <- [
            &FileConnect.ignore_root/1,
            &FileConnect.ignore_label/1,
            &FileConnect.ignore_dropzone/1,
            &FileConnect.ignore_hidden_input/1,
            &FileConnect.ignore_input_sentinel/1,
            &FileConnect.ignore_trigger/1
          ] do
        assert %JS{} = fun.(base)
      end

      assert %JS{} =
               FileConnect.ignore_item_group(
                 Map.merge(base, %{type: "accepted", group_id: "accepted"})
               )
    end
  end

  describe "Pagination.Connect" do
    test "ignore helpers" do
      root = %{id: "pg", dir: "ltr"}
      prev = %{id: "pg", dir: "ltr", disabled: false}

      assert %JS{} = PageConnect.ignore_root(root)
      assert %JS{} = PageConnect.ignore_previous_trigger(prev)

      assert %JS{} =
               PageConnect.ignore_next_trigger(%{id: "pg", dir: "ltr", disabled: true})
    end
  end

  describe "TagsInput.Connect" do
    test "ignore helpers accept maps" do
      base = %{id: "tags", dir: "ltr", orientation: "horizontal"}

      for fun <- [
            &TagsConnect.ignore_root/1,
            &TagsConnect.ignore_label/1,
            &TagsConnect.ignore_control/1,
            &TagsConnect.ignore_input/1,
            &TagsConnect.ignore_hidden_input/1
          ] do
        assert %JS{} = fun.(base)
      end
    end
  end

  describe "TreeView.Connect" do
    test "ignore helpers accept maps" do
      base = %{
        id: "tree",
        dir: "ltr",
        value: "n",
        disabled: false,
        index_path: [0],
        expanded: true
      }

      for fun <- [
            &TreeConnect.ignore_root/1,
            &TreeConnect.ignore_label/1,
            &TreeConnect.ignore_tree/1,
            &TreeConnect.ignore_node/1,
            &TreeConnect.ignore_node_group/1,
            &TreeConnect.ignore_node_group_content/1,
            &TreeConnect.ignore_node_indicator/1,
            &TreeConnect.ignore_node_text/1,
            &TreeConnect.ignore_indent_guide/1,
            &TreeConnect.ignore_cell/1
          ] do
        assert %JS{} = fun.(base)
      end
    end
  end

  describe "Timer.Connect extras" do
    test "props and remaining segments" do
      id = "t-extra"

      props =
        TimerConnect.props(%{
          id: id,
          countdown: true,
          start_ms: 1000,
          target_ms: 0,
          auto_start: false,
          interval: 500,
          dir: "ltr",
          orientation: "vertical",
          on_tick: nil,
          on_tick_client: nil,
          on_complete: nil,
          on_complete_client: nil
        })

      assert props["data-countdown"] == ""

      assert TimerConnect.separator(%{id: "timer:#{id}:s", hidden: false})[
               "data-timer-separator"
             ] == "timer:#{id}:s"
    end
  end

  describe "Toggle and Collapsible" do
    test "ignore helpers" do
      assert %JS{} =
               ToggleConnect.ignore_root(%{id: "tog", dir: "ltr", pressed: true, disabled: false})

      assert %JS{} =
               ToggleConnect.ignore_indicator(%{
                 id: "tog",
                 dir: "ltr",
                 pressed: false,
                 disabled: true
               })

      assert ToggleConnect.root(%{id: "tog", dir: "ltr", pressed: true, disabled: false})[
               "data-pressed"
             ] == ""

      trigger = %{id: "col-t", dir: "ltr", open: true, disabled: false}
      content = %{id: "col-c", dir: "ltr", open: true, disabled: false}
      assert %JS{} = CollConnect.ignore_root(%{id: "col", dir: "ltr", open: true})
      assert %JS{} = CollConnect.ignore_trigger(trigger)
      assert %JS{} = CollConnect.ignore_content(content)
    end
  end

  describe "DatePicker.Connect" do
    test "ignore and attr helpers" do
      id = "dp"
      dir = "ltr"

      assert %JS{} = DateConnect.ignore_root(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_label(%{id: id, dir: dir, index: 0})
      assert %JS{} = DateConnect.ignore_control(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_input(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_trigger(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_positioner(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_content(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_view_prev(%{id: id, view: "day"})
      assert %JS{} = DateConnect.ignore_view_next(%{id: id, view: "month"})
      assert %JS{} = DateConnect.ignore_view_trigger(%{id: id, view: "year"})
      assert %JS{} = DateConnect.ignore_decade(%{id: id, dir: dir})
      assert %JS{} = DateConnect.ignore_error(%{id: id, index: 0})
    end
  end

  describe "Combobox.Connect" do
    test "ignore helpers accept maps" do
      id = "cb"

      base = %{
        id: id,
        dir: "ltr",
        disabled: false,
        value: "a",
        group_id: "g1",
        html_for: "cb:g1",
        item: %{value: "a"}
      }

      for fun <- [
            &ComboboxConnect.ignore_root/1,
            &ComboboxConnect.ignore_label/1,
            &ComboboxConnect.ignore_control/1,
            &ComboboxConnect.ignore_input/1,
            &ComboboxConnect.ignore_trigger/1,
            &ComboboxConnect.ignore_clear_trigger/1,
            &ComboboxConnect.ignore_positioner/1,
            &ComboboxConnect.ignore_content/1,
            &ComboboxConnect.ignore_list/1,
            &ComboboxConnect.ignore_item_group/1,
            &ComboboxConnect.ignore_item_group_label/1,
            &ComboboxConnect.ignore_item/1,
            &ComboboxConnect.ignore_item_text/1,
            &ComboboxConnect.ignore_item_indicator/1,
            &ComboboxConnect.ignore_empty/1
          ] do
        assert %JS{} = fun.(base)
      end
    end
  end

  describe "PinInput.Connect" do
    test "ignore helpers" do
      id = "pin"

      assert %JS{} = PinConnect.ignore_root(%{id: id})
      assert %JS{} = PinConnect.ignore_label(%{id: id})
      assert %JS{} = PinConnect.ignore_hidden_input(%{id: id, name: "pin", value: "1"})
      assert %JS{} = PinConnect.ignore_control(%{id: id})
      assert %JS{} = PinConnect.ignore_input(%{id: id, index: 0, aria_label: "Digit 1"})
    end
  end

  describe "SignaturePad.Connect" do
    test "ignore helpers" do
      id = "sig"
      dir = "ltr"

      assert %JS{} = SigConnect.ignore_root(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_label(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_control(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_segment(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_path(%{id: id, index: 0})
      assert %JS{} = SigConnect.ignore_guide(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_clear_trigger(%{id: id, dir: dir})
      assert %JS{} = SigConnect.ignore_hidden_input(%{id: id, dir: dir, name: "sig"})
      assert %JS{} = SigConnect.ignore_error(%{id: id, index: 0})
    end
  end
end
