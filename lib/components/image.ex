defmodule Corex.Image do
  @moduledoc ~S'''
  Data struct for image slides in [`Corex.Carousel`](Corex.Carousel.html).

  Not a Phoenix component — there is no `<.image>` function. Use [`Corex.Image.new/2`](Corex.Image.html#new/2)
  to build `items` for a carousel image gallery; the carousel renders each entry as a plain HTML `<img>`.
  For custom slide markup (cards, blog posts, mixed content), pass arbitrary `items` and use
  `<:item :let={item}>` on [`<.carousel id="carousel-1">`](Corex.Carousel.html#carousel/1) instead.

  ## Anatomy

  ```heex
  <.carousel id="carousel-2" class="carousel" items={[
    Corex.Image.new("/images/beach.jpg", alt: "Beach"),
    Corex.Image.new("/images/fall.jpg", alt: "Fall")
  ]}>
    <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
    <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
  </.carousel>
  ```

  Events, forms, API, and styling live in the [image guide](components/image.html).
  '''

  @enforce_keys [:src]
  defstruct [:src, :alt, :class]

  @type t :: %__MODULE__{
          src: String.t(),
          alt: String.t(),
          class: String.t() | nil
        }

  @doc """
  Builds an image slide value for carousel `items`.

  ## Examples

      Corex.Image.new(~p"/images/beach.jpg", alt: "Beach")
  """
  @spec new(String.t(), keyword()) :: t()
  def new(src, opts \\ []) when is_binary(src) do
    %__MODULE__{
      src: src,
      alt: Keyword.get(opts, :alt, ""),
      class: Keyword.get(opts, :class)
    }
  end
end
