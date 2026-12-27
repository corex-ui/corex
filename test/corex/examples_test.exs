defmodule Corex.ExamplesTest do
  use CorexTest.ComponentCase, async: true

  test "compiled anatomy examples render" do
    for name <- Corex.Examples.names(), name != :file_upload_live do
      html = render_component(Function.capture(Corex.Examples, :"#{name}_example", 1), %{})
      assert html != ""
    end
  end

  test "file upload live example is compiled" do
    assert Code.ensure_loaded?(Corex.Examples)
    assert function_exported?(Corex.Examples, :file_upload_live_example, 1)
  end
end
