import { FileUpload } from "../components/file-upload";
import type {
  Props,
  FileChangeDetails,
  FileAcceptDetails,
  FileRejectDetails,
} from "@zag-js/file-upload";
import { getString, getBoolean, getDir, getNumber, canPushEvent } from "../lib/util";
import { bindArrayFieldSubmitIntent } from "../lib/form/array";
import { notifyChange, idMatches, readPayloadId } from "../lib/respond-to";
import { zagHook } from "../lib/zag-hook";
import { notifyPhoenixFormChange } from "../lib/form/scalar";
import { specBind } from "../lib/prop-bindings";
import { SPEC_BINDINGS } from "../lib/spec-bindings.generated";

type FileUploadHookState = {
  fileUpload?: FileUpload;
  unbindSubmitIntent?: () => void;
  fieldTouched?: boolean;
};

export function fileChangePayload(
  el: HTMLElement,
  details: FileChangeDetails
): Record<string, unknown> {
  const first = details.acceptedFiles[0];
  return {
    id: el.id,
    acceptedCount: details.acceptedFiles.length,
    rejectedCount: details.rejectedFiles.length,
    acceptedNames: details.acceptedFiles.map((file) => file.name),
    firstAcceptedName: first?.name ?? null,
    firstAcceptedType: first?.type ?? null,
  };
}

export function fileAcceptPayload(
  el: HTMLElement,
  details: FileAcceptDetails
): Record<string, unknown> {
  return {
    id: el.id,
    count: details.files.length,
  };
}

export function fileRejectPayload(
  el: HTMLElement,
  details: FileRejectDetails
): Record<string, unknown> {
  return {
    id: el.id,
    count: details.files.length,
  };
}

function formSubmitName(el: HTMLElement): string | undefined {
  return getString(el, "submitName") ?? getString(el, "name");
}

function ensureEmptySentinelNamed(
  el: HTMLElement,
  zag: FileUpload,
  opts: { markUsed?: boolean; notify?: boolean } = {}
): void {
  zag.syncFormSubmitInputs({ forSubmit: true });
  const sentinel = el.querySelector<HTMLInputElement>("[data-file-upload-hidden-input-sentinel]");
  if (!sentinel || zag.api.acceptedFiles.length > 0) return;
  const name = formSubmitName(el);
  if (name) sentinel.setAttribute("name", name);
  if (opts.markUsed && opts.notify !== false) {
    notifyPhoenixFormChange(sentinel, "", { force: true });
  }
}

const FileUploadHook = zagHook<FileUploadHookState, FileUpload>({
  key: "fileUpload",
  scope: "file-upload",
  commands: false,
  mount(hook, { dom, server }) {
    const el = hook.el;
    const pushEvent = hook.pushEvent.bind(hook);
    const canPush = () => canPushEvent(hook.liveSocket);
    const maxFiles = getNumber(el, "maxFiles");
    const maxFileSize = getNumber(el, "maxFileSize");
    const minFileSize = getNumber(el, "minFileSize");
    const allowDropRaw = el.dataset.allowDrop;
    const preventDropRaw = el.dataset.preventDocumentDrop;
    const dropzoneI18n = getString(el, "translationDropzone");
    hook.fieldTouched = getBoolean(el, "fieldUsed") === true;

    const zag = new FileUpload(el, {
      id: el.id,
      ...specBind("file-upload", el, SPEC_BINDINGS["file-upload"]),
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      name: formSubmitName(el),
      dir: getDir(el),
      allowDrop: allowDropRaw === undefined ? true : allowDropRaw !== "false",
      preventDocumentDrop: preventDropRaw === undefined ? true : preventDropRaw !== "false",
      maxFiles: maxFiles ?? 1,
      maxFileSize: maxFileSize ?? Number.POSITIVE_INFINITY,
      minFileSize: minFileSize ?? 0,
      accept: getString(el, "accept"),
      directory: getBoolean(el, "directory"),
      translations: dropzoneI18n ? { dropzone: dropzoneI18n } : undefined,
      onFileChange: (details: FileChangeDetails) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileChangePayload(el, details),
          serverEventName: getString(el, "onFileChange"),
          clientEventName: getString(el, "onFileChangeClient"),
        });
        queueMicrotask(() => ensureEmptySentinelNamed(el, zag, { markUsed: true }));
      },
      onFileAccept: (details: FileAcceptDetails) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileAcceptPayload(el, details),
          serverEventName: getString(el, "onFileAccept"),
          clientEventName: getString(el, "onFileAcceptClient"),
        });
      },
      onFileReject: (details: FileRejectDetails) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileRejectPayload(el, details),
          serverEventName: getString(el, "onFileReject"),
          clientEventName: getString(el, "onFileRejectClient"),
        });
      },
    } as Props);

    hook.unbindSubmitIntent = bindArrayFieldSubmitIntent(el, () => {
      hook.fieldTouched = true;
      // Empty required submit: name the sentinel and mark used so LiveView omits
      // _unused_* and FormField errors become visible — without an extra phx-change.
      ensureEmptySentinelNamed(el, zag, { markUsed: true, notify: false });
    });

    dom.add("corex:file-upload:clear-files", () => {
      hook.fieldTouched = true;
      zag.api.clearFiles();
      queueMicrotask(() => ensureEmptySentinelNamed(el, zag, { markUsed: true }));
    });

    dom.add("corex:file-upload:clear-rejected", () => {
      zag.api.clearRejectedFiles();
    });

    dom.add("corex:file-upload:open", () => {
      zag.api.openFilePicker();
    });

    server.add("corex:file-upload:clear-files", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      hook.fieldTouched = true;
      zag.api.clearFiles();
      queueMicrotask(() => ensureEmptySentinelNamed(el, zag, { markUsed: true }));
    });

    server.add("corex:file-upload:clear-rejected", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearRejectedFiles();
    });

    server.add("corex:file-upload:open", (payload: unknown) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.openFilePicker();
    });

    return zag;
  },

  afterInit(hook, zag) {
    zag.syncFormSubmitInputs({
      forSubmit: hook.fieldTouched === true || getBoolean(hook.el, "fieldUsed"),
    });
  },

  update(hook, zag) {
    if (getBoolean(hook.el, "fieldUsed")) {
      hook.fieldTouched = true;
    }

    zag.updateProps({
      id: hook.el.id,
      ...specBind("file-upload", hook.el, SPEC_BINDINGS["file-upload"]),
      name: formSubmitName(hook.el),
      allowDrop:
        hook.el.dataset.allowDrop === undefined ? true : hook.el.dataset.allowDrop !== "false",
      preventDocumentDrop:
        hook.el.dataset.preventDocumentDrop === undefined
          ? true
          : hook.el.dataset.preventDocumentDrop !== "false",
      maxFiles: getNumber(hook.el, "maxFiles") ?? 1,
      maxFileSize: getNumber(hook.el, "maxFileSize") ?? Number.POSITIVE_INFINITY,
      minFileSize: getNumber(hook.el, "minFileSize") ?? 0,
    } as Partial<Props>);
    zag.render();
    zag.syncFormSubmitInputs({
      forSubmit: hook.fieldTouched === true || getBoolean(hook.el, "fieldUsed"),
    });
  },

  destroy(hook, zag) {
    hook.unbindSubmitIntent?.();
    zag.cleanupPreviews();
  },
});

export { FileUploadHook as FileUpload };
