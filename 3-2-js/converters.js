(() => {
  const formats = {
    images: ["jpg", "png", "webp", "pdf", "gif"],
    text: ["txt", "md", "csv", "json", "docx", "html"],
    media: ["mp3", "mp4", "mov", "wav", "gif"],
    colour: ["hex", "rgb"]
  };
  const formatGroups = [
    { id: "images", label: "Images & PDF", icon: "▧", formats: ["jpg", "png", "webp", "pdf"] },
    { id: "text", label: "Text & data", icon: "≡", formats: formats.text },
    { id: "media", label: "Media", icon: "♫", formats: formats.media },
    { id: "colour", label: "Colour", icon: "◉", formats: formats.colour }
  ];
  const allFormats = [...new Set(formatGroups.flatMap(group => group.formats))];
  const convertible = {
    jpg: ["png", "webp", "pdf"],
    png: ["jpg", "webp", "pdf"],
    webp: ["jpg", "png", "pdf"],
    gif: ["png", "jpg", "webp"],
    txt: ["md"],
    md: ["txt"],
    csv: ["json"],
    json: ["csv"],
    docx: ["html"],
    html: ["docx"],
    hex: ["rgb"],
    rgb: ["hex"]
  };
  const labels = { jpg: "JPG image", png: "PNG image", webp: "WebP image", pdf: "PDF document", gif: "GIF image", txt: "Plain text", md: "Markdown", csv: "CSV spreadsheet", json: "JSON data", docx: "Word document (DOCX)", html: "HTML document", mp3: "MP3 audio", mp4: "MP4 video", mov: "MOV video", wav: "WAV audio", hex: "HEX colour", rgb: "RGB colour" };
  const mimeTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", pdf: "application/pdf", txt: "text/plain", md: "text/markdown", csv: "text/csv", json: "application/json", html: "text/html", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
  const sourceSelect = document.querySelector("#source-format");
  const targetSelect = document.querySelector("#target-format");
  const fileInput = document.querySelector("#convert-file");
  const preview = document.querySelector("#file-preview");
  const chooseButton = document.querySelector("#choose-file");
  const convertButton = document.querySelector("#convert-button");
  const downloadButton = document.querySelector("#download-button");
  const warning = document.querySelector("#quality-warning");
  const mediaNote = document.querySelector("#media-note");
  let selectedCategory = "images";
  let selectedFile = null;
  let selectedFiles = [];
  let previewUrls = [];
  let resultBlob = null;
  let resultName = "";
  let directionFlipped = false;

  function setText(selector, text) {
    document.querySelector(selector).textContent = text;
  }

  function renderSelect(select, list, selected, disabled = []) {
    select.replaceChildren();
    for (const format of list) {
      const option = document.createElement("option");
      option.value = format;
      option.textContent = labels[format];
      option.disabled = disabled.includes(format);
      select.append(option);
    }
    if (selected && list.includes(selected)) select.value = selected;
    else select.value = "";
  }

  function renderFormatGroups(container) {
    const source = sourceSelect.value;
    const target = targetSelect.value;
    container.replaceChildren();
    for (const group of formatGroups) {
      const section = document.createElement("section");
      section.className = `format-group format-group-${group.id}`;
      const heading = document.createElement("h4");
      heading.innerHTML = `<span>${group.icon}</span>${group.label}`;
      const list = document.createElement("div");
      list.className = "format-options";
      for (const format of group.formats) {
        const option = document.createElement("button");
        option.type = "button";
        option.className = `format-option format-${group.id}`;
        option.dataset.format = format;
        const isSource = source === format;
        const isTarget = target === format;
        const available = !source || isSource || isTarget || (convertible[source] || []).includes(format);
        option.disabled = !available;
        option.setAttribute("aria-pressed", String(isSource || isTarget));
        if (source && !isSource && !(convertible[source] || []).includes(format)) option.classList.add("unavailable");
        if (isSource) option.classList.add("selected", "selected-source");
        if (isTarget) option.classList.add("selected", "selected-target");
        option.title = isSource
          ? `${labels[format]} selected as the source. Click again to clear it.`
          : isTarget
            ? `${labels[format]} selected as the destination. Click again to clear it.`
            : source
              ? `Select ${labels[format]} as the destination.`
              : `Select ${labels[format]} as the source.`;
        option.innerHTML = `<span class="format-symbol">${group.icon}</span><span class="format-name">${labels[format]}</span><span class="format-code">${format.toUpperCase()}</span>`;
        list.append(option);
      }
      section.append(heading, list);
      container.append(section);
    }
  }

  function updateDirectionDisplay() {
    const source = sourceSelect.value;
    const target = targetSelect.value;
    document.querySelector("#switch-from").textContent = source ? source.toUpperCase() : "—";
    document.querySelector("#switch-to").textContent = target ? target.toUpperCase() : "—";
    const control = document.querySelector("#swap-formats");
    control.classList.toggle("flipped", directionFlipped);
    control.setAttribute("aria-pressed", String(directionFlipped));
    const title = source && target ? `${labels[source]} to ${labels[target]}` : "Choose formats to begin";
    document.querySelector("#conversion-title").textContent = title;
    document.querySelector("#conversion-subtitle").textContent = source && target
      ? `Your ${source.toUpperCase()} file will become ${target.toUpperCase()}.`
      : "Choose an available source and destination first.";
  }

  function updateFileInputOptions() {
    fileInput.accept = acceptFor(sourceSelect.value);
    fileInput.multiple = ["jpg", "png", "webp"].includes(sourceSelect.value) && targetSelect.value === "pdf";
    const fileLabel = chooseButton.querySelector("strong");
    const labelKey = fileInput.multiple ? "chooseFiles" : "chooseFile";
    fileLabel.dataset.i18n = labelKey;
    fileLabel.textContent = window.DataKit?.getTranslation(labelKey) || (fileInput.multiple ? "Choose images" : "Choose a file");
    updateUploadButton();
  }

  function updateUploadButton() {
    const fileLabel = chooseButton.querySelector("strong");
    const dropHint = chooseButton.querySelector("span[data-i18n='orDrop']");
    const hasFiles = selectedFiles.length > 0;
    document.querySelector("#upload-zone").classList.toggle("has-files", hasFiles);
    if (fileInput.multiple) {
      fileLabel.textContent = hasFiles ? "Add more images" : window.DataKit?.getTranslation("chooseFiles") || "Choose images";
      if (dropHint) dropHint.textContent = hasFiles ? "or drop more here" : window.DataKit?.getTranslation("orDrop") || "or drop it here";
    } else {
      fileLabel.textContent = window.DataKit?.getTranslation("chooseFile") || "Choose a file";
      if (dropHint) dropHint.textContent = window.DataKit?.getTranslation("orDrop") || "or drop it here";
    }
  }

  function updateTargets(preferred, preserveUnavailable = false) {
    const source = sourceSelect.value;
    const available = convertible[source] || [];
    const choices = allFormats;
    const requested = preferred || targetSelect.value;
    const selected = available.includes(requested) || preserveUnavailable && choices.includes(preferred) ? requested : "";
    renderSelect(targetSelect, choices, selected, choices.filter(value => !available.includes(value)));
    renderFormatGroups(document.querySelector("#format-options"));
    const isMedia = ["mp3", "mp4", "mov", "wav"].includes(source);
    mediaNote.hidden = !isMedia;
    updateFileInputOptions();
    const supported = available.includes(targetSelect.value);
    document.querySelector("#go-to-conversion").disabled = !source || !supported;
    updateDirectionDisplay();
    updateActionState();
  }

  function parseColour() {
    if (sourceSelect.value === "hex") {
      const field = document.querySelector("#colour-input");
      const value = field ? field.value.trim() : "";
      if (!/^#?([\da-f]{3}|[\da-f]{6})$/i.test(value)) return null;
      const full = value.replace("#", "").length === 3
        ? value.replace("#", "").split("").map(char => char + char).join("")
        : value.replace("#", "");
      const channels = full.match(/.{2}/g).map(channel => parseInt(channel, 16));
      return { hex: `#${full.toUpperCase()}`, channels };
    }
    if (sourceSelect.value === "rgb") {
      const fields = [...document.querySelectorAll(".rgb-input")];
      if (fields.length !== 3 || fields.some(field => field.value === "")) return null;
      const channels = fields.map(field => Number(field.value));
      if (channels.some(value => !Number.isInteger(value) || value < 0 || value > 255)) return null;
      return {
        channels,
        hex: `#${channels.map(value => value.toString(16).padStart(2, "0")).join("").toUpperCase()}`
      };
    }
    return null;
  }

  function renderColourInputs() {
    const isColour = ["hex", "rgb"].includes(sourceSelect.value);
    const entry = document.querySelector("#colour-entry");
    const fields = document.querySelector("#colour-input-fields");
    entry.hidden = !isColour;
    document.querySelector("#upload-zone").hidden = isColour;
    fields.replaceChildren();
    document.querySelector("#colour-result").textContent = "";
    document.querySelector("#colour-swatch").querySelector("span").style.backgroundColor = "";
    if (!isColour) return;

    if (sourceSelect.value === "hex") {
      const label = document.createElement("label");
      label.className = "colour-field";
      label.innerHTML = '<span>HEX</span><input id="colour-input" type="text" maxlength="7" placeholder="#6C63FF" autocomplete="off" spellcheck="false">';
      fields.append(label);
      label.querySelector("input").addEventListener("input", () => { clearResult(); updateColourPreview(); });
    } else {
      for (const channel of ["R", "G", "B"]) {
        const label = document.createElement("label");
        label.className = "colour-field";
        label.innerHTML = `<span>${channel}</span><input class="rgb-input" type="number" min="0" max="255" step="1" placeholder="${channel}" inputmode="numeric">`;
        fields.append(label);
        label.querySelector("input").addEventListener("input", () => { clearResult(); updateColourPreview(); });
      }
    }
    updateColourPreview();
  }

  function updateColourPreview() {
    const parsed = parseColour();
    const swatch = document.querySelector("#colour-swatch").querySelector("span");
    swatch.style.backgroundColor = parsed ? parsed.hex : "";
    updateActionState();
  }

  function updateActionState() {
    const source = sourceSelect.value;
    const target = targetSelect.value;
    const supported = Boolean(source && target && (convertible[source] || []).includes(target));
    const colourMode = ["hex", "rgb"].includes(source);
    const hasInput = colourMode ? Boolean(parseColour()) : Boolean(selectedFile);
    convertButton.disabled = !supported || !hasInput;
    downloadButton.hidden = !resultBlob;
    convertButton.hidden = Boolean(resultBlob);
    const lossyImage = ["jpg", "webp"].includes(target) || target === "pdf" && ["jpg", "png", "webp"].includes(source);
    const dropsAnimation = source === "gif" && ["jpg", "png", "webp"].includes(target);
    warning.hidden = !(selectedFile && (lossyImage || dropsAnimation));
    warning.textContent = lossyImage
      ? target === "pdf"
        ? "The image is re-encoded as JPEG inside this PDF, so some detail or transparency may be reduced."
        : "This format uses lossy compression. Fine detail or transparency may be reduced."
      : dropsAnimation ? "Only the first frame of this animated GIF will be kept." : "";
    const availableTargets = convertible[source] || [];
    const hint = !source
      ? "Select a source format, then a highlighted destination."
      : target && supported
        ? `${labels[source]} → ${labels[target]}. Click either selected format to clear it.`
        : target
          ? "This direction is not supported. Choose another destination or click the selected format to clear it."
          : availableTargets.length
            ? `${labels[source]} selected as the source. Choose a highlighted destination, or click it again to clear.`
            : ["mp3", "mp4", "mov", "wav"].includes(source)
              ? "Media conversion isn’t available in this static browser tool."
              : "No conversion is available for this source type.";
    const workbenchHint = supported && ["hex", "rgb"].includes(source)
      ? `${labels[source]} → ${labels[target]}. Enter your colour below. RGB uses three separate values.`
      : hint;
    document.querySelector("#format-hint").textContent = hint;
    document.querySelector("#format-hint-workbench").textContent = workbenchHint;
    document.querySelector("#go-to-conversion").disabled = !supported;
  }

  function setCategory(category, preferredSource) {
    selectedCategory = category;
    directionFlipped = false;
    sourceSelect.value = preferredSource || formats[category][0];
    targetSelect.value = "";
    updateTargets();
    fileInput.value = "";
    selectedFile = null;
    selectedFiles = [];
    clearPreview();
    clearResult();
    setText("#file-count", "");
    chooseButton.hidden = false;
    updateUploadButton();
    renderColourInputs();
  }

  function clearPreview() {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    previewUrls = [];
    preview.classList.remove("file-preview-multiple", "file-preview-browser");
    preview.replaceChildren();
    preview.hidden = true;
    chooseButton.hidden = false;
  }

  function clearResult() {
    resultBlob = null;
    resultName = "";
    downloadButton.hidden = true;
    convertButton.hidden = false;
  }

  function formatBytes(bytes) {
    return bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  }

  function fileFormat(file) {
    const extension = file.name.split(".").pop().toLowerCase();
    return extension === "jpeg" ? "jpg" : extension;
  }

  function wordCount(text) {
    return (text.trim().match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu) || []).length;
  }

  function addFiles(files) {
    const incoming = Array.from(files);
    const combined = fileInput.multiple ? [...selectedFiles, ...incoming] : incoming;
    const seen = new Set();
    const unique = combined.filter(file => {
      const key = `${file.name}\u0000${file.size}\u0000${file.lastModified}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    showFiles(unique).catch(error => window.DataKit.showToast(error.message));
  }

  async function showLargePreview(file, index) {
    const stage = preview.querySelector(".file-preview-stage");
    if (!stage) return;
    selectedFile = file;
    stage.replaceChildren();
    preview.querySelectorAll(".file-thumbnail").forEach((thumbnail, thumbnailIndex) => {
      thumbnail.setAttribute("aria-pressed", String(thumbnailIndex === index));
    });
    const type = fileFormat(file);
    if (["jpg", "png", "webp", "gif"].includes(type)) {
      const image = document.createElement("img");
      image.className = "file-preview-large-image";
      image.src = URL.createObjectURL(file);
      image.alt = `Preview of ${file.name}`;
      previewUrls.push(image.src);
      stage.append(image, makeMeta(file));
      setText("#file-count", selectedFiles.length > 1
        ? `${selectedFiles.length} images selected · order will be preserved in the PDF`
        : "Image preview");
    } else if (type === "pdf") {
      const frame = document.createElement("iframe");
      frame.src = URL.createObjectURL(file);
      frame.title = `Preview of ${file.name}`;
      previewUrls.push(frame.src);
      stage.append(frame, makeMeta(file));
      setText("#file-count", "PDF preview");
    } else if (["txt", "md", "csv", "json", "html", "hex", "rgb"].includes(type)) {
      const text = await file.text();
      if (selectedFile !== file) return;
      const content = document.createElement("pre");
      content.className = "file-text-preview";
      content.textContent = text.slice(0, 4000);
      const stats = document.createElement("small");
      stats.className = "file-meta file-preview-stats";
      stats.textContent = `${wordCount(text).toLocaleString()} words · ${Array.from(text).length.toLocaleString()} characters`;
      stage.append(content, makeMeta(file), stats);
      setText("#file-count", `${wordCount(text)} words · ${Array.from(text).length} characters`);
    } else {
      const icon = document.createElement("span");
      icon.className = "file-preview-generic-icon";
      icon.textContent = type.toUpperCase();
      stage.append(icon, makeMeta(file));
      setText("#file-count", `${formatBytes(file.size)} · Preview unavailable for this format`);
    }
  }

  function renderFileSelection(files, activeIndex = 0) {
    clearPreview();
    clearResult();
    selectedFiles = files;
    selectedFile = files[activeIndex] || null;
    if (!selectedFile) {
      updateUploadButton();
      updateActionState();
      return;
    }
    preview.hidden = false;
    preview.classList.add("file-preview-browser");
    const tray = document.createElement("div");
    tray.className = "file-thumbnail-tray";
    tray.setAttribute("role", "list");
    const stage = document.createElement("div");
    stage.className = "file-preview-stage";
    for (const [index, file] of files.entries()) {
      const item = document.createElement("div");
      item.className = "file-thumbnail-item";
      item.setAttribute("role", "listitem");
      const thumbnail = document.createElement("button");
      thumbnail.type = "button";
      thumbnail.className = "file-thumbnail";
      thumbnail.title = `Preview ${file.name}`;
      thumbnail.setAttribute("aria-label", `Preview ${file.name}`);
      thumbnail.setAttribute("aria-pressed", String(index === activeIndex));
      const type = fileFormat(file);
      if (["jpg", "png", "webp", "gif"].includes(type)) {
        const image = document.createElement("img");
        image.src = URL.createObjectURL(file);
        image.alt = "";
        previewUrls.push(image.src);
        thumbnail.append(image);
      } else {
        const icon = document.createElement("span");
        icon.className = "file-thumbnail-icon";
        icon.textContent = type.toUpperCase();
        thumbnail.append(icon);
      }
      thumbnail.addEventListener("click", () => {
        showLargePreview(file, index).catch(error => window.DataKit.showToast(error.message));
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "file-remove-button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Remove ${file.name}`);
      remove.addEventListener("click", () => {
        const remaining = selectedFiles.filter((_, selectedIndex) => selectedIndex !== index);
        if (!remaining.length) {
          clearSelectedFile();
          return;
        }
        fileInput.value = "";
        renderFileSelection(remaining, Math.min(index, remaining.length - 1));
      });
      item.append(thumbnail, remove);
      tray.append(item);
    }
    preview.append(tray, stage);
    updateUploadButton();
    showLargePreview(selectedFile, activeIndex).catch(error => window.DataKit.showToast(error.message));
    updateActionState();
  }

  async function showFiles(files) {
    const list = Array.from(files);
    if (!list.length) {
      clearSelectedFile();
      return;
    }
    if (list.length === 1) {
      renderFileSelection(list);
      return;
    }
    if (!fileInput.multiple) {
      clearSelectedFile();
      const message = "Multiple files can be combined when converting images to PDF.";
      setText("#format-hint-workbench", message);
      window.DataKit.showToast(message);
      return;
    }
    const invalid = list.filter(file => fileFormat(file) !== sourceSelect.value);
    if (invalid.length) {
      clearSelectedFile();
      const message = `Select only ${sourceSelect.value.toUpperCase()} images to combine them into one PDF.`;
      setText("#format-hint-workbench", message);
      window.DataKit.showToast(message);
      return;
    }
    renderFileSelection(list);
  }

  function makeMeta(file) {
    const meta = document.createElement("div");
    meta.className = "file-meta";
    const name = document.createElement("strong");
    name.textContent = file.name;
    const size = document.createElement("small");
    size.textContent = formatBytes(file.size);
    meta.append(name, size);
    return meta;
  }

  function parseCsv(input) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    for (let index = 0; index < input.length; index++) {
      const char = input[index];
      if (quoted) {
        if (char === '"' && input[index + 1] === '"') { cell += '"'; index++; }
        else if (char === '"') quoted = false;
        else cell += char;
      } else if (char === '"' && cell.length === 0) quoted = true;
      else if (char === ",") { row.push(cell); cell = ""; }
      else if (char === "\n" || char === "\r") {
        if (char === "\r" && input[index + 1] === "\n") index++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += char;
    }
    if (quoted) throw new Error("The CSV file contains an unclosed quoted field.");
    if (cell.length || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(values => values.some(value => value !== ""));
  }

  function csvEscape(value) {
    const text = String(value ?? "");
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  }

  function csvToJson(csv) {
    const rows = parseCsv(csv);
    if (rows.length < 2) throw new Error("CSV needs a header row and at least one data row.");
    const headers = rows[0].map((header, index) => header.trim() || `column${index + 1}`);
    return JSON.stringify(rows.slice(1).map(row => Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""]))), null, 2);
  }

  function jsonToCsv(input) {
    const data = JSON.parse(input);
    if (!Array.isArray(data) || !data.length || data.some(item => !item || typeof item !== "object" || Array.isArray(item))) {
      throw new Error("JSON to CSV needs a non-empty array of objects.");
    }
    const headers = [...new Set(data.flatMap(item => Object.keys(item)))];
    if (!headers.length) throw new Error("The JSON objects contain no fields.");
    return [headers.map(csvEscape).join(","), ...data.map(item => headers.map(key => csvEscape(item[key])).join(","))].join("\r\n");
  }

  function markdownToText(value) {
    return value.replace(/```[\s\S]*?```/g, match => match.replace(/^```[^\n]*\n?|```$/g, ""))
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/^\s{0,3}#{1,6}\s+/gm, "")
      .replace(/^\s{0,3}>\s?/gm, "")
      .replace(/^\s*[-*+]\s+/gm, "")
      .replace(/^\s*\d+\.\s+/gm, "")
      .replace(/(\*\*|__|\*|_|~~|`)/g, "");
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function htmlToText(html) {
    const documentNode = new DOMParser().parseFromString(html, "text/html");
    documentNode.querySelectorAll("script,style").forEach(element => element.remove());
    return documentNode.body.innerText || documentNode.body.textContent || "";
  }

  async function loadScript(src, globalName) {
    if (window[globalName]) return window[globalName];
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => window[globalName] ? resolve() : reject(new Error(`${globalName} did not load correctly.`));
      script.onerror = () => reject(new Error(`Could not load ${globalName}. Check your internet connection and try again.`));
      document.head.append(script);
    });
    return window[globalName];
  }

  async function convertDocxToHtml(file) {
    const JSZip = await loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "JSZip");
    const zip = await JSZip.loadAsync(file);
    const documentXml = zip.file("word/document.xml");
    if (!documentXml) throw new Error("This DOCX file is missing its main document.");
    const xml = new DOMParser().parseFromString(await documentXml.async("text"), "application/xml");
    const paragraphs = [...xml.getElementsByTagNameNS("*", "p")].map(paragraph =>
      [...paragraph.getElementsByTagNameNS("*", "t")].map(node => node.textContent).join("")
    ).filter(Boolean);
    if (!paragraphs.length) throw new Error("No readable paragraphs were found in this DOCX file.");
    return new Blob([`<!doctype html><meta charset="utf-8"><article>${paragraphs.map(text => `<p>${escapeHtml(text)}</p>`).join("\n")}</article>`], { type: "text/html;charset=utf-8" });
  }

  async function convertHtmlToDocx(file) {
    const JSZip = await loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "JSZip");
    const parser = new DOMParser();
    const html = parser.parseFromString(await file.text(), "text/html");
    html.querySelectorAll("script,style,iframe,object").forEach(element => element.remove());
    const blocks = [...html.body.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,blockquote,pre")];
    const textBlocks = blocks.length ? blocks.map(element => element.textContent.trim()).filter(Boolean) : [html.body.textContent.trim()].filter(Boolean);
    if (!textBlocks.length) throw new Error("The HTML file contains no readable text.");
    const paragraphs = textBlocks.map(text => `<w:p><w:r><w:t xml:space="preserve">${escapeHtml(text)}</w:t></w:r></w:p>`).join("");
    const zip = new JSZip();
    zip.file("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
    zip.folder("_rels").file(".rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    zip.folder("word").file("document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr/></w:body></w:document>`);
    return zip.generateAsync({ type: "blob", mimeType: mimeTypes.docx });
  }

  function canvasImage(file, outputType) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        if (!context) { URL.revokeObjectURL(url); reject(new Error("Your browser could not create an image canvas.")); return; }
        if (outputType === "image/jpeg") {
          context.fillStyle = "#fff";
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        context.drawImage(image, 0, 0);
        canvas.toBlob(blob => {
          URL.revokeObjectURL(url);
          if (blob && blob.type === outputType) resolve(blob);
          else if (blob) reject(new Error(`This browser cannot encode ${outputType}.`));
          else reject(new Error("The browser could not encode this image format."));
        }, outputType, 0.92);
      };
      image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("This image could not be opened by the browser.")); };
      image.src = url;
    });
  }

  function jpegBytes(file) {
    return new Promise((resolve, reject) => {
      canvasImage(file, "image/jpeg").then(async blob => resolve(new Uint8Array(await blob.arrayBuffer())), reject);
    });
  }

  function createPdf(imageBytesList) {
    const pageW = 595.28;
    const pageH = 841.89;
    const objects = [];
    const pageIds = imageBytesList.map((_, index) => 3 + index * 3);
    objects.push({ id: 1, parts: ["<< /Type /Catalog /Pages 2 0 R >>"] });
    objects.push({ id: 2, parts: [`<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`] });

    imageBytesList.forEach((image, index) => {
      const pageId = pageIds[index];
      const imageId = pageId + 1;
      const contentId = pageId + 2;
      const pageObject = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im${index + 1} ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`;
      const scale = Math.min(pageW / image.width, pageH / image.height);
      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;
      const drawX = (pageW - drawWidth) / 2;
      const drawY = (pageH - drawHeight) / 2;
      const draw = `q ${drawWidth} 0 0 ${drawHeight} ${drawX} ${drawY} cm /Im${index + 1} Do Q`;
      const content = new TextEncoder().encode(draw);
      objects.push({ id: pageId, parts: [pageObject] });
      objects.push({ id: imageId, parts: [`<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>\nstream\n`, image.bytes, "\nendstream"] });
      objects.push({ id: contentId, parts: [`<< /Length ${content.length} >>\nstream\n`, content, "\nendstream"] });
    });

    const encoder = new TextEncoder();
    const parts = [encoder.encode("%PDF-1.4\n%DataKit\n")];
    const offsets = [0];
    let byteOffset = parts[0].length;
    for (const object of objects) {
      offsets[object.id] = byteOffset;
      const head = encoder.encode(`${object.id} 0 obj\n`);
      parts.push(head); byteOffset += head.length;
      for (const part of object.parts) {
        const bytes = typeof part === "string" ? encoder.encode(part) : part;
        parts.push(bytes); byteOffset += bytes.length;
      }
      const tail = encoder.encode("\nendobj\n");
      parts.push(tail); byteOffset += tail.length;
    }
    const xrefOffset = byteOffset;
    const xref = [`xref\n0 ${objects.length + 1}\n`, "0000000000 65535 f \n"];
    for (let id = 1; id <= objects.length; id++) xref.push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
    const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    parts.push(encoder.encode(xref.join("") + trailer));
    return new Blob(parts, { type: "application/pdf" });
  }

  async function imageToPdf(files) {
    const images = [];
    for (const file of files) {
      const bytes = await jpegBytes(file);
      const bitmap = await createImageBitmap(file);
      images.push({ width: bitmap.width, height: bitmap.height, bytes });
      bitmap.close();
    }
    return createPdf(images);
  }

  async function convertFile(file, target) {
    const source = sourceSelect.value;
    if (["jpg", "png", "webp", "gif"].includes(source) && ["jpg", "png", "webp"].includes(target)) {
      const mime = mimeTypes[target];
      return canvasImage(file, mime);
    }
    if (["jpg", "png", "webp"].includes(source) && target === "pdf") return imageToPdf([file]);
    if (source === "txt" && target === "md") return new Blob([await file.text()], { type: mimeTypes.md });
    if (source === "md" && target === "txt") return new Blob([markdownToText(await file.text())], { type: mimeTypes.txt });
    if (source === "csv" && target === "json") return new Blob([csvToJson(await file.text())], { type: mimeTypes.json });
    if (source === "json" && target === "csv") return new Blob([jsonToCsv(await file.text())], { type: mimeTypes.csv });
    if (source === "docx" && target === "html") return convertDocxToHtml(file);
    if (source === "html" && target === "docx") return convertHtmlToDocx(file);
    if (source === "hex" && target === "rgb") {
      const value = (await file.text()).trim();
      if (!/^#?([\da-f]{3}|[\da-f]{6})$/i.test(value)) throw new Error("Enter a HEX colour such as #6C63FF.");
      const full = value.replace("#", "").length === 3 ? value.replace("#", "").split("").map(char => char + char).join("") : value.replace("#", "");
      const channels = full.match(/.{2}/g).map(channel => parseInt(channel, 16));
      return new Blob([`rgb(${channels.join(", ")})`], { type: mimeTypes.txt });
    }
    if (source === "rgb" && target === "hex") {
      const values = (await file.text()).match(/\d+(?:\.\d+)?/g)?.map(Number);
      if (!values || values.length < 3 || values.slice(0, 3).some(value => value < 0 || value > 255)) throw new Error("Enter an RGB colour such as rgb(108, 99, 255).");
      return new Blob([`#${values.slice(0, 3).map(value => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase()}`], { type: mimeTypes.txt });
    }
    throw new Error("This format pair is not supported.");
  }

  function acceptFor(format) {
    const accept = {
      jpg: ".jpg,.jpeg,image/jpeg", png: ".png,image/png", webp: ".webp,image/webp", gif: ".gif,image/gif",
      pdf: ".pdf,application/pdf", txt: ".txt,text/plain", md: ".md,.markdown,text/markdown",
      csv: ".csv,text/csv", json: ".json,application/json", docx: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      html: ".html,.htm,text/html", hex: ".txt", rgb: ".txt"
    };
    return accept[format] || "";
  }

  function initializeFormatOptions() {
    sourceSelect.replaceChildren(new Option("", ""));
    targetSelect.replaceChildren(new Option("", ""));
    allFormats.forEach(format => {
      sourceSelect.append(new Option(labels[format], format));
      targetSelect.append(new Option(labels[format], format));
    });
    sourceSelect.value = "";
    targetSelect.value = "";
  }

  function clearSelectedFile() {
    selectedFile = null;
    selectedFiles = [];
    fileInput.value = "";
    clearPreview();
    clearResult();
    setText("#file-count", "");
    updateUploadButton();
  }

  function startConversion() {
    if (!sourceSelect.value || !(convertible[sourceSelect.value] || []).includes(targetSelect.value)) return;
    document.querySelector("#convert-setup").hidden = true;
    document.querySelector("#conversion-workbench").hidden = false;
    renderColourInputs();
    updateDirectionDisplay();
    updateActionState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelector("#format-options").addEventListener("click", event => {
    const option = event.target.closest("[data-format]");
    if (!option) return;
    const format = option.dataset.format;
    if (format === sourceSelect.value) {
      sourceSelect.value = "";
      sourceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (format === targetSelect.value) {
      targetSelect.value = "";
      targetSelect.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (option.disabled) {
      return;
    } else if (!sourceSelect.value) {
      sourceSelect.value = format;
      sourceSelect.dispatchEvent(new Event("change", { bubbles: true }));
    } else if ((convertible[sourceSelect.value] || []).includes(format)) {
      targetSelect.value = format;
      targetSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });

  sourceSelect.addEventListener("change", () => {
    clearSelectedFile();
    targetSelect.value = "";
    updateTargets();
    renderColourInputs();
  });
  targetSelect.addEventListener("change", () => {
    clearResult();
    updateFileInputOptions();
    renderFormatGroups(document.querySelector("#format-options"));
    updateDirectionDisplay();
    updateActionState();
  });
  document.querySelector("#go-to-conversion").addEventListener("click", startConversion);
  document.querySelector("#back-to-formats").addEventListener("click", () => {
    clearSelectedFile();
    document.querySelector("#conversion-workbench").hidden = true;
    document.querySelector("#convert-setup").hidden = false;
    renderColourInputs();
    updateTargets(targetSelect.value, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.querySelector("#swap-formats").addEventListener("click", () => {
    const oldSource = sourceSelect.value;
    const oldTarget = targetSelect.value;
    if (!oldSource || !oldTarget) return;
    sourceSelect.value = oldTarget;
    directionFlipped = !directionFlipped;
    clearSelectedFile();
    updateTargets(oldSource, true);
    renderColourInputs();
    updateActionState();
  });
  document.querySelector("#choose-file").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const files = Array.from(fileInput.files);
    fileInput.value = "";
    if (files.length) addFiles(files);
  });
  document.querySelector("#upload-zone").addEventListener("dragover", event => { event.preventDefault(); event.currentTarget.classList.add("dragover"); });
  document.querySelector("#upload-zone").addEventListener("dragleave", event => event.currentTarget.classList.remove("dragover"));
  document.querySelector("#upload-zone").addEventListener("drop", event => {
    event.preventDefault();
    event.currentTarget.classList.remove("dragover");
    const files = Array.from(event.dataTransfer.files);
    if (files.length) addFiles(files);
  });
  convertButton.addEventListener("click", async () => {
    const colourMode = ["hex", "rgb"].includes(sourceSelect.value);
    if (!selectedFile && !colourMode) return;
    convertButton.disabled = true;
    try {
      if (colourMode) {
        const colour = parseColour();
        if (!colour) throw new Error("Enter a valid colour value to continue.");
        const converted = targetSelect.value === "hex"
          ? colour.hex
          : `rgb(${colour.channels.join(", ")})`;
        resultBlob = new Blob([converted], { type: mimeTypes.txt });
        resultName = `colour.${targetSelect.value}`;
        document.querySelector("#colour-result").textContent = targetSelect.value === "rgb"
          ? `R ${colour.channels[0]}  ·  G ${colour.channels[1]}  ·  B ${colour.channels[2]}`
          : converted;
        document.querySelector("#colour-swatch").querySelector("span").style.backgroundColor = colour.hex;
      } else {
        if (targetSelect.value === "pdf" && selectedFiles.length > 1) {
          resultBlob = await imageToPdf(selectedFiles);
          resultName = "combined-images.pdf";
        } else {
          resultBlob = await convertFile(selectedFile, targetSelect.value);
          const base = selectedFile.name.replace(/\.[^.]+$/, "");
          resultName = `${base}.${targetSelect.value}`;
        }
      }
      downloadButton.hidden = false;
      convertButton.hidden = true;
      window.DataKit.showToast("Your file is ready to download.");
    } catch (error) {
      resultBlob = null;
      window.DataKit.showToast(error.message);
    } finally {
      updateActionState();
    }
  });
  downloadButton.addEventListener("click", () => {
    if (!resultBlob) return;
    const url = URL.createObjectURL(resultBlob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = resultName;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  });
  function openConversion(category, source, target) {
    setCategory(category, source);
    updateTargets(target);
    startConversion();
  }

  window.DataKitConverters = { setCategory, openConversion };
  initializeFormatOptions();
  renderFormatGroups(document.querySelector("#format-options"));
  updateTargets();
  const requestedSource = new URLSearchParams(window.location.search).get("source");
  const requestedTarget = new URLSearchParams(window.location.search).get("target");
  const requestedGroup = formatGroups.find(group => group.formats.includes(requestedSource));
  if (requestedGroup && (convertible[requestedSource] || []).includes(requestedTarget)) {
    document.addEventListener("DOMContentLoaded", () => openConversion(requestedGroup.id, requestedSource, requestedTarget), { once: true });
  }
})();
