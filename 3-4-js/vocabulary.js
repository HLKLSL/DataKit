(() => {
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

  function rowsFromWords(words) {
    const rows = [];
    for (const word of words.filter(item => item.text && item.text.trim()).sort((a, b) => ((a.y0 + a.y1) / 2) - ((b.y0 + b.y1) / 2))) {
      const center = (word.y0 + word.y1) / 2;
      const height = Math.max(1, word.y1 - word.y0);
      const row = rows.find(candidate => Math.abs(candidate.center - center) <= Math.max(4, Math.min(candidate.height, height) * 0.55));
      if (row) {
        row.words.push(word);
        row.center = row.words.reduce((sum, item) => sum + (item.y0 + item.y1) / 2, 0) / row.words.length;
        row.height = Math.max(row.height, height);
      } else rows.push({ center, height, words: [word] });
    }
    return rows.map(row => row.words.sort((a, b) => a.x0 - b.x0));
  }

  function extractPairs(words) {
    const pairs = [];
    for (const row of rowsFromWords(words)) {
      const line = row.map(word => word.text.trim()).join(" ").trim();
      const explicit = line.split(/\s*(?:;|\||=>|->|–|—|\s-\s)\s*/);
      if (explicit.length >= 2 && explicit[0] && explicit.at(-1)) {
        pairs.push({ x: explicit[0].trim(), y: explicit.slice(1).join(" ").trim() });
        continue;
      }
      const gaps = row.slice(0, -1).map((word, index) => ({
        size: row[index + 1].x0 - word.x1,
        index
      })).sort((a, b) => b.size - a.size);
      const typicalHeight = row.reduce((sum, word) => sum + Math.max(1, word.y1 - word.y0), 0) / row.length;
      const gap = gaps[0];
      if (gap && gap.size >= Math.max(12, typicalHeight * 1.35)) {
        const split = gap.index + 1;
        pairs.push({
          x: row.slice(0, split).map(word => word.text.trim()).join(" "),
          y: row.slice(split).map(word => word.text.trim()).join(" ")
        });
      }
    }
    return pairs.filter(pair => pair.x && pair.y);
  }

  function wordsFromPdfItems(items, pageHeight) {
    const words = [];
    for (const item of items) {
      if (!item.str || !item.str.trim()) continue;
      const parts = item.str.trim().split(/\s+/);
      const totalChars = parts.reduce((sum, part) => sum + part.length, 0) || 1;
      const height = item.height || 10;
      let x = item.transform[4];
      const y0 = pageHeight - (item.transform[5] + height);
      const y1 = pageHeight - item.transform[5];
      for (const part of parts) {
        const width = item.width * (part.length / totalChars);
        words.push({ text: part, x0: x, x1: x + width, y0, y1 });
        x += width + Math.max(1, height * 0.15);
      }
    }
    return words;
  }

  function wordsFromOcr(data) {
    return (data.words || []).map(word => ({
      text: word.text, x0: word.bbox.x0, x1: word.bbox.x1, y0: word.bbox.y0, y1: word.bbox.y1
    }));
  }

  function parseTextPairs(text) {
    const entries = [];
    for (const line of text.split(/\r?\n/)) {
      const value = line.trim();
      if (!value) continue;
      const columns = value.split(/\s*(?:;|\||=>|->|–|—|\s-\s|\t)\s*/);
      if (columns.length >= 2 && columns[0].trim() && columns.slice(1).join(" ").trim()) {
        entries.push({ x: columns[0].trim(), y: columns.slice(1).join(" ").trim() });
      } else {
        const csvColumns = value.split(",");
        if (csvColumns.length === 2 && csvColumns.every(item => item.trim())) entries.push({ x: csvColumns[0].trim(), y: csvColumns[1].trim() });
      }
    }
    return entries;
  }

  function parseCsvPairs(text) {
    const rows = [];
    let row = [];
    let value = "";
    let quoted = false;
    for (let index = 0; index < text.length; index++) {
      const char = text[index];
      if (quoted) {
        if (char === '"' && text[index + 1] === '"') { value += '"'; index++; }
        else if (char === '"') quoted = false;
        else value += char;
      } else if (char === '"' && !value) quoted = true;
      else if (char === ",") { row.push(value.trim()); value = ""; }
      else if (char === "\n" || char === "\r") {
        if (char === "\r" && text[index + 1] === "\n") index++;
        row.push(value.trim()); rows.push(row); row = []; value = "";
      } else value += char;
    }
    if (quoted) throw new Error("The CSV file contains an unclosed quoted field.");
    if (value || row.length) { row.push(value.trim()); rows.push(row); }
    const headers = rows[0] || [];
    const headerWords = headers.map(item => item.toLowerCase());
    const hasHeader = headerWords.some(item => /^(english|german|en|de|x|y|word|term|translation|meaning|definition)$/.test(item));
    const records = hasHeader ? rows.slice(1) : rows;
    return records.map(record => ({
      x: String(record[0] || "").trim(),
      ...(record.length > 2 ? { z: String(record.slice(1, -1).join(", ")).trim() } : {}),
      y: String(record.length > 2 ? record.at(-1) : record[1] || "").trim()
    })).filter(entry => entry.x && entry.y);
  }

  function parseJsonPairs(text) {
    const data = JSON.parse(text);
    const rows = Array.isArray(data) ? data : Array.isArray(data.entries) ? data.entries : [];
    return rows.map(item => {
      if (Array.isArray(item)) return { x: String(item[0] ?? "").trim(), y: String(item[1] ?? "").trim() };
      return {
        x: String(item.x ?? item.english ?? item.en ?? "").trim(),
        y: String(item.y ?? item.german ?? item.de ?? "").trim()
      };
    }).filter(item => item.x && item.y);
  }

  async function loadOcr() {
    const pdfjsLib = await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "pdfjsLib");
    const tesseract = await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js", "Tesseract");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    return { pdfjsLib, tesseract };
  }

  async function recognizePdf(file, pdfjsLib, worker, status) {
    const pdfDocument = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const pairs = [];
    for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
      status.textContent = `Reading PDF page ${pageNumber} of ${pdfDocument.numPages}…`;
      const page = await pdfDocument.getPage(pageNumber);
      const content = await page.getTextContent();
      let found = extractPairs(wordsFromPdfItems(content.items, page.view[3] - page.view[1]));
      if (!found.length) {
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: Math.min(2.5, 2000 / base.width) });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        const result = await worker.recognize(canvas);
        found = extractPairs(wordsFromOcr(result.data));
        canvas.width = 0;
        canvas.height = 0;
      }
      pairs.push(...found);
    }
    await pdfDocument.destroy();
    return pairs;
  }

  function addEntry(container, values = { x: "", y: "" }, three = false) {
    const row = document.createElement("div");
    row.className = "vocab-entry";
    const english = document.createElement("input");
    english.type = "text";
    english.placeholder = "English";
    english.value = values.x || "";
    english.dataset.field = "x";
    const german = document.createElement("input");
    german.type = "text";
    german.placeholder = "German";
    german.value = values.y || "";
    german.dataset.field = "y";
    row.append(english, german);
    if (three) {
      row.style.gridTemplateColumns = "1fr 1fr 1fr";
      const notes = document.createElement("input");
      notes.type = "text";
      notes.placeholder = "Notes (optional)";
      notes.value = values.z || "";
      notes.dataset.field = "z";
      row.insertBefore(notes, german);
    }
    container.append(row);
  }

  function init(workspace) {
    const entries = workspace.querySelector("#vocab-entries");
    const status = workspace.querySelector("#vocab-status");
    const format = workspace.querySelector("#vocab-format");
    const collect = () => [...entries.querySelectorAll(".vocab-entry")].map(row => ({
      x: row.querySelector('[data-field="x"]').value.trim(),
      ...(format.value === "three" ? { z: row.querySelector('[data-field="z"]').value.trim() } : {}),
      y: row.querySelector('[data-field="y"]').value.trim()
    })).filter(entry => entry.x && entry.y);
    const render = items => {
      entries.replaceChildren();
      items.forEach(item => addEntry(entries, item, format.value === "three"));
    };

    workspace.querySelector("#vocab-add").addEventListener("click", () => addEntry(entries, {}, format.value === "three"));
    format.addEventListener("change", () => render(collect()));
    workspace.querySelector("#vocab-recognize").addEventListener("click", async event => {
      const images = [...workspace.querySelector("#vocab-images").files];
      const pdf = workspace.querySelector("#vocab-pdf").files[0];
      if (!images.length && !pdf) { status.textContent = "Choose at least one image, PDF, TXT, CSV or JSON file."; return; }
      const button = event.currentTarget;
      button.disabled = true;
      status.textContent = "Reading your files locally…";
      let worker;
      try {
        const imageFiles = [];
        const textFiles = [];
        for (const file of images) {
          if (/\.(?:jpg|jpeg|png|webp)$/i.test(file.name)) imageFiles.push(file);
          else textFiles.push(file);
        }
        for (const file of textFiles) {
          const extension = file.name.split(".").pop().toLowerCase();
          const text = await file.text();
          const pairs = extension === "json" ? parseJsonPairs(text) : extension === "csv" ? parseCsvPairs(text) : parseTextPairs(text);
          render([...collect(), ...pairs]);
        }
        const libraries = imageFiles.length || pdf ? await loadOcr() : null;
        if (imageFiles.length || pdf) {
          worker = await libraries.tesseract.createWorker("eng+deu", 1, {
            logger: message => {
              if (message.status === "recognizing text") status.textContent = `Text recognition: ${Math.round(message.progress * 100)}%`;
              else if (message.status) status.textContent = `OCR: ${message.status}…`;
            }
          });
          const found = [];
          for (const file of imageFiles) {
            status.textContent = `Reading ${file.name}…`;
            const bitmap = await createImageBitmap(file);
            const canvas = document.createElement("canvas");
            canvas.width = bitmap.width; canvas.height = bitmap.height;
            canvas.getContext("2d").drawImage(bitmap, 0, 0);
            const result = await worker.recognize(canvas);
            found.push(...extractPairs(wordsFromOcr(result.data)));
            bitmap.close();
            canvas.width = 0; canvas.height = 0;
          }
          if (pdf) found.push(...await recognizePdf(pdf, libraries.pdfjsLib, worker, status));
          render([...collect(), ...found]);
        }
        const unique = new Map(collect().map(entry => [`${entry.x.toLowerCase()}\u0000${entry.y.toLowerCase()}`, entry]));
        render([...unique.values()]);
        status.textContent = unique.size
          ? `Found ${unique.size} vocabulary pair${unique.size === 1 ? "" : "s"}. Check and edit the results before downloading.`
          : "No word pairs were found. Use rows formatted like “English; German” or check the image quality and layout.";
      } catch (error) {
        status.textContent = `Could not extract vocabulary: ${error.message}`;
      } finally {
        if (worker) await worker.terminate();
        button.disabled = false;
      }
    });
    workspace.querySelector("#vocab-download").addEventListener("click", () => {
      const name = workspace.querySelector("#vocab-name").value.trim();
      const list = collect();
      if (!name) { status.textContent = "Enter a list name before downloading."; return; }
      if (!list.length) { status.textContent = "Add at least one complete English–German pair."; return; }
      const documentData = {
        languageX: "English",
        ...(format.value === "three" ? { languageZ: "Notes" } : {}),
        languageY: "German",
        entries: list
      };
      const blob = new Blob([JSON.stringify(documentData, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
      const slug = name.trim().toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      if (!slug) { status.textContent = "Use a list name containing at least one letter or number."; return; }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${slug}.json`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      status.textContent = `Downloaded ${slug}.json with ${list.length} reviewed pair${list.length === 1 ? "" : "s"}.`;
    });
  }

  window.DataKitVocabulary = { init };
})();
