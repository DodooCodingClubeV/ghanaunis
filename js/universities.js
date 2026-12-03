// universities.js – the code for universities.html.
// It reads data/universities.csv and shows one card per university.

const list = document.getElementById("university-list");
const statusEl = document.getElementById("status");
const regionFilter = document.getElementById("region-filter");
const typeFilter = document.getElementById("type-filter");

let universities = []; // filled in once the CSV has loaded

// Draw the list, keeping only the universities that match the filters.
function render() {
  const region = regionFilter.value;
  const type = typeFilter.value;

  const shown = universities.filter(function (u) {
    return (region === "" || u.region === region) &&
           (type === "" || u.type === type);
  });

  statusEl.textContent = shown.length + " of " + universities.length + " universities";
  list.replaceChildren();

  shown.forEach(function (u) {
    const item = makeEl("li", "", "item");

    const title = u.short_name ? u.name + " (" + u.short_name + ")" : u.name;
    item.append(makeEl("h2", title));

    const details = makeEl("p", "", "meta");
    details.append(makeEl("span", u.type, "tag"));
    details.append(" " + (u.town ? u.town + ", " : "") + u.region + " Region");
    item.append(details);

    // Link to the programmes at this university (search by its ID).
    const programmes = makeEl("a", "See programmes");
    programmes.href = "programme.html?university=" + encodeURIComponent(u.university_id);
    item.append(programmes);

    if (u.website) {
      item.append(" · ");
      const site = makeEl("a", "Official website");
      site.href = u.website;
      site.rel = "noopener";
      item.append(site);
    }

    item.append(sourceLine(u));
    list.append(item);
  });
}

// Start here: load the data, fill the region list, then draw.
loadCSV("data/universities.csv")
  .then(function (rows) {
    universities = rows;

    // Build the region dropdown from the regions that appear in the data.
    const regions = [...new Set(rows.map(function (u) { return u.region; }))].sort();
    regions.forEach(function (r) {
      const option = makeEl("option", r);
      option.value = r;
      regionFilter.append(option);
    });

    render();
  })
  .catch(function (error) { showLoadError(statusEl, error); });

// Redraw whenever a filter changes.
regionFilter.addEventListener("change", render);
typeFilter.addEventListener("change", render);
