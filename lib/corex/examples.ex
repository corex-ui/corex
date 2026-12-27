defmodule Corex.Examples do
  @moduledoc """
  Compiled anatomy examples for each Corex component.
  """

  use Phoenix.Component
  use Corex

  @names [
    :accordion,
    :action,
    :angle_slider,
    :avatar,
    :carousel,
    :checkbox,
    :clipboard,
    :code,
    :collapsible,
    :color_picker,
    :combobox,
    :data_list,
    :data_table,
    :date_picker,
    :dialog,
    :editable,
    :file_upload,
    :file_upload_live,
    :floating_panel,
    :heroicon,
    :hidden_input,
    :image,
    :listbox,
    :marquee,
    :menu,
    :native_input,
    :navigate,
    :number_input,
    :pagination,
    :password_input,
    :pin_input,
    :radio_group,
    :select,
    :signature_pad,
    :slider,
    :switch,
    :tabs,
    :tags_input,
    :timer,
    :toast,
    :toggle,
    :toggle_group,
    :tooltip,
    :tree_view
  ]

  @spec names() :: [atom()]
  def names, do: @names

  @spec accordion_example(map()) :: Phoenix.LiveView.Rendered.t()
  def accordion_example(assigns) do
    ~H"""
      <.accordion
        id="faq"
      class="accordion"
      items={
        Corex.Content.new([    %{value: "lorem", label: "Lorem ipsum dolor sit amet", content: "Consectetur adipiscing elit."},
          %{value: "duis", label: "Duis dictum gravida odio ac pharetra?", content: "Nullam eget vestibulum ligula."},
          %{value: "donec", label: "Donec condimentum ex mi", content: "Congue molestie ipsum gravida a."}
        ])
      }
      />
      
    """
  end

  @spec action_example(map()) :: Phoenix.LiveView.Rendered.t()
  def action_example(assigns) do
    ~H"""
      <.action class="button">Send!</.action>

      <.action class="button" phx-click="go">Send!</.action>

      <.action class="button" type="submit">Save</.action>

      <.action class="button" aria_label="Close dialog">
        <.heroicon name="hero-x-mark" aria-hidden="true" />
      </.action>
      
    """
  end

  @spec angle_slider_example(map()) :: Phoenix.LiveView.Rendered.t()
  def angle_slider_example(assigns) do
    ~H"""
      <.angle_slider id="angle-slider-1" class="angle-slider">
        <:label>Angle</:label>
      </.angle_slider>
      
    """
  end

  @spec avatar_example(map()) :: Phoenix.LiveView.Rendered.t()
  def avatar_example(assigns) do
    ~H"""
      <.avatar id="avatar-1" src="" class="avatar">
        <:fallback>
          <span class="font-semibold">AB</span>
        </:fallback>
      </.avatar>
      
    """
  end

  @spec carousel_example(map()) :: Phoenix.LiveView.Rendered.t()
  def carousel_example(assigns) do
    ~H"""
      <.carousel id="carousel-1"
        items={[
          Corex.Image.new("/images/beach.jpg", alt: "Beach"),
          Corex.Image.new("/images/fall.jpg", alt: "Fall"),
          Corex.Image.new("/images/sand.jpg", alt: "Sand"),
          Corex.Image.new("/images/star.jpg", alt: "Star"),
          Corex.Image.new("/images/winter.jpg", alt: "Winter")
        ]}
        class="carousel"
      >
        <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
        <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
      </.carousel>
      
    """
  end

  @spec checkbox_example(map()) :: Phoenix.LiveView.Rendered.t()
  def checkbox_example(assigns) do
    ~H"""
      <.checkbox
        id="terms" class="checkbox">
        <:label>Option</:label>
        <:indicator>
          <.heroicon name="hero-check" />
        </:indicator>
      </.checkbox>
      
    """
  end

  @spec clipboard_example(map()) :: Phoenix.LiveView.Rendered.t()
  def clipboard_example(assigns) do
    ~H"""
      <.clipboard id="clipboard-1" class="clipboard" value="hello@example.com">
        <:label>Email</:label>
        <:copy>
          <.heroicon name="hero-clipboard" />
        </:copy>
        <:copied>
          <.heroicon name="hero-check" />
        </:copied>
      </.clipboard>
      
    """
  end

  @spec code_example(map()) :: Phoenix.LiveView.Rendered.t()
  def code_example(assigns) do
    ~H"""
      <.code code="def hello, do: :world" />
      
    """
  end

  @spec collapsible_example(map()) :: Phoenix.LiveView.Rendered.t()
  def collapsible_example(assigns) do
    ~H"""
      <.collapsible id="collapsible-1" class="collapsible">
        <:trigger>Toggle</:trigger>
        <:content>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </:content>
      </.collapsible>
      
    """
  end

  @spec color_picker_example(map()) :: Phoenix.LiveView.Rendered.t()
  def color_picker_example(assigns) do
    ~H"""
      <.color_picker
        id="color-picker-1"
        value="rgb(25, 9, 192, 0.9)"
        presets={["#ff0000", "#00ff00", "#0000ff", "rgb(25, 9, 192, 0.9)"]}
        class="color-picker">
        <:label>Select Color (RGBA)</:label>
      </.color_picker>
      
    """
  end

  @spec combobox_example(map()) :: Phoenix.LiveView.Rendered.t()
  def combobox_example(assigns) do
    ~H"""
      <.combobox
            id="combobox-1"
            class="combobox"
            translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
            items={Corex.List.new([
              %{label: "France", value: "fra"},
              %{label: "Belgium", value: "bel"},
              %{label: "Germany", value: "deu"},
              %{label: "Netherlands", value: "nld"},
              %{label: "Switzerland", value: "che"},
              %{label: "Austria", value: "aut"}
            ])}
          >
            <:trigger>
              <.heroicon name="hero-chevron-down" />
            </:trigger>
          </.combobox>
      
    """
  end

  @spec data_list_example(map()) :: Phoenix.LiveView.Rendered.t()
  def data_list_example(assigns) do
    ~H"""
      <.data_list
        class="data-list"
        items={
          Corex.Content.new([
            %{
              label: "Lorem ipsum dolor sit amet",
              content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."
            },
            %{
              label: "Duis dictum gravida odio ac pharetra?",
              content: "Nullam eget vestibulum ligula, at interdum tellus."
            },
            %{
              label: "Donec condimentum ex mi",
              content: "Congue molestie ipsum gravida a. Sed ac eros luctus."
            }
          ])
        }
      />
      
    """
  end

  @spec data_table_example(map()) :: Phoenix.LiveView.Rendered.t()
  def data_table_example(assigns) do
    ~H"""
    <.data_table id="basic-table" class="data-table" rows={[%{id: 1, name: "Ada", role: "admin", email: "ada@example.com"}]}>
      <:col :let={row} label="ID">{row.id}</:col>
      <:col :let={row} label="Name">{row.name}</:col>
      <:col :let={row} label="Role">{row.role}</:col>
      <:col :let={row} label="Email">{row.email}</:col>
    </.data_table>
    """
  end

  @spec date_picker_example(map()) :: Phoenix.LiveView.Rendered.t()
  def date_picker_example(assigns) do
    ~H"""
      <.date_picker id="date-picker-1">
        <:label>Select a date</:label>
        <:trigger>
          <.heroicon name="hero-calendar" />
        </:trigger>
               <:previous_trigger>
              <.heroicon name="hero-chevron-left" class="icon" />
            </:previous_trigger>
            <:next_trigger>
              <.heroicon name="hero-chevron-right" class="icon" />
            </:next_trigger>
      </.date_picker>
      
    """
  end

  @spec dialog_example(map()) :: Phoenix.LiveView.Rendered.t()
  def dialog_example(assigns) do
    ~H"""
      <.dialog id="dialog-1" class="dialog">
        <:trigger>Open</:trigger>
        <:content>
          <p>Minimal content.</p>
        </:content>
        <:close_trigger>
          <.heroicon name="hero-x-mark" class="icon" />
        </:close_trigger>
      </.dialog>
      
    """
  end

  @spec editable_example(map()) :: Phoenix.LiveView.Rendered.t()
  def editable_example(assigns) do
    ~H"""
      <.editable id="editable-1" value="Click to edit" class="editable">
      </.editable>
      
    """
  end

  @spec file_upload_example(map()) :: Phoenix.LiveView.Rendered.t()
  def file_upload_example(assigns) do
    ~H"""
      <.file_upload id="file-upload-1" name="document" class="file-upload">
        <:close>
          <.heroicon name="hero-x-mark" />
        </:close>
      </.file_upload>
      
    """
  end

  @spec file_upload_live_example(map()) :: Phoenix.LiveView.Rendered.t()
  def file_upload_live_example(assigns) do
    ~H"""
    <.file_upload_live upload={@upload} upload_name={:document} class="file-upload">
      <:close>
        <.heroicon name="hero-x-mark" />
      </:close>
    </.file_upload_live>
    """
  end

  @spec floating_panel_example(map()) :: Phoenix.LiveView.Rendered.t()
  def floating_panel_example(assigns) do
    ~H"""
      <.floating_panel id="floating-panel-1" class="floating-panel">
        <:trigger class="button ui-size-sm">
          <span data-closed>Open panel</span>
          <span data-open>Close panel</span>
        </:trigger>
        <:title>Panel</:title>
        <:minimize_trigger>
          <.heroicon name="hero-arrow-down-left" class="icon" />
        </:minimize_trigger>
        <:maximize_trigger>
          <.heroicon name="hero-arrows-pointing-out" class="icon" />
        </:maximize_trigger>
        <:default_trigger>
          <.heroicon name="hero-rectangle-stack" class="icon" />
        </:default_trigger>
        <:close_trigger>
          <.heroicon name="hero-x-mark" class="icon" />
        </:close_trigger>
        <:content>
          <p>
            Congue molestie ipsum gravida a. Sed ac eros luctus, cursus turpis
            non, pellentesque elit. Pellentesque sagittis fermentum.
          </p>
        </:content>
      </.floating_panel>
      
    """
  end

  @spec heroicon_example(map()) :: Phoenix.LiveView.Rendered.t()
  def heroicon_example(assigns) do
    ~H"""
    <.heroicon name="hero-sparkles" class="icon" />
    """
  end

  @spec hidden_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def hidden_input_example(assigns) do
    ~H"""
    <.hidden_input id="user-id" name="user[id]" value="1" />
    """
  end

  @spec image_example(map()) :: Phoenix.LiveView.Rendered.t()
  def image_example(assigns) do
    ~H"""
    <.carousel id="carousel-2" class="carousel" items={[
      Corex.Image.new("/images/beach.jpg", alt: "Beach"),
      Corex.Image.new("/images/fall.jpg", alt: "Fall")
    ]}>
      <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
      <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
    </.carousel>
    """
  end

  @spec listbox_example(map()) :: Phoenix.LiveView.Rendered.t()
  def listbox_example(assigns) do
    ~H"""
      <.listbox id="listbox-1" class="listbox" items={
        Corex.List.new([
          %{label: "France", value: "fra"},
          %{label: "Belgium", value: "bel"},
          %{label: "Germany", value: "deu"},
          %{label: "Netherlands", value: "nld"},
          %{label: "Switzerland", value: "che"},
          %{label: "Austria", value: "aut"}
        ])
      }>
        <:label>Choose a country</:label>
      </.listbox>
      
    """
  end

  @spec marquee_example(map()) :: Phoenix.LiveView.Rendered.t()
  def marquee_example(assigns) do
    ~H"""
      <.marquee id="marquee-1"
        class="marquee"
        items={[
          %{name: "Apple", logo: "🍎"},
          %{name: "Banana", logo: "🍌"},
          %{name: "Cherry", logo: "🍒"}
        ]}
        duration={20}
        spacing="2rem"
        pause_on_interaction
      >
        <:item :let={item}>
          <span>{item.logo}</span>
          <span>{item.name}</span>
        </:item>
      </.marquee>
      
    """
  end

  @spec menu_example(map()) :: Phoenix.LiveView.Rendered.t()
  def menu_example(assigns) do
    ~H"""
      <.menu id="menu-1"
        class="menu"
        items={[
          %Corex.Tree.Item{
            value: "edit",
            label: "Edit"
          },
          %Corex.Tree.Item{
            value: "duplicate",
            label: "Duplicate"
          },
          %Corex.Tree.Item{
            value: "delete",
            label: "Delete"
          }
        ]}
      >
        <:trigger>Actions</:trigger>
        <:indicator>
          <.heroicon name="hero-chevron-down" />
        </:indicator>
      </.menu>
      
    """
  end

  @spec native_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def native_input_example(assigns) do
    ~H"""
      <.native_input id="user-name" type="text" name="user[name]" class="native-input">
        <:label>Name</:label>
      </.native_input>
      
    """
  end

  @spec navigate_example(map()) :: Phoenix.LiveView.Rendered.t()
  def navigate_example(assigns) do
    ~H"""
      <.navigate to="/about">About</.navigate>
      <.navigate to={"/dashboard"} type="navigate">Dashboard</.navigate>
      <.navigate to={"/items"} type="patch">Filter</.navigate>
      <.navigate to="https://example.com" external>
        External
        <.heroicon name="hero-arrow-top-right-on-square" />
      </.navigate>
      <.navigate to="/file.pdf" download="report.pdf">
        Download PDF
        <.heroicon name="hero-arrow-down-tray" />
      </.navigate>
      <.navigate to="/profile" aria_label="View profile">
        <.heroicon name="hero-user" />
      </.navigate>
      
    """
  end

  @spec number_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def number_input_example(assigns) do
    ~H"""
      <.number_input id="number-input-1" class="number-input">
        <:label>Quantity</:label>
        <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
        <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
      </.number_input>
      
    """
  end

  @spec pagination_example(map()) :: Phoenix.LiveView.Rendered.t()
  def pagination_example(assigns) do
    ~H"""
      <.pagination id="pagination-1" class="pagination" count={95} page_size={10}>
        <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
        <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
        <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
      </.pagination>
      
    """
  end

  @spec password_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def password_input_example(assigns) do
    ~H"""
      <.password_input id="password-input-1" class="password-input">
        <:label>Password</:label>
        <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
        <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
      </.password_input>
      
    """
  end

  @spec pin_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def pin_input_example(assigns) do
    ~H"""
      <.pin_input id="pin-input-1" count={4} class="pin-input">
        <:label>Code</:label>
      </.pin_input>
      
    """
  end

  @spec radio_group_example(map()) :: Phoenix.LiveView.Rendered.t()
  def radio_group_example(assigns) do
    ~H"""
      <.radio_group
        id="radio-group-1"
        name="rg-minimal"
        class="radio-group"
        items={[
          %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
          %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
          %{value: "donec", label: "Donec condimentum ex mi"}
        ]}
      >
        <:label>Choose one</:label>
      </.radio_group>
      
    """
  end

  @spec select_example(map()) :: Phoenix.LiveView.Rendered.t()
  def select_example(assigns) do
    ~H"""
      <.select
        id="select-1"
        class="select"
        items={Corex.List.new([
          %{label: "France", value: "fra", disabled: true},
          %{label: "Belgium", value: "bel"},
          %{label: "Germany", value: "deu"},
          %{label: "Netherlands", value: "nld"},
          %{label: "Switzerland", value: "che"},
          %{label: "Austria", value: "aut"}
        ])}
      >
        <:trigger>
          <.heroicon name="hero-chevron-down" />
        </:trigger>
      </.select>
      
    """
  end

  @spec signature_pad_example(map()) :: Phoenix.LiveView.Rendered.t()
  def signature_pad_example(assigns) do
    ~H"""
      <.signature_pad id="signature-pad-1" class="signature-pad">
        <:label>Sign here</:label>
        <:clear_trigger>
          <.heroicon name="hero-x-mark" />
        </:clear_trigger>
      </.signature_pad>
      
    """
  end

  @spec slider_example(map()) :: Phoenix.LiveView.Rendered.t()
  def slider_example(assigns) do
    ~H"""
      <.slider id="slider-1" class="slider">
        <:label>Volume</:label>
      </.slider>
      
    """
  end

  @spec switch_example(map()) :: Phoenix.LiveView.Rendered.t()
  def switch_example(assigns) do
    ~H"""
      <.switch id="switch-1" class="switch" aria_label="Enable notifications" />
      
    """
  end

  @spec tabs_example(map()) :: Phoenix.LiveView.Rendered.t()
  def tabs_example(assigns) do
    ~H"""
      <.tabs id="tabs-1"
        class="tabs"
        items={Corex.Content.new([
          [label: "Lorem", content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."],
          [label: "Duis", content: "Nullam eget vestibulum ligula, at interdum tellus."],
          [label: "Donec", content: "Congue molestie ipsum gravida a. Sed ac eros luctus."]
        ])}
      />
      
    """
  end

  @spec tags_input_example(map()) :: Phoenix.LiveView.Rendered.t()
  def tags_input_example(assigns) do
    ~H"""
      <.tags_input id="tags-input-1" class="tags-input" value={["alpha", "beta"]}>
        <:close><.heroicon name="hero-x-mark" /></:close>
      </.tags_input>
      
    """
  end

  @spec timer_example(map()) :: Phoenix.LiveView.Rendered.t()
  def timer_example(assigns) do
    ~H"""
      <.timer id="timer-1" start_ms={60_000} class="timer" />
      
    """
  end

  @spec toast_example(map()) :: Phoenix.LiveView.Rendered.t()
  def toast_example(assigns) do
    ~H"""
    <.toast_group id="layout-toast" flash={%{}} class="toast">
      <:loading>
        <.heroicon name="hero-arrow-path" />
      </:loading>
    </.toast_group>
    """
  end

  @spec toggle_example(map()) :: Phoenix.LiveView.Rendered.t()
  def toggle_example(assigns) do
    ~H"""
      <.toggle id="toggle-1" class="toggle">
        lorem
      </.toggle>
      
    """
  end

  @spec toggle_group_example(map()) :: Phoenix.LiveView.Rendered.t()
  def toggle_group_example(assigns) do
    ~H"""
      <.toggle_group id="toggle-group-1" class="toggle-group">
        <:item value="lorem">Lorem</:item>
        <:item value="duis">Duis</:item>
        <:item value="donec">Donec</:item>
      </.toggle_group>
      
    """
  end

  @spec tooltip_example(map()) :: Phoenix.LiveView.Rendered.t()
  def tooltip_example(assigns) do
    ~H"""
      <.tooltip id="tooltip-1" class="tooltip" show_arrow={false}>
        <:trigger>Hover me</:trigger>
        <:content>Tooltip content</:content>
      </.tooltip>
      
    """
  end

  @spec tree_view_example(map()) :: Phoenix.LiveView.Rendered.t()
  def tree_view_example(assigns) do
    ~H"""
      <.tree_view
        id="docs-tree"
        class="tree-view"
        items={
          Corex.Tree.new([
            %{label: "Components", value: "components", children: [
              %{label: "Accordion", value: "accordion"},
              %{label: "Checkbox", value: "checkbox"},
              %{label: "Tree view", value: "tree-view"}
            ]},
            %{label: "Form", value: "form"},
            %{label: "Tree", value: "tree", children: [%{label: "Tree.Item", value: "tree-item"}]}
          ])
        }
      />
      
    """
  end
end
