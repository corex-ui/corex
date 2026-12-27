// Presence animations are CSS-driven via data-state. Custom JS animators were
// removed in 0.3; keep the listeners so anatomy pages that dispatch change
// events still load without throwing.
document.addEventListener("my-accordion-changed", () => {});
document.addEventListener("my-tree-view-changed", () => {});
document.addEventListener("my-dialog-open-changed", () => {});
