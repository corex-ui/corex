/**
 * Hand-maintained command table. Zag machines expose no runtime command
 * metadata, so this is the only manual input. Everything downstream is
 * generated from it.
 *
 * Commands call a machine API method. Queries use `respond_to`.
 */
export const COMMANDS = {
  accordion: {
    set_value: { api: "setValue", payload: ["value"] },
    value: { query: ["value"] },
    focused: { query: ["focusedValue"] },
    item_state: { query: ["itemState"] },
  },
  "angle-slider": {
    set_value: { api: "setValue", payload: ["value"] },
    value: { query: ["value"] },
  },
  avatar: {
    set_src: { api: "setSrc", payload: ["src"] },
    loaded: { query: ["loaded"] },
  },
  carousel: {
    play: { api: "play", payload: [] },
    pause: { api: "pause", payload: [] },
    scroll_next: { api: "scrollNext", payload: ["instant"] },
    scroll_prev: { api: "scrollPrev", payload: ["instant"] },
  },
  checkbox: {
    set_checked: { api: "setChecked", payload: ["checked"] },
    set_checked_many: { api: "setChecked", payload: ["ids", "checked"] },
    toggle_checked: { api: "toggleChecked", payload: [] },
  },
  clipboard: {
    copy: { api: "copy", payload: [] },
    set_value: { api: "setValue", payload: ["value"] },
  },
  collapsible: {
    set_open: { api: "setOpen", payload: ["open"] },
    open: { query: ["open", "disabled"] },
  },
  "color-picker": {
    set_value: { api: "setValue", payload: ["value"] },
  },
  combobox: {
    set_value: { api: "setValue", payload: ["value"] },
    set_open: { api: "setOpen", payload: ["open"] },
  },
  "date-picker": {
    set_value: { api: "setValue", payload: ["value"] },
  },
  dialog: {
    set_open: { api: "setOpen", payload: ["open"] },
  },
  editable: {
    set_value: { api: "setValue", payload: ["value"] },
  },
  "file-upload": {
    clear_files: { api: "clearFiles", payload: [] },
    clear_rejected: { api: "clearRejectedFiles", payload: [] },
    open: { api: "openFilePicker", payload: [] },
  },
  "floating-panel": {
    set_open: { api: "setOpen", payload: ["open"] },
  },
  listbox: {
    set_value: { api: "setValue", payload: ["value"] },
    value: { query: ["value"] },
  },
  marquee: {
    pause: { api: "pause", payload: [] },
    resume: { api: "resume", payload: [] },
    toggle_pause: { api: "togglePause", payload: [] },
  },
  menu: {
    set_open: { api: "setOpen", payload: ["open"] },
  },
  "number-input": {
    set_value: { api: "setValue", payload: ["value"] },
    clear_value: { api: "clearValue", payload: [] },
    increment: { api: "increment", payload: [] },
    decrement: { api: "decrement", payload: [] },
    set_to_min: { api: "setToMin", payload: [] },
    set_to_max: { api: "setToMax", payload: [] },
    focus: { api: "focus", payload: [] },
    state: { query: ["value", "focused"] },
  },
  pagination: {
    set_page: { api: "setPage", payload: ["page"] },
    set_page_size: { api: "setPageSize", payload: ["pageSize"] },
    go_to_next_page: { api: "goToNextPage", payload: [] },
    go_to_prev_page: { api: "goToPreviousPage", payload: [] },
    go_to_first_page: { api: "goToFirstPage", payload: [] },
    go_to_last_page: { api: "goToLastPage", payload: [] },
  },
  "password-input": {
    set_visible: { api: "setVisible", payload: ["visible"] },
    toggle_visible: { api: "toggleVisible", payload: [] },
    focus: { api: "focus", payload: [] },
  },
  "pin-input": {
    set_value: { api: "setValue", payload: ["value"] },
    clear: { api: "clearValue", payload: [] },
    value: { query: ["value"] },
  },
  "radio-group": {
    set_value: { api: "setValue", payload: ["value"] },
    clear_value: { api: "clearValue", payload: [] },
    focus: { api: "focus", payload: [] },
    value: { query: ["value"] },
  },
  select: {
    set_value: { api: "setValue", payload: ["value"] },
    set_open: { api: "setOpen", payload: ["open"] },
  },
  "signature-pad": {
    clear: { api: "clear", payload: [] },
  },
  slider: {
    set_value: { api: "setValue", payload: ["value"] },
    set_thumb_value: { api: "setThumbValue", payload: ["index", "value"] },
    increment: { api: "increment", payload: ["index"] },
    decrement: { api: "decrement", payload: ["index"] },
    value: { query: ["value"] },
  },
  switch: {
    set_checked: { api: "setChecked", payload: ["checked"] },
    toggle_checked: { api: "toggleChecked", payload: [] },
  },
  tabs: {
    set_value: { api: "setValue", payload: ["value"] },
  },
  "tags-input": {
    set_value: { api: "setValue", payload: ["value"] },
    clear_value: { api: "clearValue", payload: [] },
    add_value: { api: "addValue", payload: ["value"] },
    remove_value: { api: "removeValue", payload: ["value"] },
  },
  timer: {
    start: { api: "start", payload: [] },
    pause: { api: "pause", payload: [] },
    resume: { api: "resume", payload: [] },
    reset: { api: "reset", payload: [] },
    restart: { api: "restart", payload: [] },
    state: { query: ["time", "running"] },
  },
  toast: {
    create: { api: "create", payload: ["toast"] },
    update: { api: "update", payload: ["toast"] },
    remove: { api: "remove", payload: ["id"] },
    dismiss: { api: "dismiss", payload: ["id"] },
  },
  toggle: {
    set_pressed: { api: "setPressed", payload: ["pressed"] },
    toggle_pressed: { api: "togglePressed", payload: [] },
  },
  "toggle-group": {
    set_value: { api: "setValue", payload: ["value"] },
    value: { query: ["value"] },
  },
  tooltip: {
    set_open: { api: "setOpen", payload: ["open"] },
  },
  "tree-view": {
    set_expanded_value: { api: "setExpandedValue", payload: ["value"] },
    set_selected_value: { api: "setSelectedValue", payload: ["value"] },
    value: { query: ["selectedValue"] },
    expanded_value: { query: ["expandedValue"] },
  },
};

export function commandsFor(pkg) {
  return COMMANDS[pkg] ?? {};
}

export function eventName(scope, command) {
  return `corex:${scope}:${command.replaceAll("_", "-")}`;
}
