defmodule Corex.Pagination.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "pagination",
    parts: [
      :root,
      :previous_trigger,
      :next_trigger
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Pagination.Translation, as: PaginationTranslation

  alias Corex.Selectors

  alias Phoenix.LiveView.JS

  @spec props(map()) :: map()
  def props(assigns) do
    %{
      "id" => Map.get(assigns, :id),
      "data-count" => to_string(Map.get(assigns, :count)),
      "data-page" =>
        if(Map.get(assigns, :controlled), do: to_string(Map.get(assigns, :page)), else: nil),
      "data-default-page" =>
        if(Map.get(assigns, :controlled), do: nil, else: to_string(Map.get(assigns, :page))),
      "data-page-size" =>
        if(Map.get(assigns, :controlled_page_size),
          do: to_string(Map.get(assigns, :page_size)),
          else: nil
        ),
      "data-default-page-size" =>
        if(Map.get(assigns, :controlled_page_size),
          do: nil,
          else: to_string(Map.get(assigns, :page_size))
        ),
      "data-controlled" => presence_attr(Map.get(assigns, :controlled)),
      "data-controlled-page-size" => presence_attr(Map.get(assigns, :controlled_page_size)),
      "data-sibling-count" => to_string(Map.get(assigns, :sibling_count)),
      "data-boundary-count" => to_string(Map.get(assigns, :boundary_count)),
      "data-type" => Map.get(assigns, :type),
      "data-to" => link_base_to(assigns),
      "data-page-param" => Map.get(assigns, :page_param),
      "data-page-size-param" => Map.get(assigns, :page_size_param),
      "data-redirect" => Map.get(assigns, :redirect),
      "data-on-page-change" => Map.get(assigns, :on_page_change),
      "data-on-page-change-client" => Map.get(assigns, :on_page_change_client),
      "data-on-page-size-change" => Map.get(assigns, :on_page_size_change),
      "data-on-page-size-change-client" => Map.get(assigns, :on_page_size_change_client),
      "data-translation" => translation_json(assigns)
    }
    |> put_data_dir_attr_from_assigns(assigns)
  end

  defp link_base_to(%{to: to}) when is_binary(to) do
    if Corex.Url.allowed_href?(to), do: to
  end

  defp link_base_to(_), do: nil

  defp translation_json(assigns) do
    case Map.get(assigns, :translation) do
      %PaginationTranslation{} = t ->
        t
        |> PaginationTranslation.to_camel_map()
        |> Enum.reject(fn {_, v} -> v in [nil, ""] end)
        |> Map.new()
        |> then(fn
          m when map_size(m) == 0 -> nil
          m -> Corex.Dataset.encode_json(m)
        end)

      _ ->
        nil
    end
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("pagination", :root, assigns)
    |> put_dir_attr_from_assigns(assigns)
    |> maybe_put_aria_label(root_aria_label(Map.get(assigns, :id), Map.get(assigns, :aria_label)))
  end

  @spec previous_trigger(map()) :: map()
  def previous_trigger(assigns) do
    Connect.part("pagination", :previous_trigger, assigns, %{
      "data-pagination-part" => "prev",
      "type" => if(Map.get(assigns, :tag) == "link", do: nil, else: "button"),
      "role" => if(Map.get(assigns, :tag) == "link", do: "link", else: nil)
    })
    |> put_dir_attr_from_assigns(assigns)
    |> maybe_put_trigger_aria_label(
      Map.get(assigns, :aria_label),
      Map.get(assigns, :disabled),
      Map.get(assigns, :tag)
    )
    |> maybe_put_data_disabled(Map.get(assigns, :disabled))
    |> maybe_put_disabled(Map.get(assigns, :disabled) and Map.get(assigns, :tag) == "button")
    |> maybe_put_href(Map.get(assigns, :href))
    |> maybe_put_phx_link(Map.get(assigns, :tag), Map.get(assigns, :redirect))
  end

  @spec next_trigger(map()) :: map()
  def next_trigger(assigns) do
    Connect.part("pagination", :next_trigger, assigns, %{
      "data-pagination-part" => "next",
      "type" => if(Map.get(assigns, :tag) == "link", do: nil, else: "button"),
      "role" => if(Map.get(assigns, :tag) == "link", do: "link", else: nil)
    })
    |> put_dir_attr_from_assigns(assigns)
    |> maybe_put_trigger_aria_label(
      Map.get(assigns, :aria_label),
      Map.get(assigns, :disabled),
      Map.get(assigns, :tag)
    )
    |> maybe_put_data_disabled(Map.get(assigns, :disabled))
    |> maybe_put_disabled(Map.get(assigns, :disabled) and Map.get(assigns, :tag) == "button")
    |> maybe_put_href(Map.get(assigns, :href))
    |> maybe_put_phx_link(Map.get(assigns, :tag), Map.get(assigns, :redirect))
  end

  def ignore_ssr_page_item(a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("pagination", "item"),
      to: Selectors.css_id(Spec.id("pagination", :item, %{id: a.id, value: a.page}))
    )
  end

  @spec ssr_page_item(map()) :: map()
  def ssr_page_item(a) do
    %{
      "data-pagination-item" => a.id,
      "data-index" => to_string(a.page),
      "id" => Spec.id("pagination", :item, %{id: a.id, value: a.page}),
      "type" => if(a.tag == "link", do: nil, else: "button")
    }
    |> put_dir_attr_from_assigns(a)
    |> maybe_put_data_selected(a.selected)
    |> maybe_put_aria_current(a.selected)
    |> maybe_put_aria_label(a.aria_label)
    |> maybe_put_href(a.href)
    |> maybe_put_phx_link(a.tag, a.redirect)
  end

  def ignore_ssr_ellipsis(a) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("pagination", "ellipsis"),
      to: Selectors.css_id(Spec.id("pagination", :ellipsis, %{id: a.id, index: a.index}))
    )
  end

  @spec ssr_ellipsis(map()) :: map()
  def ssr_ellipsis(a) do
    %{
      "data-pagination-ellipsis" => a.id,
      "id" => Spec.id("pagination", :ellipsis, %{id: a.id, index: a.index})
    }
    |> put_dir_attr_from_assigns(a)
  end

  defp maybe_put_aria_label(attrs, nil), do: attrs
  defp maybe_put_aria_label(attrs, label), do: Map.put(attrs, "aria-label", label)

  defp maybe_put_trigger_aria_label(attrs, label, _, _), do: maybe_put_aria_label(attrs, label)

  defp root_aria_label(id, label) when is_binary(label) and label != "", do: "#{label} (#{id})"
  defp root_aria_label(id, _), do: "Pagination (#{id})"

  defp maybe_put_data_disabled(attrs, true), do: Map.put(attrs, "data-disabled", "")
  defp maybe_put_data_disabled(attrs, false), do: attrs

  defp maybe_put_disabled(attrs, true), do: Map.put(attrs, "disabled", "")
  defp maybe_put_disabled(attrs, false), do: attrs

  defp maybe_put_href(attrs, nil), do: attrs
  defp maybe_put_href(attrs, href), do: Map.put(attrs, "href", href)

  defp maybe_put_data_selected(attrs, true), do: Map.put(attrs, "data-selected", "")
  defp maybe_put_data_selected(attrs, false), do: attrs

  defp maybe_put_aria_current(attrs, true), do: Map.put(attrs, "aria-current", "page")
  defp maybe_put_aria_current(attrs, false), do: attrs

  defp maybe_put_phx_link(attrs, "link", "patch") do
    attrs
    |> Map.put("data-phx-link", "patch")
    |> Map.put("data-phx-link-state", "push")
  end

  defp maybe_put_phx_link(attrs, "link", "navigate") do
    attrs
    |> Map.put("data-phx-link", "redirect")
    |> Map.put("data-phx-link-state", "push")
  end

  defp maybe_put_phx_link(attrs, _tag, _redirect), do: attrs
end
