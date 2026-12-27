# Heroicon

Renders a [Heroicon](https://heroicons.com).

This component requires Tailwind and uses a Tailwind v4 plugin to generate
the `hero-*` utility classes. If you created your app with `mix corex.new` or
`phx.new` you should have it by default. If not, run:

    mix corex.heroicon

That adds the plugin to `assets/vendor` and instructs adding to your `app.css`:

    @plugin "../vendor/heroicons";

Ensure the `:heroicons` dependency is in your `mix.exs` (e.g.
`{:heroicons, github: "tailwindlabs/heroicons"}`).
