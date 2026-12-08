(() => {
  const workspace = document.querySelector("#tool-workspace");
  let activeTool = "";
  let outputBlob = null;
  let outputName = "";
  let mathKeyHandler = null;

  const toolCopy = {
    qr: {
      title: "QR reader & maker",
      intro: "Create a QR code or read one from an image. Images are processed locally in your browser."
    },
    "pdf-merge": {
      title: "PDF merger",
      intro: "Choose two or more PDFs. Their pages will be joined in the order shown below."
    },
    site: {
      title: "Single site extractor",
      intro: "Extract text from a public webpage or a PDF. Webpage extraction depends on the site allowing browser access (CORS)."
    },
    math: {
      title: "Math calculator",
      intro: "Use +, −, ×, ÷, %, powers, roots, logarithms, pi and e. Calculations are evaluated safely."
    },
    youtube: {
      title: "YouTube link helper",
      intro: "Open a video on YouTube. Direct audio/video downloading is not available in this static tool."
    }
  };

  function workspaceFrame(title, description, body) {
    hideMathHotbar();
    workspace.hidden = false;
    workspace.innerHTML = `<button type="button" class="workspace-close" aria-label="Close tool">×</button><h2>${title}</h2><p>${description}</p>${body}`;
    workspace.querySelector(".workspace-close").addEventListener("click", () => {
      workspace.hidden = true;
      activeTool = "";
      hideMathHotbar();
    });
    outputBlob = null;
    outputName = "";
  }

  function hideMathHotbar() {
    if (mathKeyHandler) window.removeEventListener("keydown", mathKeyHandler);
    mathKeyHandler = null;
    const hotbar = document.querySelector("#calculator-hotbar");
    if (hotbar) hotbar.hidden = true;
    document.body.classList.remove("calculator-hotbar-open");
  }

  function button(text, className = "button-primary") {
    const element = document.createElement("button");
    element.type = "button";
    element.className = className;
    element.textContent = text;
    return element;
  }

  function showMessage(message, output = "#tool-output") {
    const element = workspace.querySelector(output);
    if (element) element.textContent = message;
    else window.DataKit.showToast(message);
  }

  function exposeDownload(blob, filename, container = "#tool-download") {
    outputBlob = blob;
    outputName = filename;
    const area = workspace.querySelector(container);
    area.replaceChildren();
    const download = button("Download ↓");
    download.addEventListener("click", () => {
      if (!outputBlob) return;
      const url = URL.createObjectURL(outputBlob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = outputName;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
    area.append(download);
  }

  function loadScript(src, globalName) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => window[globalName] ? resolve(window[globalName]) : reject(new Error(`${globalName} did not load correctly.`));
      script.onerror = () => reject(new Error(`Could not load ${globalName}. Check your internet connection and try again.`));
      document.head.append(script);
    });
  }

  function makeQrTool() {
    workspaceFrame(toolCopy.qr.title, toolCopy.qr.intro, `
      <div class="workspace-form">
        <label>Text or link for a QR code<input id="qr-text" type="text" placeholder="https://example.com"></label>
        <div class="workspace-actions"><button class="button-primary" id="qr-create" type="button">Create QR code</button></div>
        <div id="qr-result" aria-live="polite"></div>
        <hr>
        <label>Read a QR code from an image<input id="qr-file" type="file" accept="image/*"></label>
        <div id="qr-scan-result" class="tool-output" role="status" aria-live="polite"></div>
        <p class="form-hint">The image is read locally. Your browser needs to be online the first time the QR reading library is loaded.</p>
      </div>`);
    workspace.querySelector("#qr-create").addEventListener("click", async () => {
      const value = workspace.querySelector("#qr-text").value.trim();
      const target = workspace.querySelector("#qr-result");
      target.replaceChildren();
      if (!value) { showMessage("Enter some text or a link first.", "#qr-scan-result"); return; }
      try {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js", "QRCode");
        const holder = document.createElement("div");
        holder.className = "qr-canvas";
        target.append(holder);
        new window.QRCode(holder, { text: value, width: 220, height: 220, correctLevel: window.QRCode.CorrectLevel.M });
      } catch (error) { window.DataKit.showToast(error.message); }
    });
    workspace.querySelector("#qr-file").addEventListener("change", async event => {
      const file = event.target.files[0];
      if (!file) return;
      const result = workspace.querySelector("#qr-scan-result");
      result.textContent = "Reading QR code…";
      try {
        const jsQR = await loadScript("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js", "jsQR");
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width; canvas.height = bitmap.height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(bitmap, 0, 0);
        const code = jsQR(context.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
        bitmap.close();
        canvas.width = 0; canvas.height = 0;
        result.textContent = code ? code.data : "No QR code was found. Try a sharper, well-lit image.";
      } catch (error) { result.textContent = error.message; }
    });
  }

  function makePdfMerger() {
    workspaceFrame(toolCopy["pdf-merge"].title, toolCopy["pdf-merge"].intro, `
      <div class="workspace-form">
        <label>Select PDF files<input id="pdf-files" type="file" accept="application/pdf,.pdf" multiple></label>
        <ol class="pdf-list" id="pdf-list"></ol>
        <div class="workspace-actions"><button class="button-primary" id="merge-pdfs" type="button" disabled>Merge PDFs</button><div id="tool-download"></div></div>
        <div id="tool-output" class="tool-output" role="status" aria-live="polite"></div>
      </div>`);
    const filesInput = workspace.querySelector("#pdf-files");
    const mergeButton = workspace.querySelector("#merge-pdfs");
    filesInput.addEventListener("change", () => {
      const list = workspace.querySelector("#pdf-list");
      list.replaceChildren();
      [...filesInput.files].forEach(file => {
        const row = document.createElement("li");
        row.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
        list.append(row);
      });
      mergeButton.disabled = filesInput.files.length < 2;
      workspace.querySelector("#tool-download").replaceChildren();
      workspace.querySelector("#tool-output").textContent = "";
    });
    mergeButton.addEventListener("click", async () => {
      const files = [...filesInput.files];
      if (files.length < 2) return;
      mergeButton.disabled = true;
      showMessage("Loading PDF tools and merging pages…");
      try {
        const PDFLib = await loadScript("https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js", "PDFLib");
        const merged = await PDFLib.PDFDocument.create();
        for (const file of files) {
          const source = await PDFLib.PDFDocument.load(await file.arrayBuffer());
          const pages = await merged.copyPages(source, source.getPageIndices());
          pages.forEach(page => merged.addPage(page));
        }
        const bytes = await merged.save();
        exposeDownload(new Blob([bytes], { type: "application/pdf" }), "merged.pdf");
        showMessage(`${files.length} PDFs merged. Your download is ready.`);
      } catch (error) {
        showMessage(`Could not merge these files: ${error.message}`);
      } finally { mergeButton.disabled = false; }
    });
  }

  async function extractPdfText(file) {
    const pdfjsLib = await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "pdfjsLib");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const pages = [];
    try {
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        const text = content.items.map(item => item.str || "").join(" ").replace(/\s+/g, " ").trim();
        if (text) pages.push(text);
      }
    } finally {
      await pdf.destroy();
    }
    if (!pages.length) throw new Error("No selectable text was found. This PDF may contain scanned images.");
    return pages.join("\n\n");
  }

  function makeSiteExtractor() {
    workspaceFrame(toolCopy.site.title, toolCopy.site.intro, `
      <div class="workspace-form">
        <label>Page URL (optional)<input id="site-url" type="url" placeholder="https://example.com/article"></label>
        <label>PDF file (optional)<input id="site-pdf" type="file" accept="application/pdf,.pdf"></label>
        <div class="workspace-actions"><button class="button-primary" id="extract-site" type="button">Extract text</button><div id="tool-download"></div></div>
        <div id="tool-output" class="tool-output" role="status" aria-live="polite"></div>
        <p class="form-hint">Enter a public page URL or select a PDF. PDF text is extracted locally; scanned PDFs without selectable text need OCR. Websites must allow browser access (CORS).</p>
      </div>`);
    const urlInput = workspace.querySelector("#site-url");
    const pdfInput = workspace.querySelector("#site-pdf");
    const output = workspace.querySelector("#tool-output");
    const downloadArea = workspace.querySelector("#tool-download");
    [urlInput, pdfInput].forEach(input => input.addEventListener("change", () => {
      output.textContent = "";
      downloadArea.replaceChildren();
    }));
    workspace.querySelector("#extract-site").addEventListener("click", async () => {
      const address = urlInput.value.trim();
      const pdfFile = pdfInput.files[0];
      downloadArea.replaceChildren();
      if (address && pdfFile) {
        output.textContent = "Enter a page URL or select a PDF, not both.";
        return;
      }
      if (!address && !pdfFile) {
        output.textContent = "Enter a page URL or select a PDF first.";
        return;
      }
      if (pdfFile) {
        output.textContent = "Reading PDF text…";
        try {
          const extracted = await extractPdfText(pdfFile);
          output.textContent = extracted;
          const filename = pdfFile.name.replace(/\.pdf$/i, "") || "document";
          exposeDownload(new Blob([extracted], { type: "text/plain;charset=utf-8" }), `${filename}-text.txt`);
        } catch (error) {
          output.textContent = `Could not extract PDF text: ${error.message}`;
        }
        return;
      }
      let url;
      try { url = new URL(address); } catch { output.textContent = "Enter a valid website address."; return; }
      if (!["http:", "https:"].includes(url.protocol)) { output.textContent = "Only HTTP and HTTPS website links are supported."; return; }
      output.textContent = "Fetching page…";
      try {
        const response = await fetch(url.href, { headers: { Accept: "text/html" } });
        if (!response.ok) throw new Error(`The website responded with ${response.status}.`);
        const html = await response.text();
        const page = new DOMParser().parseFromString(html, "text/html");
        page.querySelectorAll("script,style,noscript,svg,nav,footer,header,iframe").forEach(element => element.remove());
        const content = (page.querySelector("main,article") || page.body).innerText.trim().replace(/\n{3,}/g, "\n\n");
        if (!content) throw new Error("No readable page text was found.");
        output.textContent = content;
        exposeDownload(new Blob([content], { type: "text/plain;charset=utf-8" }), "page-text.txt");
      } catch (error) {
        output.textContent = error instanceof TypeError
          ? "The page couldn’t be read. The site may block browser access (CORS), or the network request failed."
          : error.message;
      }
    });
  }

  function evaluateMath(input) {
    const normalized = input.toLowerCase().replaceAll("×", "*").replaceAll("÷", "/");
    const tokens = normalized.match(/\d+(?:\.\d*)?|\.\d+|sqrt|root|log|ln|pi|e|[()+\-*/%^,]/g) || [];
    if (tokens.join("") !== normalized.replace(/\s+/g, "")) throw new Error("Use numbers, parentheses, operators, supported functions and constants only.");
    let index = 0;
    function primary() {
      if (tokens[index] === "(") {
        index++;
        const value = expression();
        if (tokens[index] !== ")") throw new Error("Check your parentheses.");
        index++;
        return value;
      }
      if (["sqrt", "root", "log", "ln"].includes(tokens[index])) {
        const name = tokens[index++];
        if (tokens[index++] !== "(") throw new Error(`${name} needs parentheses.`);
        const args = [];
        if (tokens[index] !== ")") {
          while (index < tokens.length) {
            args.push(expression());
            if (tokens[index] !== ",") break;
            index++;
          }
        }
        if (tokens[index] !== ")") throw new Error(`Check the arguments to ${name}.`);
        index++;
        if (name === "root") {
          if (args.length !== 2 || args[0] === 0) throw new Error("Use root(degree, value) with a non-zero degree.");
          if (args[1] < 0 && (!Number.isInteger(args[0]) || Math.abs(args[0]) % 2 !== 1)) {
            throw new Error("A negative value needs an odd integer root.");
          }
          if (args[0] < 0 && args[1] === 0) throw new Error("Cannot take a negative root of zero.");
          const degree = Math.abs(args[0]);
          const root = args[1] < 0 ? -((-args[1]) ** (1 / degree)) : args[1] ** (1 / degree);
          return args[0] < 0 ? 1 / root : root;
        }
        if (args.length !== 1) throw new Error(`${name} needs one value.`);
        if (name === "sqrt") {
          if (args[0] < 0) throw new Error("A square root needs a non-negative value.");
          return Math.sqrt(args[0]);
        }
        if (args[0] <= 0) throw new Error(`${name} needs a positive value.`);
        return name === "log" ? Math.log10(args[0]) : Math.log(args[0]);
      }
      if (tokens[index] === "pi") { index++; return Math.PI; }
      if (tokens[index] === "e") { index++; return Math.E; }
      const value = Number(tokens[index++]);
      if (!Number.isFinite(value)) throw new Error("Enter a valid calculation.");
      return value;
    }
    function power() {
      const left = primary();
      if (tokens[index] === "^") { index++; return left ** unary(); }
      return left;
    }
    function unary() {
      if (tokens[index] === "+") { index++; return unary(); }
      if (tokens[index] === "-") { index++; return -unary(); }
      return power();
    }
    function term() {
      let value = unary();
      while (["*", "/", "%"].includes(tokens[index])) {
        const operator = tokens[index++];
        const right = unary();
        if ((operator === "/" || operator === "%") && right === 0) throw new Error("Cannot divide by zero.");
        value = operator === "*" ? value * right : operator === "/" ? value / right : value % right;
      }
      return value;
    }
    function expression() {
      let value = term();
      while (tokens[index] === "+" || tokens[index] === "-") {
        const operator = tokens[index++];
        const right = term();
        value = operator === "+" ? value + right : value - right;
      }
      return value;
    }
    if (!tokens.length) throw new Error("Enter a calculation first.");
    const result = expression();
    if (index !== tokens.length || !Number.isFinite(result)) throw new Error("Check the calculation and try again.");
    return Number(result.toPrecision(12)).toString();
  }

  const mathShortcuts = [
    { key: "F1", label: "+", insert: "+" },
    { key: "F2", label: "−", insert: "-" },
    { key: "F3", label: "×", insert: "*" },
    { key: "F4", label: "÷", insert: "/" },
    { key: "F5", label: "x²", insert: "^2" },
    { key: "F6", label: "xⁿ", insert: "^" },
    { key: "F7", label: "√x", insert: "sqrt()", cursor: 5 },
    { key: "F8", label: "ⁿ√x", insert: "root(, )", cursor: 5 },
    { key: "F9", label: "log", insert: "log()", cursor: 4 },
    { key: "F10", label: "ln", insert: "ln()", cursor: 3 },
    { key: "F11", label: "π", insert: "pi" },
    { key: "F12", label: "e", insert: "e" }
  ];

  function insertMathShortcut(input, shortcut) {
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    input.setRangeText(shortcut.insert, start, end, "end");
    if (shortcut.cursor !== undefined) {
      const position = start + shortcut.cursor;
      input.setSelectionRange(position, position);
    }
    input.focus();
  }

  function showMathHotbar(input) {
    let hotbar = document.querySelector("#calculator-hotbar");
    if (!hotbar) {
      hotbar = document.createElement("section");
      hotbar.id = "calculator-hotbar";
      hotbar.className = "calculator-hotbar";
      hotbar.setAttribute("aria-label", "Calculator shortcuts");
      const heading = document.createElement("div");
      heading.className = "calculator-hotbar-heading";
      const title = document.createElement("span");
      title.textContent = "Quick math";
      const hint = document.createElement("span");
      hint.textContent = "F1–F12 shortcuts";
      heading.append(title, hint);
      const shortcuts = document.createElement("div");
      shortcuts.className = "calculator-shortcuts";
      for (const shortcut of mathShortcuts) {
        const keyButton = button("", "calculator-shortcut");
        keyButton.setAttribute("aria-label", `${shortcut.key}: ${shortcut.label}`);
        const keyLabel = document.createElement("span");
        keyLabel.className = "calculator-shortcut-key";
        keyLabel.textContent = shortcut.key;
        const symbol = document.createElement("span");
        symbol.className = "calculator-shortcut-label";
        symbol.textContent = shortcut.label;
        keyButton.append(keyLabel, symbol);
        keyButton.addEventListener("click", () => {
          const currentInput = workspace.querySelector("#math-input");
          if (currentInput) insertMathShortcut(currentInput, shortcut);
        });
        shortcuts.append(keyButton);
      }
      hotbar.append(heading, shortcuts);
      document.body.append(hotbar);
    }
    hotbar.hidden = false;
    document.body.classList.add("calculator-hotbar-open");
    mathKeyHandler = event => {
      const shortcut = mathShortcuts.find(item => item.key === event.key);
      if (!shortcut) return;
      const focused = document.activeElement;
      if (focused && focused !== input && focused.matches("input,textarea,select,[contenteditable='true']")) return;
      event.preventDefault();
      insertMathShortcut(input, shortcut);
    };
    window.addEventListener("keydown", mathKeyHandler);
  }

  function makeMath() {
    workspaceFrame(toolCopy.math.title, toolCopy.math.intro, `
      <div class="workspace-form">
        <label>Calculation<input id="math-input" type="text" placeholder="sqrt(9) + log(100)" inputmode="decimal"></label>
        <div class="workspace-actions"><button class="button-primary" id="calculate" type="button">Calculate</button></div>
        <div id="tool-output" class="tool-output" role="status" aria-live="polite"></div>
      </div>`);
    const input = workspace.querySelector("#math-input");
    showMathHotbar(input);
    const calculate = () => {
      try { showMessage(`Result: ${evaluateMath(input.value)}`); }
      catch (error) { showMessage(error.message); }
    };
    workspace.querySelector("#calculate").addEventListener("click", calculate);
    input.addEventListener("keydown", event => { if (event.key === "Enter") calculate(); });
  }

  function makeYoutube() {
    workspaceFrame(toolCopy.youtube.title, toolCopy.youtube.intro, `
      <div class="workspace-form">
        <label>YouTube video link<input id="youtube-url" type="url" placeholder="https://www.youtube.com/watch?v=…"></label>
        <div class="workspace-actions"><button class="button-primary" id="open-youtube" type="button">Open video ↗</button></div>
        <div id="tool-output" class="tool-output" role="status" aria-live="polite">For offline access, use the creator’s download or YouTube Premium where available.</div>
        <p class="form-hint">This helper does not download or extract audio/video.</p>
      </div>`);
    workspace.querySelector("#open-youtube").addEventListener("click", () => {
      const input = workspace.querySelector("#youtube-url");
      let url;
      try { url = new URL(input.value.trim()); } catch { showMessage("Enter a valid YouTube link."); return; }
      const allowedHosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtube-nocookie.com"];
      if (!allowedHosts.includes(url.hostname.toLowerCase())) { showMessage("This link does not appear to be from YouTube."); return; }
      window.open(url.href, "_blank", "noopener,noreferrer");
      showMessage("Opened the link on YouTube. Direct media downloads are not available here.");
    });
  }

  function makeVocab() {
    workspaceFrame("Vocabulary extractor", "Recognise English–German word pairs from images or PDFs. Review the results before downloading the JSON. Files are processed locally.", `
      <div class="workspace-form">
        <label>Images or text files (JPG, PNG, WebP, TXT, CSV, JSON)<input id="vocab-images" type="file" accept=".jpg,.jpeg,.png,.webp,.txt,.csv,.json,image/jpeg,image/png,image/webp,text/plain,text/csv,application/json" multiple></label>
        <label>PDF (optional)<input id="vocab-pdf" type="file" accept="application/pdf,.pdf"></label>
        <label>Vocabulary list name<input id="vocab-name" type="text" placeholder="e.g. Climate and society"></label>
        <label>Column layout<select id="vocab-format"><option value="two">English + German</option><option value="three">English + notes + German</option></select></label>
        <div class="workspace-actions"><button class="button-primary" id="vocab-recognize" type="button">Recognise vocabulary</button><button class="button-secondary" id="vocab-add" type="button">Add a row</button></div>
        <p class="form-hint" id="vocab-status" role="status" aria-live="polite">First use needs an internet connection to load the OCR libraries and English/German language data. Your files are not uploaded.</p>
        <div class="vocab-entries" id="vocab-entries"></div>
        <div class="workspace-actions"><button class="button-primary" id="vocab-download" type="button">Download vocabulary JSON</button></div>
      </div>`);
    window.DataKitVocabulary.init(workspace);
  }

  const creators = { qr: makeQrTool, "pdf-merge": makePdfMerger, site: makeSiteExtractor, math: makeMath, youtube: makeYoutube, vocab: makeVocab };
  window.DataKit = window.DataKit || {};
  window.DataKit.openTool = id => {
    activeTool = id;
    if (id === "image-pdf") {
      window.location.href = "converter.html?source=jpg&target=pdf";
      return;
    }
    const create = creators[id];
    if (create) create();
  };
  const requestedTool = new URLSearchParams(window.location.search).get("tool");
  if (requestedTool && creators[requestedTool]) {
    document.addEventListener("DOMContentLoaded", () => window.DataKit.openTool(requestedTool), { once: true });
  }
})();
