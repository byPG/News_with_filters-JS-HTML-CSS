# News with Filters

A responsive press release listing built with vanilla JavaScript, HTML and CSS. The project was originally developed as a recruitment task and demonstrates client-side filtering, state management and dynamic DOM rendering without a frontend framework.

## Features

- Combined filtering by release category, document type and publication year.
- Filter options generated dynamically from the local JSON dataset.
- Progressive content loading: nine articles initially, with six more displayed on each click.
- Responsive, masonry-style article layout using CSS multi-column layout.
- Empty-state feedback when no articles match the selected filters.

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox, multi-column layout and media queries)
- Vanilla JavaScript (ES6+)
- JSON and Fetch API
- Font Awesome 4.7 and Google Fonts

## Technical Implementation

The application retrieves press releases from a local JSON file using the Fetch API and `async/await`. A single state object stores the dataset, selected filters and visible article count. Articles are filtered using `Array.filter()` and displayed using `Array.slice()` and DOM methods. The category controls use event delegation, while dropdown options are derived from the dataset using `Array.map()` and `Set`.

## Project Structure

```text
├── data/
│   └── pressReleases.json
├── js/
│   └── main.js
├── source/
│   ├── font-awesome-4.7.0/
│   └── ... (image assets)
├── index.html
└── style.css
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/byPG/News_with_filters-JS-HTML-CSS.git
cd News_with_filters-JS-HTML-CSS
```

Start a local HTTP server using the VS Code Live Server extension or Python:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. A local HTTP server is required for loading the JSON dataset via `fetch()`; opening `index.html` directly from the file system may not work.

No npm dependencies or build step are required.

## Project Scope

This is a non-commercial frontend demonstration using a local sample dataset. Full article pages and a backend are outside the scope of the project. The article links in the original dataset are placeholders.

## Author

[byPG](https://github.com/byPG)
