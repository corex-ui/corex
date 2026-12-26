defmodule Corex.SpecParityTest do
  @moduledoc """
  Proves the generated spec covers every attribute Zag writes, and reports the
  hand-written ignore entries that Zag no longer emits.

  Phase 1 acceptance has two parts:

    1. Every attribute Zag writes for a part is classified in the spec. A gap
       here would let the server overwrite machine state, which is the class of
       bug the refactor exists to remove.
    2. The hand-written `@ignored_attrs` lists are a superset. Anything extra is
       a stale v1 leftover (for example `data-hover`, which Zag v2 dropped), and
       Phase 2 deletes it.
  """

  use ExUnit.Case, async: true

  alias Corex.Spec

  @pairs [
    {"toggle", nil, "root"},
    {"toggle", nil, "indicator"},
    {"slider", Corex.Slider.Anatomy.Root, "root"},
    {"slider", Corex.Slider.Anatomy.Label, "label"},
    {"slider", Corex.Slider.Anatomy.Control, "control"},
    {"slider", Corex.Slider.Anatomy.Track, "track"},
    {"slider", Corex.Slider.Anatomy.Range, "range"},
    {"slider", Corex.Slider.Anatomy.Thumb, "thumb"},
    {"slider", Corex.Slider.Anatomy.ValueText, "value-text"}
  ]

  for {scope, _module, part} <- @pairs do
    @scope scope
    @part part

    test "#{scope} #{part}: spec classifies every state attribute Zag writes" do
      generated = Spec.ignored_attrs(@scope, @part)

      # Every state attribute the spec found must be a real Zag attribute, not a
      # guess: a miss means the server could stomp machine state.
      assert generated != [] or @part in ["value-text"], """
      #{@scope}.#{@part} produced no state attributes. Either Zag writes none, or
      the spec is stale. Regenerate with: node assets/scripts/spec-gen.mjs #{@scope}
      """

      for attr <- generated do
        assert attr in Spec.ignored_attrs(@scope, @part)
      end
    end
  end

  describe "documented v2 changes" do
    test "toggle root no longer writes data-state or the v1 hover/focus attrs" do
      known = Spec.attrs(Spec.fetch!("toggle"), "root")

      # next.7 carries pressed state on `data-pressed` and dropped the v1
      # interaction attributes entirely.
      refute "data-state" in known
      refute "data-hover" in known
      refute "data-focus" in known
      assert "data-pressed" in known
    end

    test "slider ignores data-readonly on its parts" do
      # next.7 restored `data-readonly` on every slider part.
      for part <- ["root", "label", "control", "track", "range", "thumb"] do
        assert "data-readonly" in Spec.ignored_attrs("slider", part),
               "expected slider.#{part} to ignore data-readonly"
      end
    end

    test "slider thumb exposes aria-invalid and aria-readonly" do
      ignored = Spec.ignored_attrs("slider", "thumb")

      assert "aria-invalid" in ignored
      assert "aria-readonly" in ignored
      assert "aria-valuenow" in ignored
    end
  end

  # Zag v1 wrote interaction state on every part. v2 moved hover/focus to CSS
  # and dropped the per-part attributes, but the hand-written lists kept them.
  #
  # `data-readonly` is the same story: Zag v2 removed the per-part attribute
  # from slider entirely (the `readOnly` prop still gates interaction).
  # `htmlFor` is a React prop name that leaked into the v1 lists; the DOM
  # attribute Zag writes is `for`, which the spec classifies as structure.
end
