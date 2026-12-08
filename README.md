# DataKit

DataKit is a static, GitHub Pages–ready collection of file converters and small browser tools. The interface is English by default and includes German, French, Dutch, Italian, Spanish, Russian, Chinese, Hindi and Latin. Selected files are processed in the browser; this project has no server or account backend.

## Project layout

Files use the requested `type-importance` folder convention:

- `1-1-html/` — primary website HTML
- `2-1-css/` — website styles
- `3-1-js/` — navigation, appearance, demo sign-in and favourites
- `3-2-js/` — file format conversion
- `3-3-js/` — QR, PDF, calculator, site and YouTube-link tools
- `3-4-js/` — vocabulary extraction and JSON export

The root `index.html` redirects GitHub Pages visitors to `1-1-html/index.html`. Keep this small entry point at the repository root for the standard GitHub Pages root deployment.

## Publish on GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose the branch and `/ (root)` folder, then save. No build step or package installation is required.

## Features and limitations

- The dashboard has three primary destinations: **Converter**, **Tools** and **Favourites**. The converter uses one grouped format picker: choose the source first, then a highlighted destination. Click a selected format again to clear it.
- Home, Converter, Tools and Favourites each have their own HTML page and share the same static assets.
- Supported local conversions include JPG/PNG/WebP to PDF or between supported image formats, text and Markdown, CSV and JSON, DOCX and HTML, and HEX and RGB.
- JPG/PNG/WebP to PDF accepts multiple images for a combined PDF. Uploaded files appear as removable thumbnails; select a thumbnail to open its larger preview.
- The calculator has a fixed F1–F12 shortcut bar for arithmetic, powers, roots, logarithms, pi and e.
- Signing in to the demo Milena account switches the interface to German and enables a floral botanical theme with illustrated roses, tulips and winding greenery.
- Unsupported conversion targets are disabled. Browser-only audio/video transcoding and PDF-to-image export are intentionally unavailable.
- PDF merging uses PDF-Lib, DOCX conversion uses JSZip, QR creation uses QRCode.js, QR reading uses jsQR, and vocabulary OCR uses PDF.js and Tesseract.js. These libraries and OCR language data are loaded from public CDNs when their tools are first used; an internet connection is needed for those first uses. Files are not sent to those libraries' servers.
- The site extractor can read a public webpage URL (subject to CORS) or extract selectable text from a PDF locally. Scanned PDFs require OCR and are not handled by this tool.
- The YouTube helper opens valid YouTube links only. It does not download videos or extract audio.
- The vocabulary tool accepts JPG, PNG, WebP, PDF, TXT, CSV and JSON. Review detected pairs before downloading the UTF-8 JSON. Its output follows the existing `languageX`, `languageY`, `entries` (`x` / `y`) vocabulary format; optional three-column entries include `z`.
- The Henry and Milena sign-ins are client-side demo conveniences. Their passwords are visible in the static JavaScript and are not secure authentication; do not use real or sensitive passwords.

## Run locally

Open `index.html` in a browser. For the best compatibility with PDF workers and browser APIs, serve the repository root with any static HTTP server and open the local URL.
