defmodule Corex.SpecTest do
  @moduledoc """
  Guards the generated specs against the installed Zag package.

  A spec is only useful if it still describes the machine that runs in the
  browser. These tests fail when Zag adds or removes an attribute and the spec
  has not been regenerated.
  """

  use ExUnit.Case, async: true

  alias Corex.Spec

  @pilots ["toggle", "slider"]

  describe "fetch!/1" do
    test "loads a generated spec" do
      spec = Spec.fetch!("toggle")

      assert spec.scope == "toggle"
      assert spec.package == "@zag-js/toggle"
      assert Map.has_key?(spec.parts, "root")
      assert Map.has_key?(spec.parts, "indicator")
    end

    test "raises with a regeneration hint for an unknown scope" do
      assert_raise ArgumentError, ~r/node assets\/scripts\/spec-gen\.mjs does-not-exist/, fn ->
        Spec.fetch!("does-not-exist")
      end
    end
  end

  describe "ignored_attrs/2" do
    test "returns only machine-owned attributes for the toggle root" do
      # next.7 dropped `data-state` from toggle; `data-pressed` carries it.
      assert Spec.ignored_attrs("toggle", "root") == [
               "aria-pressed",
               "data-disabled",
               "data-pressed"
             ]
    end

    test "returns the slider thumb state attributes" do
      ignored = Spec.ignored_attrs("slider", "thumb")

      assert "aria-valuenow" in ignored
      assert "aria-valuemin" in ignored
      assert "aria-valuemax" in ignored
      assert "role" not in ignored
      assert "tabindex" in ignored
    end

    test "returns an empty list for an unknown part" do
      assert Spec.ignored_attrs("toggle", "not-a-part") == []
    end
  end

  describe "spec coverage" do
    for scope <- @pilots do
      @scope scope

      test "every part of #{@scope} declares ownership for every attribute" do
        spec = Spec.fetch!(@scope)

        for {part, data} <- spec.parts, {attr, class} <- data.attrs do
          assert class in ["props", "state", "structure"],
                 "#{@scope}.#{part}.#{attr} has unknown ownership #{inspect(class)}"
        end
      end

      test "#{@scope} declares no v1 part markers" do
        spec = Spec.fetch!(@scope)

        for {part, data} <- spec.parts do
          refute Map.has_key?(data.attrs, "data-scope"),
                 "#{@scope}.#{part} still declares data-scope"

          refute Map.has_key?(data.attrs, "data-part"),
                 "#{@scope}.#{part} still declares data-part"

          assert is_binary(data.id) and data.id != ""
        end
      end
    end
  end

  describe "Zag parity" do
    test "the spec parts match the anatomy the browser will run" do
      for scope <- @pilots do
        spec = Spec.fetch!(scope)

        zag_parts =
          scope
          |> zag_anatomy_parts()
          |> MapSet.new()

        spec_parts = spec.parts |> Map.keys() |> MapSet.new()

        assert MapSet.equal?(spec_parts, zag_parts), """
        #{scope} spec is out of date with @zag-js/#{scope}.

        Missing from spec: #{inspect(MapSet.difference(zag_parts, spec_parts) |> Enum.sort())}
        Stale in spec:    #{inspect(MapSet.difference(spec_parts, zag_parts) |> Enum.sort())}

        Regenerate with: node assets/scripts/spec-gen.mjs #{scope}
        """
      end
    end
  end

  # Reads the anatomy from the installed package by asking Node, so the test
  # compares against the real machine rather than a copy of it.
  defp zag_anatomy_parts(scope) do
    script = """
    import { Window } from "happy-dom";
    const win = new Window({ url: "http://localhost/" });
    globalThis.window = win;
    globalThis.document = win.document;
    Object.defineProperty(globalThis, "navigator", { value: win.navigator, configurable: true });
    const mod = await import("@zag-js/#{scope}");
    console.log(JSON.stringify(Object.keys(mod.anatomy.build())));
    """

    {output, 0} = System.cmd("node", ["--input-type=module", "-e", script], cd: File.cwd!())
    output |> String.trim() |> Corex.Json.decode!()
  end
end
