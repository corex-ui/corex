import {
  connect,
  machine,
  group,
  createStore,
  type Props,
  type Api,
  type GroupProps,
  type GroupApi,
  type Store,
  type StoreProps,
  type Options,
  anatomy,
} from "@zag-js/toast";
import { VanillaMachine } from "@zag-js/vanilla";
import { Component, corexPart, partSelector, type SchemaOf, withSpecIds } from "../lib/core";
import { cloneTemplateChildren, getDir } from "../lib/util";

const toastParts = anatomy.build();

const DEFAULT_TOAST_ITEM_MARKUP = `
  <span data-toast-ghost-before></span>
  <div data-toast-content>
    <div data-toast-progressbar></div>
    <div data-toast-header>
      <div data-toast-loading-spinner style="display: none;"></div>
      <div data-toast-title></div>
      <button type="button" data-toast-close-trigger></button>
    </div>
    <div data-toast-description></div>
    <div data-toast-actions>
      <button type="button" data-toast-action-trigger hidden></button>
    </div>
  </div>
  <span data-toast-ghost-after></span>
`;

function mountToastItemMarkup(el: HTMLElement): void {
  const host = el.closest('[phx-hook="Toast"]') ?? el.parentElement?.parentElement;
  const template = host?.querySelector<HTMLElement>("[data-toast-item-template]");
  if (cloneTemplateChildren(template, el)) return;

  const fallback = document.createElement("div");
  fallback.innerHTML = DEFAULT_TOAST_ITEM_MARKUP;
  cloneTemplateChildren(fallback, el);
}

export function actionClassTokens(action: unknown): string[] {
  if (action == null || typeof action !== "object") return [];
  const cn = (action as { className?: unknown }).className;
  if (typeof cn !== "string") return [];
  return cn.trim().split(/\s+/).filter(Boolean);
}

function actionLabelHtml(action: unknown): boolean {
  return (
    action != null &&
    typeof action === "object" &&
    (action as { labelHtml?: unknown }).labelHtml === true
  );
}

export const toastGroups = new Map<string, ToastGroup>();
export const toastStores = new Map<string, Store>();

type ItemSchema = SchemaOf<typeof machine>;
type GroupSchema = SchemaOf<typeof group.machine>;

type ToastItemProps<T = unknown> = Props<T> & {
  parent: unknown;
  index: number;
  meta?: { loading?: boolean };
};

export class ToastItem<T = unknown> extends Component<ToastItemProps<T>, Api, ItemSchema> {
  private parts!: {
    title: HTMLElement;
    description: HTMLElement;
    close: HTMLElement;
    action: HTMLElement;
    ghostBefore: HTMLElement;
    ghostAfter: HTMLElement;
    progressbar: HTMLElement;
    loadingSpinner: HTMLElement;
  };

  private latestProps: ToastItemProps<T>;
  private hadAction = false;

  duration?: number | string;
  showLoading: boolean;

  constructor(el: HTMLElement, props: ToastItemProps<T>) {
    super(el, props);

    this.latestProps = props;
    this.duration = props.duration;
    this.showLoading = props.meta?.loading === true;
    this.hadAction = Boolean(props.action?.label);

    this.el.setAttribute(toastParts.root.attr, this.machine.scope.id ?? "");
    mountToastItemMarkup(this.el);

    this.parts = {
      title: this.el.querySelector(partSelector(toastParts.title))!,
      description: this.el.querySelector(partSelector(toastParts.description))!,
      close: this.el.querySelector(partSelector(toastParts.closeTrigger))!,
      action: this.el.querySelector(partSelector(toastParts.actionTrigger)) as HTMLElement,
      ghostBefore: this.el.querySelector(partSelector(corexPart("toast", "ghost-before")))!,
      ghostAfter: this.el.querySelector(partSelector(corexPart("toast", "ghost-after")))!,
      progressbar: this.el.querySelector(partSelector(corexPart("toast", "progressbar")))!,
      loadingSpinner: this.el.querySelector(partSelector(corexPart("toast", "loading-spinner")))!,
    };
  }

  updateProps(props: Partial<ToastItemProps<T>> & Record<string, unknown>): boolean {
    Object.assign(this.latestProps, props);
    return super.updateProps(props as Partial<ToastItemProps<T>>);
  }

  initMachine(props: Props<T>): VanillaMachine<ItemSchema> {
    return new VanillaMachine(machine, withSpecIds("toast", props));
  }

  initApi(): Api {
    return this.zagConnect(connect);
  }

  render() {
    this.spreadProps(this.el, this.api.getRootProps());
    this.spreadProps(this.parts.close, this.api.getCloseTriggerProps());
    this.spreadProps(this.parts.ghostBefore, this.api.getGhostBeforeProps());
    this.spreadProps(this.parts.ghostAfter, this.api.getGhostAfterProps());

    const toastGroup = this.el.closest('[phx-hook="Toast"]') as HTMLElement;

    // templates
    const loadingIconTemplate = toastGroup?.querySelector(
      "[data-loading-icon-template]"
    ) as HTMLElement;

    const closeIconTemplate = toastGroup?.querySelector(
      "[data-close-icon-template]"
    ) as HTMLElement;

    if (!cloneTemplateChildren(closeIconTemplate, this.parts.close)) {
      if (this.parts.close.childNodes.length === 0 && !this.parts.close.textContent) {
        this.parts.close.textContent = "×";
      }
    }

    // text updates
    if (this.parts.title.textContent !== this.api.title) {
      this.parts.title.textContent = this.api.title ?? "";
    }

    if (this.parts.description.textContent !== this.api.description) {
      this.parts.description.textContent = this.api.description ?? "";
    }

    this.spreadProps(this.parts.title, this.api.getTitleProps());
    this.spreadProps(this.parts.description, this.api.getDescriptionProps());

    const hasAction = Boolean(this.latestProps.action?.label);
    if (this.hadAction && !hasAction) {
      const next = document.createElement("button");
      next.type = "button";
      next.setAttribute(toastParts.actionTrigger.attr, this.machine.scope.id ?? "");
      next.hidden = true;
      this.parts.action.replaceWith(next);
      this.parts.action = next as HTMLElement;
    }
    this.hadAction = hasAction;

    if (hasAction) {
      this.parts.action.hidden = false;
      this.spreadProps(this.parts.action, this.api.getActionTriggerProps());
      const label = this.latestProps.action?.label ?? "";
      const labelHtml = actionLabelHtml(this.latestProps.action);
      if (labelHtml) {
        if (this.parts.action.innerHTML !== label) {
          this.parts.action.innerHTML = label;
        }
      } else if (this.parts.action.textContent !== label) {
        this.parts.action.textContent = label;
      }
      const extraClasses = actionClassTokens(this.latestProps.action);
      for (const token of [...this.parts.action.classList]) {
        if (token.startsWith("ui-") || token === "button") {
          this.parts.action.classList.remove(token);
        }
      }
      if (extraClasses.length) this.parts.action.classList.add(...extraClasses);
    } else {
      this.parts.action.hidden = true;
      if (this.parts.action.textContent) {
        this.parts.action.textContent = "";
      }
      if (this.parts.action.innerHTML) {
        this.parts.action.innerHTML = "";
      }
    }

    const duration = this.duration;
    const isInfinity =
      duration === "Infinity" || duration === Infinity || duration === Number.POSITIVE_INFINITY;

    if (isInfinity) {
      this.parts.progressbar.style.display = "none";
      this.el.setAttribute("data-duration-infinity", "true");
    } else {
      this.parts.progressbar.style.display = "block";
      this.el.removeAttribute("data-duration-infinity");
    }

    if (this.showLoading) {
      this.parts.loadingSpinner.style.display = "flex";
      cloneTemplateChildren(loadingIconTemplate, this.parts.loadingSpinner);
    } else {
      this.parts.loadingSpinner.style.display = "none";
    }
  }

  destroy = () => {
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
    this.el.remove();
  };
}

export class ToastGroup extends Component<GroupProps, GroupApi, GroupSchema> {
  private toastComponents = new Map<string, ToastItem>();
  private groupEl: HTMLElement;
  public store: Store;

  constructor(el: HTMLElement, props: GroupProps) {
    super(el, props);

    this.store = props.store;

    this.groupEl =
      el.querySelector(partSelector(toastParts.group)) ??
      (() => {
        const g = document.createElement("div");
        g.setAttribute(toastParts.group.attr, this.machine.scope.id ?? "");
        el.appendChild(g);
        return g;
      })();
  }

  initMachine(props: GroupProps): VanillaMachine<GroupSchema> {
    return new VanillaMachine(group.machine, withSpecIds("toast", props));
  }

  initApi(): GroupApi {
    return this.zagConnect(group.connect);
  }

  render() {
    this.spreadProps(this.groupEl, this.api.getGroupProps());

    const toasts = this.api
      .getToasts()
      .filter((t): t is Props & { id: string } => typeof t.id === "string");

    const nextIds = new Set(toasts.map((t) => t.id));

    toasts.forEach((toastData, index) => {
      let item = this.toastComponents.get(toastData.id);

      if (!item) {
        const el = document.createElement("div");
        el.setAttribute(toastParts.root.attr, "");
        this.groupEl.appendChild(el);

        item = new ToastItem(el, {
          ...toastData,
          parent: this.machine.service,
          index,
        });

        item.init();
        this.toastComponents.set(toastData.id, item);
      } else {
        item.duration = toastData.duration;
        (item as ToastItem).showLoading =
          (toastData as { meta?: { loading?: boolean } }).meta?.loading === true;
        const changed = item.updateProps({
          ...toastData,
          parent: this.machine.service,
          index,
        });
        // Parent heights can change without toast props changing (removeHeight
        // microtask). React re-renders children on every group state change;
        // vanilla must re-spread getRootProps so --y/--offset update immediately.
        if (!changed) {
          item.api = item.initApi();
          item.render();
        }
      }
    });

    for (const [id, comp] of this.toastComponents) {
      if (!nextIds.has(id)) {
        comp.destroy();
        this.toastComponents.delete(id);
      }
    }
  }

  destroy = () => {
    for (const comp of this.toastComponents.values()) {
      comp.destroy();
    }
    this.toastComponents.clear();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.clearSpreadPropsCleanups();
    this.machine.stop();
  };
}

export function createToastGroup(
  container: HTMLElement,
  options?: Partial<StoreProps> & {
    id?: string;
    store?: Store;
  }
) {
  const groupId = options?.id ?? container.id;

  if (toastGroups.has(groupId)) {
    disposeToastGroup(groupId);
  }

  const store =
    options?.store ??
    createStore({
      placement: options?.placement ?? "bottom-end",
      overlap: options?.overlap,
      max: options?.max,
      gap: options?.gap,
      offsets: options?.offsets ?? "1rem",
      pauseOnPageIdle: options?.pauseOnPageIdle,
      // Match Zag shared toast.css open transitions (400ms height/translate/scale).
      removeDelay: options?.removeDelay ?? 400,
    });

  const group = new ToastGroup(container, { id: groupId, store, dir: getDir(container) });
  group.init();

  toastGroups.set(groupId, group);
  toastStores.set(groupId, store);

  container.dataset.toastGroup = "true";
  container.dataset.toastGroupId = groupId;

  return { group, store };
}

export function disposeToastGroup(groupId: string) {
  const group = toastGroups.get(groupId);
  if (!group) return;
  const container = group.el;
  group.destroy();
  toastGroups.delete(groupId);
  toastStores.delete(groupId);
  delete container.dataset.toastGroup;
  delete container.dataset.toastGroupId;
}

export function getToastStore(groupId?: string): Store | undefined {
  if (groupId) return toastStores.get(groupId);

  const el = document.querySelector<HTMLElement>("[data-toast-group]");
  if (!el) return;

  const id = el.dataset.toastGroupId || el.id;
  return id ? toastStores.get(id) : undefined;
}

export function createToast(options: Options & { id: string; group_id?: string }) {
  const { group_id, ...rest } = options;
  const store = getToastStore(group_id);

  if (!store) {
    console.warn(
      `[corex] no toast group${group_id ? ` "${group_id}"` : ""} is mounted, dropping toast`
    );
    return;
  }

  store.create(rest);
}

export function updateToast(id: string, options: Partial<Props>, group_id?: string) {
  getToastStore(group_id)?.update(id, options);
}

export function dismissToast(id: string, group_id?: string) {
  getToastStore(group_id)?.dismiss(id);
}

export function removeToast(id: string, group_id?: string) {
  getToastStore(group_id)?.remove(id);
}
