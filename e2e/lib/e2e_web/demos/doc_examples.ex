defmodule E2eWeb.Demos.DocExamples do
  def code_carousel_gallery_items do
    ~S"""
    [
      Corex.Image.new("/images/beach.jpg", alt: "Beach"),
      Corex.Image.new("/images/fall.jpg", alt: "Fall"),
      Corex.Image.new("/images/sand.jpg", alt: "Sand"),
      Corex.Image.new("/images/star.jpg", alt: "Star"),
      Corex.Image.new("/images/winter.jpg", alt: "Winter")
    ]
    """
  end

  def code_radio_items do
    ~S"""
    [
      %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
      %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
      %{value: "donec", label: "Donec condimentum ex mi"}
    ]
    """
  end

  def code_carousel_posts do
    ~S"""
    [
      %{title: "Lorem ipsum dolor sit amet", description: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."},
      %{title: "Duis dictum gravida odio ac pharetra?", description: "Nullam eget vestibulum ligula, at interdum tellus."},
      %{title: "Donec condimentum ex mi", description: "Congue molestie ipsum gravida a. Sed ac eros luctus."}
    ]
    """
  end

  def content_items do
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
  end

  def content_items_with_values do
    Corex.Content.new([
      %{
        value: "lorem",
        label: "Lorem ipsum dolor sit amet",
        content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."
      },
      %{
        value: "duis",
        label: "Duis dictum gravida odio ac pharetra?",
        content: "Nullam eget vestibulum ligula, at interdum tellus."
      },
      %{
        value: "donec",
        label: "Donec condimentum ex mi",
        content: "Congue molestie ipsum gravida a. Sed ac eros luctus."
      }
    ])
  end

  def content_items_with_meta do
    Corex.Content.new([
      %{
        value: "lorem",
        label: "Lorem ipsum dolor sit amet",
        content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique.",
        meta: %{indicator: "hero-arrow-long-right", icon: "hero-chat-bubble-left-right"}
      },
      %{
        value: "duis",
        label: "Duis dictum gravida odio ac pharetra?",
        content: "Nullam eget vestibulum ligula, at interdum tellus.",
        meta: %{indicator: "hero-chevron-right", icon: "hero-device-phone-mobile"}
      },
      %{
        value: "donec",
        label: "Donec condimentum ex mi",
        content: "Congue molestie ipsum gravida a. Sed ac eros luctus.",
        meta: %{indicator: "hero-chevron-double-right", icon: "hero-phone"}
      }
    ])
  end

  def pagination_defaults do
    %{count: 100, page_size: 10, page: 1}
  end

  def radio_items do
    [
      %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
      %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
      %{value: "donec", label: "Donec condimentum ex mi"}
    ]
  end

  def event_handler_snippet(event, param_clause \\ "params") do
    """
    def handle_event("#{event}", #{param_clause}, socket) do
      IO.inspect(params, label: "#{event}")
      {:noreply, socket}
    end
    """
    |> String.trim()
  end

  def event_handlers_snippet(handlers) when is_list(handlers) do
    Enum.map_join(handlers, "\n\n", fn {event, param_clause} ->
      event_handler_snippet(event, param_clause)
    end)
  end
end
