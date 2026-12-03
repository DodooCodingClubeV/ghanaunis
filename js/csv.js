// csv.js – small helpers shared by every page.
// Load this file BEFORE the page's own script.

// Turn the text of a CSV file into a list of objects.
// The first line is the header row; its names become the object keys.
// Example: "id,name\nug,University of Ghana" -> [{ id: "ug", name: "University of Ghana" }]
// Cells wrapped in "double quotes" may contain commas, e.g. "English, Maths".
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (insideQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';          // "" inside quotes means one real quote mark
        i++;
      } else if (ch === '"') {
        insideQuotes = false; // closing quote
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      insideQuotes = true;    // opening quote
    } else if (ch === ",") {
      row.push(cell);         // end of a cell
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);         // end of a line
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") { // ignore Windows line-ending characters
      cell += ch;
    }
  }
  // The last line may not end with a newline.
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  const headers = rows[0].map(function (h) { return h.trim(); });
  const records = [];
  for (let r = 1; r < rows.length; r++) {
    if (rows[r].join("").trim() === "") continue; // skip blank lines
    const record = {};
    headers.forEach(function (name, col) {
      record[name] = (rows[r][col] || "").trim();
    });
    records.push(record);
  }
  return records;
}

// Download a CSV file and return its rows (see parseCSV).
// "async" means the page waits for the download without freezing.
async function loadCSV(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error("Could not load " + path + " (" + response.status + ")");
  }
  const text = await response.text();
  return parseCSV(text);
}

// Read a value from the address bar.
// For programme.html?id=ug-bsc-nursing, getParam("id") gives "ug-bsc-nursing".
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name) || "";
}

// Make a new HTML element with some text in it.
// We use textContent (not innerHTML) so text from the data can never
// be treated as HTML code. This keeps the site safe.
function makeEl(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}

// Product rule: an empty cell means "missing", and we say so.
// Never show 0 or a guess instead.
function showValue(value, suffix) {
  if (value === "") return makeEl("span", "Missing", "missing");
  return makeEl("span", value + (suffix || ""));
}

// The "Source: … · Checked: …" line that goes under every row of data.
function sourceLine(row) {
  const p = makeEl("p", "", "source");
  p.append("Source: ");
  if (row.source_url) {
    // Show just the website name (e.g. www.ug.edu.gh) to keep it short.
    // If the URL is badly typed, show it as it is instead of crashing.
    let label = row.source_url;
    try { label = new URL(row.source_url).hostname; } catch (e) { /* keep as is */ }
    const link = makeEl("a", label);
    link.href = row.source_url;
    link.rel = "noopener";
    p.append(link);
  } else {
    p.append(makeEl("span", "Missing", "missing"));
  }
  p.append(" · Checked: ");
  if (row.checked_date) {
    p.append(row.checked_date);
  } else {
    p.append(makeEl("span", "Not yet checked", "missing"));
  }
  return p;
}

// A friendly message when the data cannot be loaded.
function showLoadError(container, error) {
  container.replaceChildren(
    makeEl("p", "Sorry, we could not load the data. " +
      "If you opened this file straight from your computer, start a small " +
      "web server first (see README.md).", "error")
  );
  console.error(error);
}
