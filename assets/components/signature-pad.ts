import { connect, machine, type Props, type Api, anatomy } from "@zag-js/signature-pad";
import { VanillaMachine } from "@zag-js/vanilla";
import { Component, type SchemaOf, corexPart, withSpecIds } from "../lib/core";
import { stripZagSubmitNames } from "../lib/form-field-array-submit";
import { getDir, getString } from "../lib/util";

type Schema = SchemaOf<typeof machine>;

const parts = anatomy.build();

export class SignaturePad extends Component<Props, Api, Schema> {
  imageURL: string = "";
  paths: string[] = [];
  name?: string;

  initMachine(props: Props): VanillaMachine<Schema> {
    this.name = (props as Props & { name?: string }).name;
    return new VanillaMachine(machine, withSpecIds("signature-pad", props));
  }

  setName(name: string) {
    this.name = name;
  }

  setPaths(paths: string[]) {
    this.paths = paths;
  }

  initApi() {
    return this.zagConnect(connect);
  }

  applyPartDir = (el: HTMLElement | Element | null | undefined) => {
    if (el instanceof HTMLElement) {
      el.setAttribute("dir", getDir(this.el));
    }
  };

  syncPaths = () => {
    const segment = this.queryPart(parts.segment);
    if (!segment) return;

    const totalPaths = this.api.paths.length + (this.api.currentPath ? 1 : 0);

    if (totalPaths === 0) {
      segment.innerHTML = "";
      this.imageURL = "";
      this.paths = [];
      const hiddenInput = this.queryPart<HTMLInputElement>(
        corexPart("signature-pad", "hidden-input")
      );
      if (hiddenInput && hiddenInput.value !== "") {
        hiddenInput.value = "";
      }
      return;
    }

    segment.innerHTML = "";

    this.api.paths.forEach((pathData) => {
      const pathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
      pathEl.setAttribute(parts.segmentPath.attr, this.machine.scope.id ?? "");
      this.spreadProps(pathEl, this.api.getSegmentPathProps({ path: pathData }));
      segment.appendChild(pathEl);
    });

    if (this.api.currentPath) {
      const currentPathEl = document.createElementNS("http://www.w3.org/2000/svg", "path");
      currentPathEl.setAttribute(
        corexPart("signature-pad", "current-path").attr,
        this.machine.scope.id ?? ""
      );
      this.spreadProps(currentPathEl, this.api.getSegmentPathProps({ path: this.api.currentPath }));
      segment.appendChild(currentPathEl);
    }
  };

  render() {
    const rootEl = this.queryPart(parts.root);
    if (!rootEl) return;
    this.spreadProps(rootEl, this.api.getRootProps());
    this.applyPartDir(rootEl);

    const label = this.queryPart(parts.label, { root: rootEl });
    if (label) {
      this.spreadProps(label, this.api.getLabelProps());
      this.applyPartDir(label);
    }

    const control = this.queryPart(parts.control, { root: rootEl });
    if (control) {
      this.spreadProps(control, this.api.getControlProps());
      this.applyPartDir(control);
    }

    const segment = this.queryPart(parts.segment, { root: rootEl });
    if (segment) {
      this.spreadProps(segment, this.api.getSegmentProps());
      this.applyPartDir(segment);
    }

    const guide = rootEl.querySelector<SVGRectElement | HTMLElement>("[data-signature-pad-guide]");
    if (guide) {
      this.spreadProps(guide, this.api.getGuideProps());
      this.applyPartDir(guide);
    }

    const clearBtn = this.queryPart(parts.clearTrigger, { root: rootEl });
    if (clearBtn) {
      this.spreadProps(clearBtn, this.api.getClearTriggerProps());
      this.applyPartDir(clearBtn);
    }

    const hiddenInput = this.queryPart<HTMLInputElement>(
      corexPart("signature-pad", "hidden-input"),
      { root: rootEl }
    );
    if (hiddenInput) {
      this.spreadProps(
        hiddenInput,
        this.api.getHiddenInputProps({
          value: this.api.paths.length > 0 ? this.api.paths.join("\n") : "",
        })
      );
      this.applyPartDir(hiddenInput);
      if (getString(this.el, "submitName")) {
        hiddenInput.removeAttribute("name");
        hiddenInput.removeAttribute("form");
      }
    }

    stripZagSubmitNames(this.el, "signature-pad");

    this.syncPaths();
  }
}
