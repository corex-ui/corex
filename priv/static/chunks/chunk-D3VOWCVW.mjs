import {
  getBooleanValue
} from "./chunk-ZEER4TUN.mjs";

// lib/animation.ts
function prefersReducedMotion() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function readRequiredAttrString(el, dataAttr, label, fallback) {
  const raw = el.getAttribute(dataAttr);
  if (raw === null) {
    console.warn(`[corex] missing ${label} on #${el.id}, using default`);
    return fallback;
  }
  return raw;
}
function readRequiredAttrNumber(el, dataAttr, label, fallback) {
  const raw = el.getAttribute(dataAttr);
  if (raw === null) {
    console.warn(`[corex] missing ${label} on #${el.id}, using default`);
    return fallback;
  }
  const n = parseFloat(raw);
  if (Number.isNaN(n)) {
    console.warn(`[corex] invalid ${label} on #${el.id}, using default`);
    return fallback;
  }
  return n;
}
function readHeightAnimationOptions(el) {
  return {
    duration: readRequiredAttrNumber(
      el,
      "data-anim-height-duration",
      "data-anim-height-duration",
      200
    ),
    easing: readRequiredAttrString(
      el,
      "data-anim-height-easing",
      "data-anim-height-easing",
      "ease"
    ),
    opacityStart: readRequiredAttrNumber(
      el,
      "data-anim-height-opacity-start",
      "data-anim-height-opacity-start",
      0
    ),
    opacityEnd: readRequiredAttrNumber(
      el,
      "data-anim-height-opacity-end",
      "data-anim-height-opacity-end",
      1
    ),
    blockInteraction: getBooleanValue(el, "animHeightBlockInteraction") !== false
  };
}
function readScaleAnimationOptions(el) {
  return {
    duration: readRequiredAttrNumber(
      el,
      "data-anim-scale-duration",
      "data-anim-scale-duration",
      200
    ),
    easing: readRequiredAttrString(el, "data-anim-scale-easing", "data-anim-scale-easing", "ease"),
    opacityStart: readRequiredAttrNumber(
      el,
      "data-anim-scale-opacity-start",
      "data-anim-scale-opacity-start",
      0
    ),
    opacityEnd: readRequiredAttrNumber(
      el,
      "data-anim-scale-opacity-end",
      "data-anim-scale-opacity-end",
      1
    ),
    scaleStart: readRequiredAttrNumber(
      el,
      "data-anim-transform-scale-start",
      "data-anim-transform-scale-start",
      0.95
    ),
    scaleEnd: readRequiredAttrNumber(
      el,
      "data-anim-transform-scale-end",
      "data-anim-transform-scale-end",
      1
    ),
    blockInteraction: getBooleanValue(el, "animScaleBlockInteraction") !== false
  };
}
var rootPointerBlockCount = /* @__PURE__ */ new WeakMap();
function beginRootPointerBlock(root) {
  const c = (rootPointerBlockCount.get(root) ?? 0) + 1;
  rootPointerBlockCount.set(root, c);
  if (c === 1) {
    root.style.pointerEvents = "none";
  }
}
function endRootPointerBlock(root) {
  const c = (rootPointerBlockCount.get(root) ?? 0) - 1;
  if (c <= 0) {
    rootPointerBlockCount.delete(root);
    root.style.removeProperty("pointer-events");
  } else {
    rootPointerBlockCount.set(root, c);
  }
}
function applyScaleClosedStyles(el, opts, features) {
  const isBackdrop = el.hasAttribute("data-dialog-backdrop");
  const sc = features?.scale !== false && !isBackdrop && (opts.scaleStart !== opts.scaleEnd || opts.scaleStart !== 1 || opts.scaleEnd !== 1);
  el.style.opacity = String(opts.opacityStart);
  if (sc) {
    el.style.transform = `scale(${opts.scaleStart})`;
  } else {
    el.style.removeProperty("transform");
  }
}
function applyHeightClosedStyles(el, opts) {
  el.style.opacity = String(opts.opacityStart);
  el.style.height = "0px";
  el.style.overflow = "hidden";
  el.style.removeProperty("transform");
}
function stripHiddenFromProps(props) {
  const next = { ...props };
  delete next.hidden;
  return next;
}
function clearOpenStyles(el) {
  el.style.opacity = "";
  el.style.height = "";
  el.style.overflow = "";
  el.style.removeProperty("transform");
}
function prepareInitialHeightState(rootEl, selector, opts) {
  rootEl.querySelectorAll(selector).forEach((el) => {
    if (el.dataset.state === "open") {
      clearOpenStyles(el);
    } else {
      applyHeightClosedStyles(el, opts);
    }
  });
}
function prepareInitialScaleState(rootEl, selector, opts, closedStyleFor) {
  rootEl.querySelectorAll(selector).forEach((el) => {
    if (el.dataset.state === "open") {
      clearOpenStyles(el);
    } else {
      applyScaleClosedStyles(el, opts, closedStyleFor?.(el));
    }
  });
}
function runOpenStateTransitionsHeight(args) {
  const { rootEl, selector, opts, isOpen, wasOpen } = args;
  const blockRoot = opts.blockInteraction ? rootEl : void 0;
  rootEl.querySelectorAll(selector).forEach((el) => {
    const previouslyOpen = wasOpen ? wasOpen(el) : el.dataset.state === "open";
    const nowOpen = isOpen(el);
    if (previouslyOpen === nowOpen) return;
    runHeightPanelAnimation(el, nowOpen, opts, blockRoot);
  });
}
function isJsAnimation(el) {
  return el.dataset.animation === "js";
}
function isInOpenValueList(value, openValues) {
  return !!value && openValues.includes(value);
}
function contentDatasetValue(contentEl) {
  return contentEl.dataset.value;
}
function closestPartValue(itemSelector) {
  return (contentEl) => contentEl.closest(itemSelector)?.dataset.value;
}
function runHeightOpenTransition(args) {
  const { el, selector, prevOpen, nextOpen, resolveValue } = args;
  if (!isJsAnimation(el)) return;
  runOpenStateTransitionsHeight({
    rootEl: el,
    selector,
    opts: readHeightAnimationOptions(el),
    wasOpen: (node) => isInOpenValueList(resolveValue(node), prevOpen),
    isOpen: (node) => isInOpenValueList(resolveValue(node), nextOpen)
  });
}
function prepareJsHeightInitialState(el, selector) {
  if (!isJsAnimation(el)) return;
  prepareInitialHeightState(el, selector, readHeightAnimationOptions(el));
}
function prepareJsScaleInitialState(el, selector, closedStyleFor) {
  if (!isJsAnimation(el)) return;
  prepareInitialScaleState(el, selector, readScaleAnimationOptions(el), closedStyleFor);
}
function runHeightPanelAnimation(targetEl, isOpening, opts, blockRoot) {
  targetEl.getAnimations().forEach((a) => a.cancel());
  const fromOp = isOpening ? opts.opacityStart : opts.opacityEnd;
  const toOp = isOpening ? opts.opacityEnd : opts.opacityStart;
  targetEl.style.overflow = "hidden";
  targetEl.style.height = "auto";
  const fullHeight = `${targetEl.scrollHeight}px`;
  if (prefersReducedMotion()) {
    targetEl.style.opacity = String(toOp);
    targetEl.style.height = isOpening ? fullHeight : "0px";
    if (!isOpening) {
      targetEl.style.height = "0px";
    } else {
      targetEl.style.removeProperty("height");
      targetEl.style.removeProperty("overflow");
      targetEl.style.removeProperty("opacity");
    }
    return targetEl.animate([], { duration: 0 });
  }
  targetEl.style.height = isOpening ? "0px" : fullHeight;
  const fromFrame = {
    opacity: fromOp,
    height: isOpening ? "0px" : fullHeight
  };
  const toFrame = {
    opacity: toOp,
    height: isOpening ? fullHeight : "0px"
  };
  if (blockRoot && opts.blockInteraction) {
    beginRootPointerBlock(blockRoot);
  }
  const anim = targetEl.animate([fromFrame, toFrame], {
    duration: opts.duration * 1e3,
    easing: opts.easing,
    fill: "forwards"
  });
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    anim.cancel();
    if (blockRoot && opts.blockInteraction) {
      endRootPointerBlock(blockRoot);
    }
    if (isOpening) {
      targetEl.style.height = "auto";
      targetEl.style.opacity = "";
      targetEl.style.overflow = "";
    } else {
      targetEl.style.height = "0px";
      targetEl.style.opacity = String(opts.opacityStart);
      targetEl.style.overflow = "hidden";
    }
  };
  anim.onfinish = () => {
    finish();
  };
  anim.oncancel = () => {
    finish();
  };
  return anim;
}
function runScaleAnimation(targetEl, isOpening, opts, blockRoot) {
  targetEl.getAnimations().forEach((a) => a.cancel());
  if (prefersReducedMotion()) {
    if (isOpening) {
      targetEl.style.removeProperty("opacity");
      targetEl.style.removeProperty("transform");
    } else {
      targetEl.style.opacity = String(opts.opacityStart);
      targetEl.style.transform = `scale(${opts.scaleStart})`;
    }
    return targetEl.animate([], { duration: 0 });
  }
  const isBackdrop = targetEl.hasAttribute("data-dialog-backdrop");
  const useScale = !isBackdrop && (opts.scaleStart !== opts.scaleEnd || opts.scaleStart !== 1 || opts.scaleEnd !== 1);
  const fromOp = isOpening ? opts.opacityStart : opts.opacityEnd;
  const toOp = isOpening ? opts.opacityEnd : opts.opacityStart;
  const fromS = isOpening ? opts.scaleStart : opts.scaleEnd;
  const toS = isOpening ? opts.scaleEnd : opts.scaleStart;
  const fromFrame = { opacity: fromOp };
  const toFrame = { opacity: toOp };
  if (useScale) {
    fromFrame.transform = `scale(${fromS})`;
    toFrame.transform = `scale(${toS})`;
  }
  if (blockRoot && opts.blockInteraction) {
    beginRootPointerBlock(blockRoot);
  }
  const anim = targetEl.animate([fromFrame, toFrame], {
    duration: opts.duration * 1e3,
    easing: opts.easing,
    fill: "forwards"
  });
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    anim.cancel();
    if (blockRoot && opts.blockInteraction) {
      endRootPointerBlock(blockRoot);
    }
    if (isOpening) {
      targetEl.style.opacity = "";
      targetEl.style.removeProperty("transform");
    } else {
      targetEl.style.opacity = String(opts.opacityStart);
      if (isBackdrop) {
        targetEl.style.removeProperty("transform");
      } else if (useScale) {
        targetEl.style.transform = `scale(${opts.scaleStart})`;
      } else {
        targetEl.style.removeProperty("transform");
      }
    }
  };
  anim.onfinish = () => {
    finish();
  };
  anim.oncancel = () => {
    finish();
  };
  return anim;
}

export {
  readScaleAnimationOptions,
  stripHiddenFromProps,
  isJsAnimation,
  contentDatasetValue,
  closestPartValue,
  runHeightOpenTransition,
  prepareJsHeightInitialState,
  prepareJsScaleInitialState,
  runScaleAnimation
};
