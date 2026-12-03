// programme.js – the code for programme.html.
// It reads data/programmes.csv (and data/universities.csv for the names).
//
//   programme.html?id=ug-bsc-nursing   -> one programme in detail
//   programme.html?q=nursing           -> programmes matching a search
//   programme.html?university=knust    -> programmes at one university
//   programme.html                     -> every programme

const content = document.getElementById("content");

// Load both files at the same time, then decide what to show.
Promise.all([loadCSV("data/programmes.csv"), loadCSV("data/universities.csv")])
  .then(function (results) {
    const programmes = results[0];
    const universities = results[1];

    // Make a quick lookup: university_id -> university row.
    const uniById = {};
    universities.forEach(function (u) { uniById[u.university_id] = u; });

    const id = getParam("id");
    if (id) {
      showOne(programmes, uniById, id);
    } else {
      showList(programmes, uniById);
    }
  })
  .catch(function (error) { showLoadError(content, error); });

// The university's name, or a note if the ID does not match any row.
function uniName(uniById, universityId) {
  const u = uniById[universityId];
  return u ? u.name : "Unknown university (" + universityId + ")";
}

// ---------- A list of programmes ----------
function showList(programmes, uniById) {
  const query = getParam("q").toLowerCase();
  const universityId = getParam("university");

  const shown = programmes.filter(function (p) {
    if (universityId && p.university_id !== universityId) return false;
    if (!query) return true;
    // Search in the programme name, field and university name.
    const u = uniById[p.university_id] || {};
    const words = [p.name, p.field, u.name, u.short_name].join(" ").toLowerCase();
    return words.includes(query);
  });

  content.replaceChildren();
  content.append(makeEl("h1", "Programmes"));

  // A search box, so people can search again from this page.
  const form = makeEl("form", "", "search");
  form.action = "programme.html";
  form.setAttribute("role", "search");
  const label = makeEl("label", "Search programmes or universities");
  label.htmlFor = "q";
  const row = makeEl("div", "", "search-row");
  const input = makeEl("input");
  input.id = "q";
  input.name = "q";
  input.type = "search";
  input.value = getParam("q");
  row.append(input, makeEl("button", "Search"));
  form.append(label, row);
  content.append(form);

  let summary = shown.length + " programme" + (shown.length === 1 ? "" : "s");
  if (query) summary += " matching “" + getParam("q") + "”";
  if (universityId) summary += " at " + uniName(uniById, universityId);
  content.append(makeEl("p", summary, "status"));

  const list = makeEl("ul", "", "list");
  shown.forEach(function (p) {
    const item = makeEl("li", "", "item");
    const title = makeEl("h2");
    const link = makeEl("a", p.name);
    link.href = "programme.html?id=" + encodeURIComponent(p.programme_id);
    title.append(link);
    item.append(title);

    const meta = makeEl("p", "", "meta");
    meta.append(makeEl("span", p.level, "tag"));
    meta.append(" " + p.field + " · " + uniName(uniById, p.university_id));
    item.append(meta);
    item.append(sourceLine(p));
    list.append(item);
  });
  content.append(list);
}

// ---------- One programme in detail ----------
function showOne(programmes, uniById, id) {
  const p = programmes.find(function (row) { return row.programme_id === id; });

  content.replaceChildren();
  if (!p) {
    content.append(makeEl("h1", "Programme not found"));
    const back = makeEl("a", "See all programmes");
    back.href = "programme.html";
    content.append(back);
    return;
  }

  document.title = p.name + " – GhanaUnis";
  content.append(makeEl("h1", p.name));
  content.append(makeEl("p", uniName(uniById, p.university_id), "lead"));

  // Each fact is one row in a definition list (<dl>): label, then value.
  // Empty cells show as "Missing" (see showValue in csv.js).
  const facts = makeEl("dl", "", "facts");
  function addFact(label, valueElement) {
    facts.append(makeEl("dt", label));
    const dd = makeEl("dd");
    dd.append(valueElement);
    facts.append(dd);
  }

  addFact("Field", showValue(p.field));
  addFact("Level", showValue(p.level));
  addFact("Length", showValue(p.duration_years, p.duration_years === "1" ? " year" : " years"));
  addFact("Core subjects needed", showValue(p.core_requirements));
  addFact("Elective subjects needed", showValue(p.elective_requirements));
  addFact("Cut-off aggregate",
    showValue(p.cut_off_aggregate, p.cut_off_year ? " (for " + p.cut_off_year + " admission)" : ""));
  addFact("Fees per year",
    p.fees_ghs === "" ? showValue("") :
      makeEl("span", "GHS " + Number(p.fees_ghs).toLocaleString("en-GH") +
        (p.fees_note ? " – " + p.fees_note : "")));

  content.append(facts);
  content.append(sourceLine(p));

  const back = makeEl("a", "← All programmes");
  back.href = "programme.html";
  content.append(back);
}
