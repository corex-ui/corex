import {
  formatBytes
} from "./chunks/chunk-QJYK6FGA.mjs";
import "./chunks/chunk-FJFJYKXU.mjs";
import {
  createLiveRegion
} from "./chunks/chunk-3OL2GCQZ.mjs";
import "./chunks/chunk-4YBCP5B3.mjs";
import "./chunks/chunk-WE5UQLGX.mjs";
import {
  bindArrayFieldSubmitIntent,
  notifyPhoenixFormChange,
  reapplyLiveViewValueInputUsage
} from "./chunks/chunk-NLISW7U2.mjs";
import {
  trackFormControl
} from "./chunks/chunk-26SH5X2E.mjs";
import {
  idMatches,
  notifyChange,
  readPayloadId
} from "./chunks/chunk-EAQ6WQNO.mjs";
import {
  AnimationFrame,
  Component,
  VanillaMachine,
  addGlobalEvent,
  callAll,
  canPushEvent,
  contains,
  corexPart,
  createAnatomy,
  createMachine,
  createZagLiveHook,
  dataAttr,
  getBoolean,
  getDir,
  getEventTarget,
  getNumber,
  getString,
  getWindow,
  globalStore,
  isEditableElement,
  isFileInputElement,
  mergeWithDefault,
  partSelector,
  visuallyHiddenStyle
} from "./chunks/chunk-BTA5ZNMK.mjs";

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.anatomy.mjs
var anatomy = createAnatomy("file-upload").parts("root", "dropzone", "item", "itemRemoveTrigger", "itemGroup", "itemName", "itemPreview", "itemPreviewImage", "itemSizeText", "label", "trigger", "clearTrigger", "hiddenInput");
var parts = anatomy.build();

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/file/io.mjs
var getItemEntry = (item) => typeof item.getAsEntry === "function" ? item.getAsEntry() : typeof item.webkitGetAsEntry === "function" ? item.webkitGetAsEntry() : null;
var addRelativePath = (file, path) => {
  Object.defineProperty(file, "relativePath", { value: path ? `${path}/${file.name}` : file.name });
  return file;
};
var readFileEntry = (entry, path) => new Promise((resolve) => entry.file((file) => resolve(addRelativePath(file, path))));
var MAX_FOLDER_FILES = 1e3;
var isFile = (value) => Object.prototype.toString.call(value) === "[object File]";
var getDroppedFiles = (items) => Array.from(items).flatMap((item) => {
  if (item.kind !== "file" || getItemEntry(item)?.isDirectory) return [];
  const file = item.getAsFile();
  return file ? [addRelativePath(file, "")] : [];
});
var getFileEntries = (items, traverseDirectories) => {
  const budget = { remaining: MAX_FOLDER_FILES };
  return Promise.all(Array.from(items).filter((item) => item.kind === "file").map((item) => {
    const entry = getItemEntry(item);
    if (!entry) {
      const file = item.getAsFile();
      return file ? Promise.resolve(addRelativePath(file, "")) : null;
    }
    if (entry.isDirectory && traverseDirectories) return getDirectoryFiles(entry.createReader(), entry.name, budget);
    if (!entry.isFile) return void 0;
    if (typeof item.getAsFile === "function") {
      const file = item.getAsFile();
      return Promise.resolve(file ? addRelativePath(file, "") : null);
    }
    return readFileEntry(entry, "");
  }).filter((b) => b));
};
var SYSTEM_FILES = /* @__PURE__ */ new Set([
  ".DS_Store",
  "Thumbs.db",
  "desktop.ini"
]);
var getDirectoryFiles = (reader, path, budget) => new Promise((resolve) => {
  const entryPromises = [];
  const readDirectoryEntries = () => {
    reader.readEntries((entries) => {
      if (entries.length === 0 || budget.remaining <= 0) {
        resolve(Promise.all(entryPromises).then((entries2) => entries2.flat()));
        return;
      }
      const promises = entries.map((entry) => {
        if (!entry) return null;
        if (entry.isDirectory) {
          const subPath = `${path}/${entry.name}`;
          return getDirectoryFiles(entry.createReader(), subPath, budget);
        }
        if (!entry.isFile || SYSTEM_FILES.has(entry.name) || budget.remaining <= 0) return null;
        budget.remaining--;
        return readFileEntry(entry, path);
      }).filter((b) => b);
      entryPromises.push(Promise.all(promises));
      readDirectoryEntries();
    });
  };
  readDirectoryEntries();
});
function getDragDetails(dataTransfer) {
  const items = Array.from(dataTransfer.items).filter((item) => item.kind === "file");
  return {
    count: items.length,
    types: items.map((item) => item.type)
  };
}
function readDroppedFiles(dataTransfer, directory, fn) {
  if (!directory) return fn(getDroppedFiles(dataTransfer.items));
  getFileEntries(dataTransfer.items, true).then((entries) => fn(entries.flat().filter(isFile)));
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/file/mime.mjs
var MIME_TYPES = "3g2_video/3gpp2[3gp,3gpp_video/3gpp[3mf_model/3mf[7z_application/x-7z-compressed[aac_audio/aac[ac_application/pkix-attr-cert[adp_audio/adpcm[adts_audio/aac[ai_application/postscript[aml_application/automationml-aml+xml[amlx_application/automationml-amlx+zip[amr_audio/amr[apk_application/vnd.android.package-archive[apng_image/apng[appcache,manifest_text/cache-manifest[appinstaller_application/appinstaller[appx_application/appx[appxbundle_application/appxbundle[asc_application/pgp-keys[atom_application/atom+xml[atomcat_application/atomcat+xml[atomdeleted_application/atomdeleted+xml[atomsvc_application/atomsvc+xml[au,snd_audio/basic[avi_video/x-msvideo[avci_image/avci[avcs_image/avcs[avif_image/avif[aw_application/applixware[bdoc_application/bdoc[bin,bpk,buffer,deb,deploy,dist,distz,dll,dmg,dms,dump,elc,exe,img,iso,lrf,mar,msi,msm,msp,pkg,so_application/octet-stream[bmp,dib_image/bmp[btf,btif_image/prs.btif[bz2_application/x-bzip2[c_text/x-c[ccxml_application/ccxml+xml[cdfx_application/cdfx+xml[cdmia_application/cdmi-capability[cdmic_application/cdmi-container[cdmid_application/cdmi-domain[cdmio_application/cdmi-object[cdmiq_application/cdmi-queue[cer_application/pkix-cert[cgm_image/cgm[cjs_application/node[class_application/java-vm[coffee,litcoffee_text/coffeescript[conf,def,in,ini,list,log,text,txt_text/plain[cpp,cxx,cc_text/x-c++src[cpl_application/cpl+xml[cpt_application/mac-compactpro[crl_application/pkix-crl[css_text/css[csv_text/csv[cu_application/cu-seeme[cwl_application/cwl[cww_application/prs.cww[davmount_application/davmount+xml[dbk_application/docbook+xml[doc_application/msword[docx_application/vnd.openxmlformats-officedocument.wordprocessingml.document[dsc_text/prs.lines.tag[dssc_application/dssc+der[dtd_application/xml-dtd[dwd_application/atsc-dwd+xml[ear,jar,war_application/java-archive[ecma_application/ecmascript[emf_image/emf[eml,mime_message/rfc822[emma_application/emma+xml[emotionml_application/emotionml+xml[eot_application/vnd.ms-fontobject[eps,ps_application/postscript[epub_application/epub+zip[exi_application/exi[exp_application/express[exr_image/aces[ez_application/andrew-inset[fdf_application/fdf[fdt_application/fdt+xml[fits_image/fits[flac_audio/flac[flv_video/x-flv[g3_image/g3fax[geojson_application/geo+json[gif_image/gif[glb_model/gltf-binary[gltf_model/gltf+json[gml_application/gml+xml[go_text/x-go[gpx_application/gpx+xml[gz_application/gzip[h_text/x-h[h261_video/h261[h263_video/h263[h264_video/h264[heic_image/heic[heics_image/heic-sequence[heif_image/heif[heifs_image/heif-sequence[htm,html,shtml_text/html[ico_image/x-icon[icns_image/x-icns[ics,ifb_text/calendar[iges,igs_model/iges[ink,inkml_application/inkml+xml[ipa_application/octet-stream[java_text/x-java-source[jp2,jpg2_image/jp2[jpeg,jpe,jpg_image/jpeg[jpf,jpx_image/jpx[jpm,jpgm_image/jpm[jpgv_video/jpeg[jph_image/jph[js,mjs_text/javascript[json_application/json[json5_application/json5[jsonld_application/ld+json[jsx_text/jsx[jxl_image/jxl[jxr_image/jxr[ktx_image/ktx[ktx2_image/ktx2[less_text/less[m1v,m2v,mpe,mpeg,mpg_video/mpeg[m4a_audio/mp4[m4v_video/x-m4v[md,markdown_text/markdown[mid,midi,kar,rmi_audio/midi[mkv_video/x-matroska[mp2,mp2a,mp3,mpga,m3a,m2a_audio/mpeg[mp4,mp4v,mpg4_video/mp4[mp4a_audio/mp4[mp4s,m4p_application/mp4[odp_application/vnd.oasis.opendocument.presentation[oda_application/oda[ods_application/vnd.oasis.opendocument.spreadsheet[odt_application/vnd.oasis.opendocument.text[oga,ogg,opus,spx_audio/ogg[ogv_video/ogg[ogx_application/ogg[otf_font/otf[p12,pfx_application/x-pkcs12[pdf_application/pdf[pem_application/x-pem-file[php_text/x-php[png_image/png[ppt_application/vnd.ms-powerpoint[pptx_application/vnd.openxmlformats-officedocument.presentationml.presentation[pskcxml_application/pskc+xml[psd_image/vnd.adobe.photoshop[py_text/x-python[qt,mov_video/quicktime[rar_application/vnd.rar[rdf_application/rdf+xml[rtf_text/rtf[sass_text/x-sass[scss_text/x-scss[sgm,sgml_text/sgml[sh_application/x-sh[svg,svgz_image/svg+xml[swf_application/x-shockwave-flash[tar_application/x-tar[tif,tiff_image/tiff[toml_application/toml[ts_video/mp2t[tsx_text/tsx[tsv_text/tab-separated-values[ttc_font/collection[ttf_font/ttf[vtt_text/vtt[wasm_application/wasm[wav_audio/wav[weba_audio/webm[webm_video/webm[webmanifest_application/manifest+json[webp_image/webp[wma_audio/x-ms-wma[wmv_video/x-ms-wmv[woff_font/woff[woff2_font/woff2[xls_application/vnd.ms-excel[xlsx_application/vnd.openxmlformats-officedocument.spreadsheetml.sheet[xml_application/xml[xz_application/x-xz[yaml,yml_text/yaml[zip_application/zip";
var mimeTypesMap;
var getMimeTypesMap = () => mimeTypesMap ?? (mimeTypesMap = new Map(MIME_TYPES.split("[").flatMap((entry) => {
  const [extensions, mimeType] = entry.split("_");
  return extensions.split(",").map((ext) => [ext, mimeType]);
})));
function getFileMimeType(name) {
  const extension = name.split(".").pop()?.toLowerCase();
  return extension ? getMimeTypesMap().get(extension) || null : null;
}
function isMIMEType(v) {
  return v === "audio/*" || v === "video/*" || v === "image/*" || v === "text/*" || /\w+\/[-+.\w]+/g.test(v);
}
function isExt(v) {
  return /^.*\.[\w]+$/.test(v);
}
var isValidMIME = (v) => isMIMEType(v) || isExt(v);
function getAcceptAttrString(accept) {
  if (accept == null) return;
  if (typeof accept === "string") return accept;
  if (Array.isArray(accept)) return accept.filter(isValidMIME).join(",");
  return Object.entries(accept).reduce((a, [mimeType, ext]) => [
    ...a,
    mimeType,
    ...ext
  ], []).filter(isValidMIME).join(",");
}
function parseAccept(accept) {
  if (!accept) return null;
  const types = Array.isArray(accept) ? accept : accept.split(",");
  const matchers = {
    extensions: [],
    baseMimes: [],
    mimes: []
  };
  for (const type of types) {
    const validType = type.trim().toLowerCase();
    if (validType.charAt(0) === ".") matchers.extensions.push(validType);
    else if (validType.endsWith("/*")) matchers.baseMimes.push(validType.slice(0, validType.indexOf("/")));
    else matchers.mimes.push(validType);
  }
  if (!matchers.extensions.length && !matchers.baseMimes.length && !matchers.mimes.length) return null;
  return matchers;
}
function matches(matchers, file) {
  const fileName = file.name || "";
  const mimeType = (file.type || getFileMimeType(fileName) || "").split(";")[0].trim().toLowerCase();
  if (matchers.mimes.includes(mimeType)) return true;
  if (matchers.baseMimes.length) {
    const slash = mimeType.indexOf("/");
    if (matchers.baseMimes.includes(slash === -1 ? mimeType : mimeType.slice(0, slash))) return true;
  }
  if (matchers.extensions.length) {
    const lowerName = fileName.toLowerCase();
    if (matchers.extensions.some((ext) => lowerName.endsWith(ext))) return true;
  }
  return false;
}
function createFileTypeValidator(accept) {
  const matchers = parseAccept(accept);
  return function isValidFileType2(file) {
    const isAcceptable = file.type === "application/x-moz-file" || !matchers || matches(matchers, file);
    return [isAcceptable, isAcceptable ? null : "FILE_INVALID_TYPE"];
  };
}
function isAcceptedDragType(type, accept) {
  const matchers = parseAccept(accept);
  const mime = type.split(";")[0].trim().toLowerCase();
  if (!matchers || !mime) return true;
  if (matchers.mimes.includes(mime)) return true;
  if (matchers.baseMimes.includes(mime.slice(0, mime.indexOf("/")))) return true;
  return matchers.extensions.some((ext) => {
    const extMime = getFileMimeType(ext);
    return !extMime || extMime === mime;
  });
}

// ../node_modules/.pnpm/@zag-js+utils@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/utils/dist/file/validate.mjs
function isValidFileSize(file, minSize, maxSize) {
  const size = file.size;
  if (size == null) return [true, null];
  if (maxSize != null && size > maxSize) return [false, "FILE_TOO_LARGE"];
  if (minSize != null && size < minSize) return [false, "FILE_TOO_SMALL"];
  return [true, null];
}
var isFileEqual = (file1, file2) => file1.name === file2.name && file1.size === file2.size && file1.type === file2.type;
var getFileKey = (file) => `${file.name}|${file.size}|${file.type}`;

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.translations.mjs
var defaultTranslations = {
  dropzone: "dropzone",
  itemPreview: (file) => `preview of ${file.name}`,
  removeFile: (file) => `Remove ${file.name}`,
  filesAdded: (files) => `${files.map((file) => file.name).join(", ")} added`,
  filesRejected: (rejections) => `${rejections.map((item) => item.file.name).join(", ")} rejected`,
  fileRemoved: (file) => `${file.name} removed`
};

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.utils.mjs
function isEventWithFiles(event) {
  const target = getEventTarget(event);
  if (!event.dataTransfer) return !!target && "files" in target;
  return event.dataTransfer.types.some((type) => {
    return type === "Files" || type === "application/x-moz-file";
  });
}
function isFilesWithinRange(ctx, incomingCount, currentAcceptedFiles) {
  const { computed } = ctx;
  if (!computed("multiple")) return incomingCount <= 1;
  return incomingCount + currentAcceptedFiles.length <= computed("maxFiles");
}
function getEventFiles(ctx, files, currentAcceptedFiles = [], currentRejectedFiles = []) {
  const { prop, computed } = ctx;
  const acceptedFiles = [];
  const rejectedFiles = [];
  const validateParams = {
    acceptedFiles: currentAcceptedFiles,
    rejectedFiles: currentRejectedFiles
  };
  const acceptedKeys = new Set(currentAcceptedFiles.map(getFileKey));
  const isValidFileType2 = createFileTypeValidator(computed("acceptAttr"));
  const minFileSize = prop("minFileSize");
  const maxFileSize = prop("maxFileSize");
  const validate = prop("validate");
  files.forEach((file) => {
    const [accepted, acceptError] = isValidFileType2(file);
    const [sizeMatch, sizeError] = isValidFileSize(file, minFileSize, maxFileSize);
    const fileKey = getFileKey(file);
    const isDuplicate = acceptedKeys.has(fileKey);
    const validateErrors = validate?.(file, validateParams);
    const valid = validateErrors ? validateErrors.length === 0 : true;
    if (accepted && sizeMatch && valid && !isDuplicate) {
      acceptedFiles.push(file);
      acceptedKeys.add(fileKey);
    } else {
      const errors = [];
      if (acceptError) errors.push(acceptError);
      if (sizeError) errors.push(sizeError);
      if (isDuplicate) errors.push("FILE_EXISTS");
      if (!valid) errors.push(...validateErrors ?? []);
      rejectedFiles.push({
        file,
        errors: Array.from(new Set(errors))
      });
    }
  });
  const room = computed("multiple") ? Math.max(0, computed("maxFiles") - currentAcceptedFiles.length) : 1;
  acceptedFiles.splice(room).forEach((file) => {
    rejectedFiles.push({
      file,
      errors: ["TOO_MANY_FILES"]
    });
  });
  return {
    acceptedFiles,
    rejectedFiles
  };
}
var sameFileList = (list, files) => !!list && list.length === files.length && files.every((file, i) => list[i] === file);
function setInputFiles(inputEl, files) {
  if (sameFileList(inputEl.files, files)) return false;
  const win = getWindow(inputEl);
  try {
    if ("DataTransfer" in win) {
      const dataTransfer = new win.DataTransfer();
      files.forEach((file) => {
        dataTransfer.items.add(file);
      });
      inputEl.files = dataTransfer.files;
    }
  } catch {
  }
  return true;
}
function announce(ctx, getMessage) {
  const message = getMessage(mergeWithDefault(defaultTranslations, ctx.prop("translations")));
  if (message) ctx.refs.get("liveRegion")?.announce(message);
}
var sameFiles = (a, b) => a.length === b.length && a.every((file, i) => isFileEqual(file, b[i]));
var sameRejections = (a, b) => a.length === b.length && a.every((item, i) => isFileEqual(item.file, b[i].file));
function commitFiles(ctx, next, reason) {
  const { context, prop } = ctx;
  const prevAccepted = context.get("acceptedFiles");
  const prevRejected = context.get("rejectedFiles");
  const acceptedFiles = next.acceptedFiles ?? prevAccepted;
  const rejectedFiles = next.rejectedFiles ?? prevRejected;
  const acceptedChanged = !sameFiles(prevAccepted, acceptedFiles);
  const rejectedChanged = !sameRejections(prevRejected, rejectedFiles);
  const newlyRejected = next.incoming ? rejectedFiles : [];
  if (!acceptedChanged && !rejectedChanged && !newlyRejected.length) return;
  context.set("acceptedFiles", acceptedFiles);
  context.set("rejectedFiles", rejectedFiles);
  if (acceptedChanged) {
    const prevKeys = new Set(prevAccepted.map(getFileKey));
    const nextKeys = new Set(acceptedFiles.map(getFileKey));
    const removed = prevAccepted.filter((file) => !nextKeys.has(getFileKey(file)));
    const added = acceptedFiles.filter((file) => !prevKeys.has(getFileKey(file)));
    if (removed.length) prop("onFileRemove")?.({
      files: removed,
      reason
    });
    if (added.length) prop("onFileAccept")?.({
      files: added,
      reason
    });
  }
  if (newlyRejected.length) prop("onFileReject")?.({
    files: newlyRejected,
    reason
  });
  prop("onFileChange")?.({
    acceptedFiles,
    rejectedFiles,
    reason
  });
}

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.dom.mjs
var getHiddenInputId = (ctx) => ctx.ids?.hiddenInput ?? `${ctx.id}:input`;
var getLabelId = (ctx) => ctx.ids?.label ?? `${ctx.id}:label`;
var getRootEl = (ctx) => ctx.query(ctx.selector(parts.root));
var getHiddenInputEl = (ctx) => ctx.getById(getHiddenInputId(ctx));
var getDropzoneEl = (ctx) => ctx.query(ctx.selector(parts.dropzone));
var getTriggerEl = (ctx) => ctx.query(ctx.selector(parts.trigger));
var getClearTriggerEl = (ctx) => ctx.query(ctx.selector(parts.clearTrigger));
var getItemRemoveTriggerEls = (ctx, type) => ctx.queryAll(`${ctx.selector(parts.itemRemoveTrigger)}[data-type="${type}"]`);
var getFallbackFocusEl = (ctx) => getTriggerEl(ctx) || getDropzoneEl(ctx);
var { guards, claimed } = globalStore("file-upload-page-drop@1", () => ({
  guards: /* @__PURE__ */ new WeakMap(),
  claimed: /* @__PURE__ */ new WeakSet()
}));
var isOwnDropTarget = (target) => isEditableElement(target) || isFileInputElement(target);
var isDragFromPage = (doc) => !!guards.get(doc)?.fromPage;
var isFreeFileDrag = (doc, event) => !claimed.has(event) && !event.defaultPrevented && !isDragFromPage(doc) && isEventWithFiles(event) && !isOwnDropTarget(getEventTarget(event));
function createPageDropGuard(doc) {
  const win = doc.defaultView ?? window;
  const guard = {
    behaviors: /* @__PURE__ */ new Set(),
    fromPage: false,
    cleanup: () => {
    }
  };
  const shouldPrevent = (event) => isFreeFileDrag(doc, event) && Array.from(guard.behaviors).some((getBehavior) => getBehavior() === "prevent");
  guard.cleanup = callAll(addGlobalEvent(doc, "dragstart", () => guard.fromPage = true, { capture: true }), addGlobalEvent(doc, "dragend", () => guard.fromPage = false, { capture: true }), addGlobalEvent(doc, "drop", () => guard.fromPage = false, { capture: true }), addGlobalEvent(win, "dragover", (event) => {
    if (!shouldPrevent(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "none";
  }), addGlobalEvent(win, "drop", (event) => {
    if (shouldPrevent(event)) event.preventDefault();
  }));
  return guard;
}
function guardPageDrops(doc, getBehavior) {
  let guard = guards.get(doc);
  if (!guard) {
    guard = createPageDropGuard(doc);
    guards.set(doc, guard);
  }
  guard.behaviors.add(getBehavior);
  return () => {
    guard.behaviors.delete(getBehavior);
    if (guard.behaviors.size) return;
    guard.cleanup();
    guards.delete(doc);
  };
}
function trackPageDrag(doc, options) {
  const entered = /* @__PURE__ */ new Set();
  const take = (event) => {
    if (!isFreeFileDrag(doc, event) || options.getBehavior() !== "accept") return false;
    claimed.add(event);
    return true;
  };
  const reset = () => {
    if (!entered.size) return;
    entered.clear();
    options.onLeave();
  };
  const onDragEnter = (event) => {
    const target = getEventTarget(event);
    if (!target || !take(event)) return;
    entered.add(target);
    if (entered.size === 1) options.onEnter(event.dataTransfer);
  };
  const onDragLeave = (event) => {
    const target = getEventTarget(event);
    if (!target || !entered.delete(target)) return;
    for (const node of entered) if (!node.isConnected) entered.delete(node);
    if (!entered.size) options.onLeave();
  };
  const onDragOver = (event) => {
    if (!take(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  };
  const onDrop = (event) => {
    if (!take(event)) return;
    event.preventDefault();
    options.onDrop(event.dataTransfer);
  };
  return callAll(guardPageDrops(doc, options.getBehavior), addGlobalEvent(doc, "drop", reset, { capture: true }), addGlobalEvent(doc, "dragenter", onDragEnter), addGlobalEvent(doc, "dragleave", onDragLeave), addGlobalEvent(doc, "dragover", onDragOver), addGlobalEvent(doc, "drop", onDrop));
}

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.connect.mjs
var DEFAULT_ITEM_TYPE = "accepted";
var INTERACTIVE_SELECTOR = "button, a[href], input:not([type='file']), select, textarea, [tabindex], [contenteditable]";
function isInteractiveTarget(element, container) {
  if (!element || element.getAttribute("type") === "file") return false;
  const interactive = element.closest(INTERACTIVE_SELECTOR);
  return interactive != container && contains(container, interactive);
}
function connect(service, normalize) {
  const { state, send, prop, computed, scope, context } = service;
  const disabled = computed("disabled");
  const readOnly = !!prop("readOnly");
  const required = !!prop("required");
  const allowDrop = prop("allowDrop");
  const translations = mergeWithDefault(defaultTranslations, prop("translations"));
  const dragging = state.matches("dragging");
  const dragAccept = dragging && context.get("dragStatus") === "accept";
  const dragReject = dragging && context.get("dragStatus") === "reject";
  const focused = state.matches("focused") && !disabled;
  const acceptedFiles = context.get("acceptedFiles");
  const maxFiles = computed("maxFiles");
  function getRootState() {
    return {
      disabled,
      readOnly,
      dragging,
      dragAccept,
      dragReject
    };
  }
  function getDropzoneState() {
    return {
      disabled,
      readOnly,
      dragging,
      dragAccept,
      dragReject,
      invalid: !!prop("invalid")
    };
  }
  function getTriggerState() {
    return {
      disabled,
      readOnly,
      invalid: !!prop("invalid")
    };
  }
  function getItemGroupState(props) {
    const { type = DEFAULT_ITEM_TYPE } = props;
    return {
      disabled,
      type
    };
  }
  function getItemState(props) {
    const { type = DEFAULT_ITEM_TYPE } = props;
    return {
      disabled,
      readOnly,
      type
    };
  }
  return {
    dragging,
    focused,
    disabled,
    readOnly,
    transforming: context.get("transformState").status === "pending",
    transformError: context.get("transformState").error,
    maxFilesReached: acceptedFiles.length >= maxFiles,
    remainingFiles: Math.max(0, maxFiles - acceptedFiles.length),
    openFilePicker() {
      if (disabled || readOnly) return;
      send({ type: "OPEN" });
    },
    focus() {
      getFallbackFocusEl(scope)?.focus();
    },
    removeFile(file, type = DEFAULT_ITEM_TYPE) {
      if (disabled || readOnly) return;
      send({
        type: "FILE.REMOVE",
        file,
        itemType: type,
        reason: "script"
      });
    },
    acceptedFiles,
    rejectedFiles: context.get("rejectedFiles"),
    setFiles(files) {
      if (disabled || readOnly) return;
      send({
        type: "FILES.SET",
        files,
        count: files.length,
        reason: "script"
      });
    },
    addFiles(files) {
      if (disabled || readOnly) return;
      send({
        type: "FILE.SELECT",
        files: Array.from(files),
        reason: "script"
      });
    },
    clearRejectedFiles() {
      if (disabled || readOnly) return;
      send({
        type: "REJECTED_FILES.CLEAR",
        reason: "script"
      });
    },
    clearFiles() {
      if (disabled || readOnly) return;
      send({
        type: "FILES.CLEAR",
        reason: "script"
      });
    },
    getFileSize(file) {
      return formatBytes(file.size, prop("locale"));
    },
    createFileUrl(file, cb) {
      const win = scope.getWin();
      const url = win.URL.createObjectURL(file);
      cb(url);
      return () => win.URL.revokeObjectURL(url);
    },
    setClipboardFiles(dt) {
      if (disabled || readOnly) return false;
      const files = [];
      for (const item of Array.from(dt?.items ?? [])) {
        const file = item.kind === "file" ? item.getAsFile() : null;
        if (file) files.push(file);
      }
      if (!files.length) return false;
      send({
        type: "FILE.SELECT",
        files,
        reason: "paste"
      });
      return true;
    },
    getRootState,
    getRootProps() {
      const rootState = getRootState();
      return normalize.element({
        ...parts.root.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(rootState.disabled),
        "data-readonly": dataAttr(rootState.readOnly),
        "data-dragging": dataAttr(rootState.dragging),
        "data-drag-accept": dataAttr(rootState.dragAccept),
        "data-drag-reject": dataAttr(rootState.dragReject)
      });
    },
    getDropzoneState,
    getDropzoneProps(props = {}) {
      const dropzoneState = getDropzoneState();
      if (prop("pageDropBehavior") === "accept") return normalize.element({
        ...parts.dropzone.attrs(scope.id),
        dir: prop("dir"),
        "aria-hidden": true,
        "data-disabled": dataAttr(dropzoneState.disabled),
        "data-dragging": dataAttr(dropzoneState.dragging),
        "data-drag-accept": dataAttr(dropzoneState.dragAccept),
        "data-drag-reject": dataAttr(dropzoneState.dragReject)
      });
      return normalize.element({
        ...parts.dropzone.attrs(scope.id),
        dir: prop("dir"),
        tabIndex: disabled || readOnly || props.disableClick ? void 0 : 0,
        role: props.disableClick ? "application" : "button",
        "aria-label": translations.dropzone,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "aria-disabled": disabled || readOnly || void 0,
        "data-invalid": dataAttr(dropzoneState.invalid),
        "data-disabled": dataAttr(dropzoneState.disabled),
        "data-readonly": dataAttr(dropzoneState.readOnly),
        "data-dragging": dataAttr(dropzoneState.dragging),
        "data-drag-accept": dataAttr(dropzoneState.dragAccept),
        "data-drag-reject": dataAttr(dropzoneState.dragReject),
        onKeyDown(event) {
          if (disabled || readOnly) return;
          if (event.defaultPrevented) return;
          const target = getEventTarget(event);
          if (!contains(event.currentTarget, target)) return;
          if (isInteractiveTarget(target, event.currentTarget)) return;
          if (props.disableClick) return;
          if (event.key !== "Enter" && event.key !== " ") return;
          send({
            type: "DROPZONE.CLICK",
            src: "keydown"
          });
        },
        onClick(event) {
          if (disabled || readOnly) return;
          if (event.defaultPrevented) return;
          if (props.disableClick) return;
          const target = getEventTarget(event);
          if (!contains(event.currentTarget, target)) return;
          if (isInteractiveTarget(target, event.currentTarget)) return;
          if (event.currentTarget.localName === "label") event.preventDefault();
          send({ type: "DROPZONE.CLICK" });
        },
        onDragOver(event) {
          if (disabled || readOnly) return;
          if (!allowDrop) return;
          if (isDragFromPage(scope.getDoc())) return;
          event.preventDefault();
          event.stopPropagation();
          try {
            event.dataTransfer.dropEffect = "copy";
          } catch {
          }
          if (dragging) return;
          if (!isEventWithFiles(event)) return;
          send({
            type: "DROPZONE.DRAG_OVER",
            ...getDragDetails(event.dataTransfer)
          });
        },
        onDragLeave(event) {
          if (disabled || readOnly) return;
          if (!allowDrop) return;
          if (contains(event.currentTarget, event.relatedTarget)) return;
          send({ type: "DROPZONE.DRAG_LEAVE" });
        },
        onDrop(event) {
          if (disabled || readOnly) return;
          if (isDragFromPage(scope.getDoc())) return;
          if (allowDrop) {
            event.preventDefault();
            event.stopPropagation();
          }
          if (!isEventWithFiles(event)) return;
          readDroppedFiles(event.dataTransfer, prop("directory"), (files) => {
            send({
              type: "DROPZONE.DROP",
              files,
              reason: "drop"
            });
          });
        },
        onFocus() {
          if (disabled || readOnly) return;
          send({ type: "DROPZONE.FOCUS" });
        },
        onBlur() {
          if (disabled || readOnly) return;
          send({ type: "DROPZONE.BLUR" });
        }
      });
    },
    getTriggerState,
    getTriggerProps() {
      const triggerState = getTriggerState();
      return normalize.button({
        ...parts.trigger.attrs(scope.id),
        dir: prop("dir"),
        disabled: triggerState.disabled || triggerState.readOnly,
        "aria-describedby": prop("field")?.ariaDescribedby,
        "data-disabled": dataAttr(triggerState.disabled),
        "data-readonly": dataAttr(triggerState.readOnly),
        "data-invalid": dataAttr(triggerState.invalid),
        type: "button",
        onClick(event) {
          if (disabled || readOnly) return;
          if (contains(getDropzoneEl(scope), event.currentTarget)) event.stopPropagation();
          send({ type: "OPEN" });
        }
      });
    },
    getHiddenInputProps() {
      return normalize.input({
        ...parts.hiddenInput.attrs(scope.id),
        id: getHiddenInputId(scope),
        tabIndex: -1,
        disabled,
        type: "file",
        required: prop("required"),
        capture: prop("capture"),
        name: prop("name"),
        form: prop("form"),
        accept: computed("acceptAttr"),
        webkitdirectory: prop("directory") ? "" : void 0,
        multiple: computed("multiple"),
        "aria-hidden": true,
        onClick(event) {
          event.stopPropagation();
          if (readOnly) {
            event.preventDefault();
            return;
          }
          event.currentTarget.value = "";
        },
        style: visuallyHiddenStyle
      });
    },
    getItemGroupState,
    getItemGroupProps(props = {}) {
      const itemGroupState = getItemGroupState(props);
      return normalize.element({
        ...parts.itemGroup.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemGroupState.disabled),
        "data-type": itemGroupState.type
      });
    },
    getItemState,
    getItemProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.item.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-type": itemState.type
      });
    },
    getItemNameProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemName.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-type": itemState.type
      });
    },
    getItemSizeTextProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemSizeText.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-type": itemState.type
      });
    },
    getItemPreviewProps(props) {
      const itemState = getItemState(props);
      return normalize.element({
        ...parts.itemPreview.attrs(scope.id),
        dir: prop("dir"),
        "data-disabled": dataAttr(itemState.disabled),
        "data-type": itemState.type
      });
    },
    getItemPreviewImageProps(props) {
      const { file, url } = props;
      const itemState = getItemState(props);
      if (!file.type.startsWith("image/")) throw new Error("Preview Image is only supported for image files");
      return normalize.img({
        ...parts.itemPreviewImage.attrs(scope.id),
        alt: translations.itemPreview?.(file),
        src: url,
        "data-disabled": dataAttr(itemState.disabled),
        "data-type": itemState.type
      });
    },
    getItemRemoveTriggerProps(props) {
      const { file } = props;
      const itemState = getItemState(props);
      return normalize.button({
        ...parts.itemRemoveTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        disabled: itemState.disabled || itemState.readOnly,
        "data-disabled": dataAttr(itemState.disabled),
        "data-readonly": dataAttr(itemState.readOnly),
        "data-type": itemState.type,
        "aria-label": translations.removeFile?.(file),
        onClick() {
          if (itemState.disabled || itemState.readOnly) return;
          send({
            type: "FILE.REMOVE",
            file,
            itemType: itemState.type,
            reason: "remove-trigger"
          });
        }
      });
    },
    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs(scope.id),
        dir: prop("dir"),
        id: getLabelId(scope),
        htmlFor: getHiddenInputId(scope),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(prop("invalid")),
        "data-required": dataAttr(required)
      });
    },
    getClearTriggerProps() {
      return normalize.button({
        ...parts.clearTrigger.attrs(scope.id),
        dir: prop("dir"),
        type: "button",
        disabled: disabled || readOnly,
        hidden: acceptedFiles.length === 0,
        "data-disabled": dataAttr(disabled),
        "data-readonly": dataAttr(readOnly),
        onClick(event) {
          if (event.defaultPrevented) return;
          if (disabled || readOnly) return;
          send({
            type: "FILES.CLEAR",
            reason: "clear-trigger"
          });
        }
      });
    }
  };
}

// ../node_modules/.pnpm/@zag-js+file-upload@2.0.0-next.7_@internationalized+date@3.12.1/node_modules/@zag-js/file-upload/dist/file-upload.machine.mjs
var machine = createMachine({
  props({ props }) {
    return {
      multiple: false,
      pageDropBehavior: "prevent",
      allowDrop: true,
      defaultAcceptedFiles: [],
      ...props,
      disabled: props.disabled || props.field?.disabled,
      invalid: props.invalid || props.field?.invalid,
      required: props.required || props.field?.required,
      readOnly: props.readOnly || props.field?.readOnly
    };
  },
  initialState() {
    return "idle";
  },
  refs() {
    return {
      liveRegion: null,
      focusFrame: AnimationFrame.create(),
      pickerFrame: AnimationFrame.create(),
      resetFrame: AnimationFrame.create(),
      transformController: null,
      dispatchingChange: false
    };
  },
  context({ prop, bindable }) {
    return {
      acceptedFiles: bindable(() => ({
        defaultValue: prop("defaultAcceptedFiles"),
        value: prop("acceptedFiles"),
        isEqual: (a, b) => !!b && sameFiles(a, b),
        hash(value) {
          return value.map(getFileKey).join(",");
        }
      })),
      rejectedFiles: bindable(() => ({
        defaultValue: [],
        isEqual: (a, b) => !!b && sameRejections(a, b)
      })),
      transformState: bindable(() => ({ defaultValue: {
        status: "idle",
        error: null
      } })),
      dragStatus: bindable(() => ({ defaultValue: null })),
      fieldsetDisabled: bindable(() => ({ defaultValue: false }))
    };
  },
  computed: {
    disabled: ({ prop, context }) => !!prop("disabled") || context.get("fieldsetDisabled"),
    acceptAttr: ({ prop }) => getAcceptAttrString(prop("accept")),
    multiple: ({ prop }) => !!(prop("multiple") || prop("directory")),
    maxFiles: ({ prop, computed }) => computed("multiple") ? prop("maxFiles") ?? Infinity : 1
  },
  watch({ track, context, action, prop, computed, send }) {
    track([() => context.hash("acceptedFiles")], () => {
      action(["syncInputElement"]);
    });
    track([() => !!(computed("disabled") || prop("readOnly"))], () => {
      if (computed("disabled") || prop("readOnly")) send({ type: "DROPZONE.DRAG_LEAVE" });
    });
  },
  on: {
    OPEN: { actions: ["openFilePicker"] },
    "DROPZONE.CLICK": { actions: ["openFilePicker"] },
    "DROPZONE.DROP": { actions: ["setEventFiles"] },
    "FILES.SET": { actions: ["abortTransform", "setFiles"] },
    "FILE.SELECT": { actions: ["setEventFiles", "restoreInputFiles"] },
    "INPUT.CANCEL": { actions: ["restoreInputFiles"] },
    "FORM.RESET": { actions: [
      "abortTransform",
      "resetFiles",
      "restoreInputFilesAfterReset"
    ] },
    "FILE.REMOVE": { actions: [
      "restoreFocusAfterRemove",
      "removeFile",
      "announceFileRemoved"
    ] },
    "FILES.CLEAR": { actions: [
      "abortTransform",
      "restoreFocusAfterClear",
      "clearFiles"
    ] },
    "REJECTED_FILES.CLEAR": { actions: ["clearRejectedFiles"] }
  },
  entry: ["restoreInputFiles"],
  exit: ["cancelFrames", "abortTransform"],
  effects: [
    "trackLiveRegion",
    "trackInputEvents",
    "trackFormControl",
    "trackPageDrag"
  ],
  states: {
    idle: { on: {
      "DROPZONE.FOCUS": { target: "focused" },
      "DROPZONE.DRAG_OVER": {
        target: "dragging",
        actions: ["setDragStatus"]
      }
    } },
    focused: { on: {
      "DROPZONE.BLUR": { target: "idle" },
      "DROPZONE.DRAG_OVER": {
        target: "dragging",
        actions: ["setDragStatus"]
      }
    } },
    dragging: {
      exit: ["clearDragStatus"],
      on: {
        "DROPZONE.DROP": {
          target: "idle",
          actions: ["setEventFiles"]
        },
        "DROPZONE.DRAG_LEAVE": { target: "idle" }
      }
    }
  },
  implementations: {
    effects: {
      trackLiveRegion({ refs, scope }) {
        const liveRegion = createLiveRegion({
          level: "polite",
          document: scope.getDoc(),
          root: () => getRootEl(scope)
        });
        refs.set("liveRegion", liveRegion);
        return () => liveRegion.destroy();
      },
      trackInputEvents({ scope, send, refs, computed, prop }) {
        const rootNode = scope.getRootNode();
        const getInputEl = (event) => {
          const target = getEventTarget(event);
          return target?.id === getHiddenInputId(scope) ? target : null;
        };
        const onInput = (event) => {
          if (!getInputEl(event) || refs.get("dispatchingChange")) return;
          event.stopPropagation();
        };
        const onChange = (event) => {
          const inputEl = getInputEl(event);
          if (!inputEl || refs.get("dispatchingChange")) return;
          event.stopPropagation();
          if (computed("disabled") || prop("readOnly")) return;
          send({
            type: "FILE.SELECT",
            files: Array.from(inputEl.files ?? []),
            reason: "picker"
          });
        };
        const onCancel = (event) => {
          if (getInputEl(event)) send({ type: "INPUT.CANCEL" });
        };
        const cleanups = [
          addGlobalEvent(rootNode, "input", onInput, { capture: true }),
          addGlobalEvent(rootNode, "change", onChange, { capture: true }),
          addGlobalEvent(rootNode, "cancel", onCancel, { capture: true })
        ];
        return () => cleanups.forEach((cleanup) => cleanup());
      },
      trackFormControl({ scope, context, send }) {
        return trackFormControl(getHiddenInputEl(scope), {
          onFieldsetDisabledChange(disabled) {
            context.set("fieldsetDisabled", disabled);
          },
          onFormReset() {
            send({ type: "FORM.RESET" });
          }
        });
      },
      trackPageDrag({ prop, computed, scope, send }) {
        return trackPageDrag(scope.getDoc(), {
          getBehavior() {
            if (!prop("allowDrop") || computed("disabled")) return "allow";
            const behavior = prop("pageDropBehavior");
            return behavior === "accept" && prop("readOnly") ? "prevent" : behavior;
          },
          onEnter(dataTransfer) {
            send({
              type: "DROPZONE.DRAG_OVER",
              ...getDragDetails(dataTransfer)
            });
          },
          onLeave() {
            send({ type: "DROPZONE.DRAG_LEAVE" });
          },
          onDrop(dataTransfer) {
            readDroppedFiles(dataTransfer, prop("directory"), (files) => {
              send({
                type: "DROPZONE.DROP",
                files,
                reason: "drop"
              });
            });
          }
        });
      }
    },
    actions: {
      setDragStatus(params) {
        const { context, event, computed } = params;
        const types = event.types ?? [];
        const rejected = !isFilesWithinRange(params, event.count, context.get("acceptedFiles")) || types.some((type) => !isAcceptedDragType(type, computed("acceptAttr")));
        context.set("dragStatus", rejected ? "reject" : "accept");
      },
      clearDragStatus({ context }) {
        context.set("dragStatus", null);
      },
      syncInputElement({ scope, context, refs }) {
        queueMicrotask(() => {
          const inputEl = getHiddenInputEl(scope);
          if (!inputEl) return;
          setInputFiles(inputEl, context.get("acceptedFiles"));
          const win = scope.getWin();
          refs.set("dispatchingChange", true);
          inputEl.dispatchEvent(new win.Event("input", { bubbles: true }));
          inputEl.dispatchEvent(new win.Event("change", { bubbles: true }));
          refs.set("dispatchingChange", false);
        });
      },
      restoreInputFiles({ scope, context }) {
        const inputEl = getHiddenInputEl(scope);
        if (inputEl) setInputFiles(inputEl, context.get("acceptedFiles"));
      },
      restoreInputFilesAfterReset({ scope, context, refs }) {
        refs.get("resetFrame").request(() => {
          const inputEl = getHiddenInputEl(scope);
          if (inputEl) setInputFiles(inputEl, context.get("acceptedFiles"));
        });
      },
      openFilePicker({ scope, refs }) {
        refs.get("pickerFrame").request(() => {
          getHiddenInputEl(scope)?.click();
        });
      },
      setFiles(params) {
        const { computed, event } = params;
        const { acceptedFiles, rejectedFiles } = getEventFiles(params, event.files);
        const nextAccepted = computed("multiple") ? acceptedFiles : acceptedFiles.slice(0, 1);
        commitFiles(params, {
          acceptedFiles: nextAccepted,
          rejectedFiles,
          incoming: true
        }, event.reason ?? "script");
      },
      setEventFiles(params) {
        const { computed, context, event, prop, refs } = params;
        const currentAcceptedFiles = context.get("acceptedFiles");
        const currentRejectedFiles = context.get("rejectedFiles");
        const { acceptedFiles, rejectedFiles } = getEventFiles(params, event.files, currentAcceptedFiles, currentRejectedFiles);
        const set = (files, rejected) => {
          const multiple = computed("multiple");
          const added = multiple ? files : files.slice(0, 1);
          if (!multiple && !added.length && !rejected.length) return;
          let nextAccepted;
          if (multiple) nextAccepted = [...context.get("acceptedFiles"), ...added];
          else if (added.length) nextAccepted = added;
          commitFiles(params, {
            acceptedFiles: nextAccepted,
            rejectedFiles: rejected,
            incoming: true
          }, event.reason ?? "picker");
          announce(params, (t) => {
            const messages = [];
            if (added.length) messages.push(t.filesAdded(added));
            if (rejected.length) messages.push(t.filesRejected(rejected));
            return messages.join(". ");
          });
        };
        const transform = prop("transformFiles");
        if (!transform) {
          set(acceptedFiles, rejectedFiles);
          return;
        }
        refs.get("transformController")?.abort();
        const controller = new AbortController();
        const { signal } = controller;
        refs.set("transformController", controller);
        context.set("transformState", {
          status: "pending",
          error: null
        });
        transform(acceptedFiles, { signal }).then((files) => {
          if (signal.aborted) return;
          refs.set("transformController", null);
          context.set("transformState", {
            status: "idle",
            error: null
          });
          set(files, rejectedFiles);
        }, (error) => {
          if (signal.aborted) return;
          refs.set("transformController", null);
          context.set("transformState", {
            status: "error",
            error
          });
          const failed = acceptedFiles.map((file) => ({
            file,
            errors: ["TRANSFORM_FAILED"]
          }));
          set([], [...rejectedFiles, ...failed]);
        });
      },
      removeFile(params) {
        const { context, event } = params;
        const reason = event.reason ?? "script";
        if (event.itemType === "rejected") {
          const rejectedFiles = context.get("rejectedFiles").filter((item) => !isFileEqual(item.file, event.file));
          commitFiles(params, { rejectedFiles }, reason);
        } else {
          const acceptedFiles = context.get("acceptedFiles").filter((file) => !isFileEqual(file, event.file));
          commitFiles(params, { acceptedFiles }, reason);
        }
      },
      announceFileRemoved(params) {
        announce(params, (t) => t.fileRemoved(params.event.file));
      },
      restoreFocusAfterRemove({ context, event, scope, refs }) {
        const itemType = event.itemType === "rejected" ? "rejected" : "accepted";
        const index = (itemType === "rejected" ? context.get("rejectedFiles").map((item) => item.file) : context.get("acceptedFiles")).findIndex((file) => isFileEqual(file, event.file));
        const triggerEl = getItemRemoveTriggerEls(scope, itemType)[index];
        if (index === -1 || !contains(triggerEl, scope.getActiveElement())) return;
        refs.get("focusFrame").request(() => {
          const remaining = getItemRemoveTriggerEls(scope, itemType);
          (remaining[Math.min(index, remaining.length - 1)] ?? getFallbackFocusEl(scope))?.focus();
        });
      },
      clearRejectedFiles(params) {
        commitFiles(params, { rejectedFiles: [] }, params.event.reason ?? "script");
      },
      clearFiles(params) {
        commitFiles(params, {
          acceptedFiles: [],
          rejectedFiles: []
        }, params.event.reason ?? "script");
      },
      resetFiles(params) {
        commitFiles(params, {
          acceptedFiles: params.context.initial("acceptedFiles"),
          rejectedFiles: []
        }, "form-reset");
      },
      restoreFocusAfterClear({ scope, refs }) {
        if (!contains(getClearTriggerEl(scope), scope.getActiveElement())) return;
        refs.get("focusFrame").request(() => getFallbackFocusEl(scope)?.focus());
      },
      abortTransform({ context, refs }) {
        const controller = refs.get("transformController");
        if (!controller) return;
        controller.abort();
        refs.set("transformController", null);
        context.set("transformState", {
          status: "idle",
          error: null
        });
      },
      cancelFrames({ refs }) {
        refs.get("focusFrame").cancel();
        refs.get("pickerFrame").cancel();
        refs.get("resetFrame").cancel();
      }
    }
  }
});

// components/file-upload.ts
var ACCEPTED = "accepted";
function toChar(code) {
  return String.fromCharCode(code + (code > 25 ? 39 : 97));
}
function toName(code) {
  let name = "";
  let x;
  for (x = Math.abs(code); x > 52; x = x / 52 | 0) name = toChar(x % 52) + name;
  return toChar(x % 52) + name;
}
function toPhash(h, x) {
  let i = x.length;
  while (i) h = h * 33 ^ x.charCodeAt(--i);
  return h;
}
function zagFileId(value) {
  return toName(toPhash(5381, value) >>> 0);
}
function fileKeyFor(file) {
  return zagFileId(`${file.name}-${file.size}`);
}
function labelFieldNameFor(fieldName) {
  if (fieldName.includes("[")) {
    return fieldName.replace(/\[([^\]]+)\]$/, "[$1_label]");
  }
  return `${fieldName}_label`;
}
function syncFileFieldNames(opts) {
  const { fileInput, sentinel, name, filesLength, nameEmptySentinel } = opts;
  if (fileInput) {
    if (filesLength > 0 && name) {
      fileInput.setAttribute("name", name);
    } else {
      fileInput.removeAttribute("name");
    }
  }
  if (!sentinel) return;
  if (filesLength > 0) {
    sentinel.disabled = true;
    sentinel.removeAttribute("name");
    return;
  }
  sentinel.disabled = false;
  if (name && nameEmptySentinel) {
    sentinel.setAttribute("name", name);
  } else {
    sentinel.removeAttribute("name");
  }
}
function setInputFiles2(inputEl, files) {
  try {
    if (typeof window.DataTransfer !== "undefined") {
      const dataTransfer = new window.DataTransfer();
      for (const file of files) {
        dataTransfer.items.add(file);
      }
      inputEl.files = dataTransfer.files;
    }
  } catch {
  }
}
var parts2 = anatomy.build();
var FileUpload = class extends Component {
  initMachine(props) {
    return new VanillaMachine(machine, props);
  }
  initApi() {
    return this.zagConnect(connect);
  }
  previewCleanup = /* @__PURE__ */ new Map();
  sentinelSnapshot = "";
  cleanupPreviews() {
    for (const cleanup of this.previewCleanup.values()) cleanup();
    this.previewCleanup.clear();
  }
  render() {
    const rootEl = this.queryPart(parts2.root) ?? this.el;
    this.spreadProps(rootEl, this.api.getRootProps());
    const labelEl = this.queryPart(parts2.label);
    if (labelEl) this.spreadProps(labelEl, this.api.getLabelProps());
    const dropzoneEl = this.queryPart(parts2.dropzone);
    if (dropzoneEl) this.spreadProps(dropzoneEl, this.api.getDropzoneProps());
    const triggerEl = this.queryPart(parts2.trigger);
    if (triggerEl) this.spreadProps(triggerEl, this.api.getTriggerProps());
    const hiddenInputEl = this.queryPart(corexPart("file-upload", "hidden-input")) ?? rootEl.querySelector('input[type="file"]');
    if (hiddenInputEl) this.spreadProps(hiddenInputEl, this.api.getHiddenInputProps());
    const acceptedGroup = this.el.querySelector(
      'ul[data-file-upload-item-group][data-file-type="accepted"]'
    );
    if (acceptedGroup) {
      this.spreadProps(acceptedGroup, this.api.getItemGroupProps({ type: ACCEPTED }));
      this.syncAcceptedItems(acceptedGroup);
    }
    const itemEls = this.el.querySelectorAll(partSelector(parts2.item));
    for (const itemEl of Array.from(itemEls)) {
      const file = this.getAcceptedFileForElement(itemEl);
      if (!file) continue;
      this.spreadProps(itemEl, this.api.getItemProps({ file, type: ACCEPTED }));
      const itemNameEl = this.queryPart(parts2.itemName, { root: itemEl });
      if (itemNameEl)
        this.spreadProps(itemNameEl, this.api.getItemNameProps({ file, type: ACCEPTED }));
      const itemPreviewEl = this.queryPart(parts2.itemPreview, { root: itemEl });
      if (itemPreviewEl)
        this.spreadProps(itemPreviewEl, this.api.getItemPreviewProps({ file, type: ACCEPTED }));
      const itemPreviewImageEl = this.queryPart(parts2.itemPreviewImage, { root: itemEl });
      if (itemPreviewImageEl && file.type.startsWith("image/")) {
        const fk = fileKeyFor(file);
        const needsInit = itemPreviewImageEl.dataset.corexPreviewKey !== fk || !itemPreviewImageEl.getAttribute("src");
        if (needsInit) {
          const prev = this.previewCleanup.get(itemPreviewImageEl);
          prev?.();
          itemPreviewImageEl.removeAttribute("src");
          const cleanup = this.api.createFileUrl(file, (url) => {
            this.spreadProps(
              itemPreviewImageEl,
              this.api.getItemPreviewImageProps({
                file,
                type: ACCEPTED,
                url
              })
            );
          });
          this.previewCleanup.set(itemPreviewImageEl, cleanup);
          itemPreviewImageEl.dataset.corexPreviewKey = fk;
        } else {
          const url = itemPreviewImageEl.getAttribute("src") ?? "";
          if (url) {
            this.spreadProps(
              itemPreviewImageEl,
              this.api.getItemPreviewImageProps({
                file,
                type: ACCEPTED,
                url
              })
            );
          }
        }
      }
      const itemSizeTextEl = this.queryPart(parts2.itemSizeText, { root: itemEl });
      if (itemSizeTextEl) {
        this.spreadProps(itemSizeTextEl, this.api.getItemSizeTextProps({ file, type: ACCEPTED }));
        itemSizeTextEl.textContent = this.api.getFileSize(file);
      }
      const itemRemoveTriggerEl = this.queryPart(parts2.itemRemoveTrigger, { root: itemEl });
      if (itemRemoveTriggerEl) {
        this.spreadProps(
          itemRemoveTriggerEl,
          this.api.getItemRemoveTriggerProps({ file, type: ACCEPTED })
        );
      }
    }
    this.syncFormSubmitInputs();
    this.touchSentinel();
  }
  syncFormSubmitInputs(opts = {}) {
    const fileInput = this.queryPart(corexPart("file-upload", "hidden-input"));
    const sentinel = this.el.querySelector(
      partSelector(corexPart("file-upload", "hidden-input-sentinel"))
    );
    const files = this.api.acceptedFiles;
    const name = this.el.dataset.submitName ?? this.el.dataset.name;
    const fieldUsed = this.el.dataset.fieldUsed === "true";
    const forSubmit = opts.forSubmit === true;
    if (fileInput) {
      setInputFiles2(fileInput, files);
    }
    this.syncAcceptedNamesHidden(name, files);
    syncFileFieldNames({
      fileInput,
      sentinel,
      name,
      filesLength: files.length,
      nameEmptySentinel: forSubmit || fieldUsed || Boolean(this.el.dataset.name)
    });
  }
  syncAcceptedNamesHidden(fieldName, files) {
    if (!fieldName) return;
    const labelFieldName = labelFieldNameFor(fieldName);
    const region = this.queryPart(corexPart("file-upload", "region")) ?? this.el;
    let labelInput = this.queryPart(
      corexPart("file-upload", "accepted-names-hidden"),
      { root: region }
    );
    if (!labelInput) {
      labelInput = document.createElement("input");
      labelInput.type = "hidden";
      labelInput.setAttribute(
        corexPart("file-upload", "accepted-names-hidden").attr,
        this.machine.scope.id ?? ""
      );
      region.appendChild(labelInput);
    }
    const names = files.map((file) => file.name).filter(Boolean).join(", ");
    if (names === "") {
      labelInput.disabled = true;
      labelInput.removeAttribute("name");
      labelInput.value = "";
      return;
    }
    labelInput.disabled = false;
    labelInput.name = labelFieldName;
    labelInput.value = names;
    const formId = this.el.dataset.form;
    if (formId) {
      labelInput.setAttribute("form", formId);
    } else {
      labelInput.removeAttribute("form");
    }
  }
  touchSentinel() {
    const sentinel = this.el.querySelector(
      partSelector(corexPart("file-upload", "hidden-input-sentinel"))
    );
    if (!sentinel) return;
    const snap = this.api.acceptedFiles.map((f) => fileKeyFor(f)).join(",");
    if (snap === this.sentinelSnapshot) return;
    this.sentinelSnapshot = snap;
    sentinel.dispatchEvent(new Event("input", { bubbles: true }));
  }
  syncAcceptedItems(ul) {
    this.syncItemList(ul, this.api.acceptedFiles);
  }
  syncItemList(ul, files) {
    const desiredKeys = files.map((f) => fileKeyFor(f));
    const desiredSet = new Set(desiredKeys);
    const byKey = /* @__PURE__ */ new Map();
    ul.querySelectorAll("li[data-corex-file-item]").forEach((li) => {
      const k = li.dataset.fileKey;
      if (k) byKey.set(k, li);
    });
    for (const k of [...byKey.keys()]) {
      if (!desiredSet.has(k)) {
        const li = byKey.get(k);
        if (!li) continue;
        li.querySelectorAll("img[data-file-upload-item-preview-image]").forEach(
          (img) => {
            const c = this.previewCleanup.get(img);
            if (c) {
              c();
              this.previewCleanup.delete(img);
            }
          }
        );
        li.remove();
        byKey.delete(k);
      }
    }
    for (const file of files) {
      const k = fileKeyFor(file);
      let li = byKey.get(k);
      if (!li) {
        li = this.buildItemLi(file, k);
        byKey.set(k, li);
      }
      ul.appendChild(li);
    }
  }
  buildItemLi(file, key) {
    const doc = this.doc;
    const li = doc.createElement("li");
    li.setAttribute(parts2.item.attr, this.machine.scope.id ?? "");
    li.setAttribute("data-corex-file-item", "");
    li.dataset.fileKey = key;
    li.dataset.fileType = ACCEPTED;
    const lead = doc.createElement("div");
    lead.setAttribute(corexPart("file-upload", "item-lead").attr, this.machine.scope.id ?? "");
    if (file.type.startsWith("image/")) {
      const prev = doc.createElement("div");
      prev.setAttribute(parts2.itemPreview.attr, this.machine.scope.id ?? "");
      const img = doc.createElement("img");
      img.setAttribute(parts2.itemPreviewImage.attr, this.machine.scope.id ?? "");
      prev.appendChild(img);
      lead.appendChild(prev);
    }
    li.appendChild(lead);
    const nameEl = doc.createElement("div");
    nameEl.setAttribute(parts2.itemName.attr, this.machine.scope.id ?? "");
    nameEl.textContent = file.name;
    li.appendChild(nameEl);
    const sizeEl = doc.createElement("div");
    sizeEl.setAttribute(parts2.itemSizeText.attr, this.machine.scope.id ?? "");
    li.appendChild(sizeEl);
    const del = doc.createElement("button");
    del.setAttribute(parts2.itemRemoveTrigger.attr, this.machine.scope.id ?? "");
    del.type = "button";
    this.fillDeleteTriggerContent(del);
    li.appendChild(del);
    return li;
  }
  fillDeleteTriggerContent(btn) {
    const tpl = this.el.querySelector(
      "[data-file-upload-item-close-template]"
    );
    if (!tpl?.content) return;
    btn.replaceChildren();
    const frag = tpl.content.cloneNode(true);
    for (const node of Array.from(frag.childNodes)) {
      if (node.nodeType === 1) {
        btn.appendChild(node);
      }
    }
  }
  getAcceptedFileForElement(el) {
    const k = el.dataset.fileKey;
    if (!k) return void 0;
    return this.api.acceptedFiles.find((f) => fileKeyFor(f) === k);
  }
};

// hooks/file-upload.ts
function fileChangePayload(el, details) {
  const first = details.acceptedFiles[0];
  return {
    id: el.id,
    acceptedCount: details.acceptedFiles.length,
    rejectedCount: details.rejectedFiles.length,
    acceptedNames: details.acceptedFiles.map((file) => file.name),
    firstAcceptedName: first?.name ?? null,
    firstAcceptedType: first?.type ?? null
  };
}
function fileAcceptPayload(el, details) {
  return {
    id: el.id,
    count: details.files.length
  };
}
function fileRejectPayload(el, details) {
  return {
    id: el.id,
    count: details.files.length
  };
}
function formSubmitName(el) {
  return getString(el, "submitName") ?? getString(el, "name");
}
function ensureEmptySentinelNamed(el, zag, opts = {}) {
  zag.syncFormSubmitInputs({ forSubmit: true });
  const sentinel = el.querySelector("[data-file-upload-hidden-input-sentinel]");
  if (!sentinel || zag.api.acceptedFiles.length > 0) return;
  const name = formSubmitName(el);
  if (name) sentinel.setAttribute("name", name);
  if (opts.markUsed) {
    reapplyLiveViewValueInputUsage(sentinel);
    if (opts.notify !== false) {
      notifyPhoenixFormChange(sentinel, "", { force: true });
    }
  }
}
var FileUploadHook = createZagLiveHook({
  key: "fileUpload",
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
      disabled: getBoolean(el, "disabled"),
      invalid: getBoolean(el, "invalid"),
      readOnly: getBoolean(el, "readonly"),
      required: getBoolean(el, "required"),
      name: formSubmitName(el),
      dir: getDir(el),
      allowDrop: allowDropRaw === void 0 ? true : allowDropRaw !== "false",
      preventDocumentDrop: preventDropRaw === void 0 ? true : preventDropRaw !== "false",
      maxFiles: maxFiles ?? 1,
      maxFileSize: maxFileSize ?? Number.POSITIVE_INFINITY,
      minFileSize: minFileSize ?? 0,
      accept: getString(el, "accept"),
      directory: getBoolean(el, "directory"),
      translations: dropzoneI18n ? { dropzone: dropzoneI18n } : void 0,
      onFileChange: (details) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileChangePayload(el, details),
          serverEventName: getString(el, "onFileChange"),
          clientEventName: getString(el, "onFileChangeClient")
        });
        queueMicrotask(() => ensureEmptySentinelNamed(el, zag, { markUsed: true }));
      },
      onFileAccept: (details) => {
        hook.fieldTouched = true;
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileAcceptPayload(el, details),
          serverEventName: getString(el, "onFileAccept"),
          clientEventName: getString(el, "onFileAcceptClient")
        });
      },
      onFileReject: (details) => {
        notifyChange({
          el,
          canPushServer: canPush(),
          pushEvent,
          payload: fileRejectPayload(el, details),
          serverEventName: getString(el, "onFileReject"),
          clientEventName: getString(el, "onFileRejectClient")
        });
      }
    });
    hook.unbindSubmitIntent = bindArrayFieldSubmitIntent(el, () => {
      hook.fieldTouched = true;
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
    server.add("file_upload_clear_files", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      hook.fieldTouched = true;
      zag.api.clearFiles();
      queueMicrotask(() => ensureEmptySentinelNamed(el, zag, { markUsed: true }));
    });
    server.add("file_upload_clear_rejected", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.clearRejectedFiles();
    });
    server.add("file_upload_open", (payload) => {
      if (!idMatches(el.id, readPayloadId(payload))) return;
      zag.api.openFilePicker();
    });
    return zag;
  },
  afterInit(hook, zag) {
    zag.syncFormSubmitInputs({
      forSubmit: hook.fieldTouched === true || getBoolean(hook.el, "fieldUsed")
    });
  },
  update(hook, zag) {
    if (getBoolean(hook.el, "fieldUsed")) {
      hook.fieldTouched = true;
    }
    zag.updateProps({
      id: hook.el.id,
      disabled: getBoolean(hook.el, "disabled"),
      invalid: getBoolean(hook.el, "invalid"),
      readOnly: getBoolean(hook.el, "readonly"),
      required: getBoolean(hook.el, "required"),
      name: formSubmitName(hook.el),
      dir: getDir(hook.el),
      allowDrop: hook.el.dataset.allowDrop === void 0 ? true : hook.el.dataset.allowDrop !== "false",
      preventDocumentDrop: hook.el.dataset.preventDocumentDrop === void 0 ? true : hook.el.dataset.preventDocumentDrop !== "false",
      maxFiles: getNumber(hook.el, "maxFiles") ?? 1,
      maxFileSize: getNumber(hook.el, "maxFileSize") ?? Number.POSITIVE_INFINITY,
      minFileSize: getNumber(hook.el, "minFileSize") ?? 0,
      accept: getString(hook.el, "accept"),
      directory: getBoolean(hook.el, "directory")
    });
    zag.render();
    zag.syncFormSubmitInputs({
      forSubmit: hook.fieldTouched === true || getBoolean(hook.el, "fieldUsed")
    });
  },
  destroy(hook, zag) {
    hook.unbindSubmitIntent?.();
    zag.cleanupPreviews();
  }
});
export {
  FileUploadHook as FileUpload,
  fileAcceptPayload,
  fileChangePayload,
  fileRejectPayload
};
