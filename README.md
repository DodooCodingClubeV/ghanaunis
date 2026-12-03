# GhanaUnis.com

A free guide that helps SHS graduates in Ghana, and their parents, find the right university programme. Built by Dodoo Coding Club alumni. See [docs/brief.md](docs/brief.md) for the full brief.

This is a **starter website**: plain HTML, CSS and JavaScript, with no frameworks and no build step. If you know a little HTML, you can read every file.

## Folder structure

```
ghanaunis/
├── index.html          Home page: the search box and the two big questions
├── universities.html   List of universities, with region and type filters
├── programme.html      List of programmes, search results, AND the page for one programme
│
├── css/
│   └── style.css       All the styling for every page, in one file
│
├── js/
│   ├── csv.js          Shared helpers: reads CSV files, shows "Missing", shows sources
│   ├── universities.js Code for universities.html
│   └── programme.js    Code for programme.html
│
├── data/
│   ├── universities.csv  One row per university
│   └── programmes.csv    One row per programme at one university
│
├── docs/
│   ├── brief.md        What GhanaUnis is, who it is for, what is in scope
│   └── data-schema.md  What each column in the data files means (the rules for data/)
│
└── README.md           This file
```

### What each folder is for, in plain English

- **The `.html` files** are the pages people see. Each one is mostly empty boxes; the JavaScript fills them with data.
- **`css/`** decides how things look: colours, sizes, spacing. It is written for phones first, then adjusts for bigger screens.
- **`js/`** is the code. `csv.js` is shared by every page, so load it first. Each page then has its own small file.
- **`data/`** is the content: spreadsheets saved as CSV. **Debbie's team owns these files.** To add a university or programme, add a row here. You do not need to touch any code.
- **`docs/`** explains the project and the rules. Read `data-schema.md` before editing anything in `data/`.

### How a page gets its data

1. The browser opens, for example, `universities.html`.
2. At the bottom of that page, `js/csv.js` and `js/universities.js` load.
3. `universities.js` asks for `data/universities.csv`, turns each row into an object, and builds the list on the page.

`programme.html` does three jobs depending on the address:

| Address | Shows |
|---|---|
| `programme.html` | Every programme |
| `programme.html?q=nursing` | Programmes matching a search (this is where the home page search box goes) |
| `programme.html?university=knust` | Programmes at one university |
| `programme.html?id=ug-bsc-nursing` | One programme in detail |

## Trust rules the code follows

- Every row shows its **source** (a link) and the **date it was checked**.
- An **empty cell shows as "Missing"**, never as `0` or a guess.
- If `checked_date` is empty, the site shows **"Not yet checked"**.

## The example data is NOT checked yet

The two universities (UG, KNUST) and three programmes are **examples to show how the site works**. Their `checked_date` is empty on purpose, and their `source_url` is just the university's home page. Requirements, cut-offs and fees are left empty because nobody has checked them against an official page yet. Debbie's team should replace these rows with checked data before anything goes live.

## Run it on your computer

The pages load CSV files, and browsers block that when you double-click an `.html` file. Start a tiny local web server in this folder instead. If you have Python:

```
python -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl + C` in the terminal to stop it.

(VS Code users can use the **Live Server** extension instead.)
