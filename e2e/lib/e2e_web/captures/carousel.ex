defmodule CorexWeb.Carousel do
  use Phoenix.Component
  use E2eWeb.LiveCapture

  alias Corex.Carousel
  alias Corex.Heroicon

  @items [
    "/images/beach.jpg",
    "/images/fall.jpg",
    "/images/sand.jpg",
    "/images/star.jpg",
    "/images/winter.jpg"
  ]

  capture variants: [
            basic: %{
              id: "carousel-basic",
              class: "carousel",
              items: @items,
              previous_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-left" />)}],
              next_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-right" />)}]
            },
            loop: %{
              id: "carousel-loop",
              class: "carousel",
              items: @items,
              loop: true,
              previous_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-left" />)}],
              next_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-right" />)}]
            },
            vertical: %{
              id: "carousel-vertical",
              class: "carousel",
              items: @items,
              orientation: "vertical",
              previous_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-up" />)}],
              next_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-down" />)}]
            },
            slides_per_page: %{
              id: "carousel-multiple",
              class: "carousel",
              items: @items,
              slides_per_page: 2,
              previous_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-left" />)}],
              next_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-right" />)}]
            },
            auto_play: %{
              id: "carousel-autoplay",
              class: "carousel",
              items: @items,
              autoplay: true,
              previous_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-left" />)}],
              next_trigger: [%{inner_block: ~S(<.heroicon name="hero-arrow-right" />)}]
            }
          ]

  defdelegate carousel(assigns), to: Carousel
  defdelegate heroicon(assigns), to: Heroicon
end
