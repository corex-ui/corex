import { describe, expect, it } from "vitest";
import * as datePicker from "@zag-js/date-picker";
import {
  applyInputAriaIfNeeded,
  buildZagDatePickerTranslations,
  DatePicker,
} from "../../components/date-picker";

function datePickerDayViewTree(): HTMLElement {
  const host = document.createElement("div");
  host.id = "dp-perf";
  host.innerHTML = `
    <div data-date-picker-root></div>
    <div data-date-picker-control>
      <input data-date-picker-input />
    </div>
    <div data-date-picker-positioner>
      <div data-date-picker-content>
        <div data-date-picker-day-view>
          <div data-date-picker-view-control></div>
          <div data-date-picker-previous-trigger></div>
          <div data-date-picker-view-trigger></div>
          <div data-date-picker-next-trigger></div>
          <table><thead></thead><tbody></tbody></table>
        </div>
        <div data-date-picker-month-view hidden><table><tbody></tbody></table></div>
        <div data-date-picker-year-view hidden><table><tbody></tbody></table></div>
      </div>
    </div>
  `;
  return host;
}

describe("buildZagDatePickerTranslations", () => {
  it("maps open/close calendar labels to trigger", () => {
    const t = buildZagDatePickerTranslations({
      openCalendar: "Open",
      closeCalendar: "Close",
    });
    expect(t.trigger?.(false)).toBe("Open");
    expect(t.trigger?.(true)).toBe("Close");
  });

  it("formats week numbers from template", () => {
    const t = buildZagDatePickerTranslations({ weekNumber: "W__N__" });
    expect(t.weekNumberCell?.(3)).toBe("W3");
  });

  it("picks view-specific prev/next labels", () => {
    const t = buildZagDatePickerTranslations({
      previousTriggerDay: "Prev day",
      previousTriggerMonth: "Prev month",
      previousTriggerYear: "Prev year",
    });
    expect(t.previousTrigger?.("day")).toBe("Prev day");
    expect(t.previousTrigger?.("month")).toBe("Prev month");
    expect(t.previousTrigger?.("year")).toBe("Prev year");
  });

  it("builds placeholder object", () => {
    const t = buildZagDatePickerTranslations({
      placeholderDay: "DD",
      placeholderMonth: "MM",
      placeholderYear: "YYYY",
    });
    const placeholder = t.placeholder as
      (() => { day: string; month: string; year: string }) | undefined;
    expect(placeholder?.()).toEqual({ day: "DD", month: "MM", year: "YYYY" });
  });
});

describe("applyInputAriaIfNeeded", () => {
  it("sets aria-label from translation when no label part", () => {
    const root = document.createElement("div");
    root.dataset.translation = JSON.stringify({ input: "Birth date" });
    const input = document.createElement("input");
    applyInputAriaIfNeeded(root, [input], "single");
    expect(input.getAttribute("aria-label")).toBe("Birth date");
  });

  it("skips when label part exists", () => {
    const root = document.createElement("div");
    root.innerHTML = `<span data-date-picker-label>Date</span>`;
    root.dataset.translation = JSON.stringify({ input: "Birth date" });
    const input = document.createElement("input");
    applyInputAriaIfNeeded(root, [input], "single");
    expect(input.getAttribute("aria-label")).toBeNull();
  });

  it("skips range selection mode", () => {
    const root = document.createElement("div");
    root.dataset.translation = JSON.stringify({ input: "Range" });
    const input = document.createElement("input");
    applyInputAriaIfNeeded(root, [input], "range");
    expect(input.getAttribute("aria-label")).toBeNull();
  });
});

describe("DatePicker render", () => {
  it("reuses day table cells on repeated render", () => {
    const host = datePickerDayViewTree();
    const instance = new DatePicker(host, {
      id: host.id,
      selectionMode: "single",
      defaultOpen: true,
      defaultValue: [datePicker.parse("2024-06-15")],
    });
    instance.init();
    instance.render();

    const tbody = host.querySelector("tbody");
    const firstCell = tbody?.querySelector("td");
    expect(firstCell).toBeTruthy();

    instance.render();
    expect(tbody?.querySelector("td")).toBe(firstCell);

    instance.destroy();
  });

  it("reuses day table header row on repeated render", () => {
    const host = datePickerDayViewTree();
    const instance = new DatePicker(host, {
      id: host.id,
      selectionMode: "single",
      defaultOpen: true,
      defaultValue: [datePicker.parse("2024-06-15")],
    });
    instance.init();
    instance.render();

    const thead = host.querySelector("thead");
    const firstRow = thead?.querySelector("tr");
    expect(firstRow).toBeTruthy();

    instance.render();
    expect(thead?.querySelector("tr")).toBe(firstRow);

    instance.destroy();
  });
});
