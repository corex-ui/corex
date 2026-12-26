defmodule Corex.GoldenNormalizeTest do
  use ExUnit.Case, async: true

  alias CorexTest.Golden

  test "JSON object key order in HTML attributes does not affect snapshots" do
    otp28 =
      ~S(<div data-items="[{&quot;disabled&quot;:false,&quot;label&quot;:&quot;A&quot;,&quot;value&quot;:&quot;a&quot;}]" phx-mounted="[[&quot;ignore_attrs&quot;,{&quot;to&quot;:&quot;#list&quot;,&quot;attrs&quot;:[&quot;data-disabled&quot;]}]]"></div>)

    otp25 =
      ~S(<div data-items="[{&quot;value&quot;:&quot;a&quot;,&quot;label&quot;:&quot;A&quot;,&quot;disabled&quot;:false}]" phx-mounted="[[&quot;ignore_attrs&quot;,{&quot;attrs&quot;:[&quot;data-disabled&quot;],&quot;to&quot;:&quot;#list&quot;}]]"></div>)

    assert Golden.normalize(otp28) == Golden.normalize(otp25)
  end
end
