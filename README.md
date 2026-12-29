<div align="center">

# React Projects — Complete 23-App Source Archive

**Twenty-three real React applications, each shipped with both a clean `setup/` starter and a finished `final/` build.**  
Covering core hooks, forms, context, reducers, routing, debounced search, pagination, theming, and live API integrations—plus an upgraded editorial **Cocktails DB** showcase and commercial welcome page.

[![Projects](https://img.shields.io/badge/Projects-23_Complete_Apps-243830?style=flat-square)](#full-23-project-curriculum)
[![Folders](https://img.shields.io/badge/Directories-46_(setup_%2B_final)-8A6838?style=flat-square)](#repository-structure)
[![React](https://img.shields.io/badge/React-16.13_%2F_Router_v5-171513?style=flat-square)](#quick-start)
[![License](https://img.shields.io/badge/License-Commercial_Tiers_Available-243830?style=flat-square)](#licensing--pricing)

<br />

<img src="./screenshots/01-welcome-hero.png" alt="React Projects — Welcome Landing Page Hero" width="100%" />

</div>

---

## Why Developers, Teams & Instructors Buy This Archive

- **Dual `setup/` & `final/` Editions** — Every project directory separates clean starter scaffolding (`setup/`) from the completed working app (`final/`). Build hands-on first, then compare line-for-line against the solution.
- **Structured From Fundamentals to Live APIs** — Move naturally from single `useState` lists all the way through `useReducer`, `useContext`, `react-router-dom`, `AbortController`, infinite scroll, and third-party REST APIs.
- **Upgraded Showcase Flagship (Project 15)** — Includes a redesigned editorial **Cocktails DB** app with debounced search, category & alcoholic filters, IBA / Classic / Contemporary style tags, up to 15 measured ingredients with interactive checklists, and `localStorage`-persisted Favorites.
- **Built-In Sales & Showcase Hub** — A responsive welcome landing page (`/`), searchable 23-project curriculum ledger, live demo spotlight, licensing tiers, and validated access request form.
- **Zero Recurring Fees** — Own the source directories once with straightforward Solo, Studio, and Workshop licensing.

---

## Product Screenshots

Every image below is captured directly from the live running application (2× Retina).

### Welcome & Sales Landing Page

<table>
  <tr>
    <td width="50%">
      <img src="./screenshots/02-welcome-curriculum.png" alt="Searchable 23-project curriculum index" />
      <p align="center"><sub><strong>Interactive 23-Project Index</strong> — topic filters, live search, folder paths &amp; env flags</sub></p>
    </td>
    <td width="50%">
      <img src="./screenshots/03-welcome-pricing.png" alt="Licensing tiers and one-time pricing" />
      <p align="center"><sub><strong>Licensing &amp; Access Tiers</strong> — Solo, Studio &amp; Workshop options with inquiry flow</sub></p>
    </td>
  </tr>
</table>

### Upgraded Flagship Demo — Cocktails DB (Project 15)

<table>
  <tr>
    <td width="50%">
      <img src="./screenshots/04-cocktails-discover.png" alt="Cocktails DB editorial hero and search" />
      <p align="center"><sub><strong>Editorial Discover Page</strong> — debounced search, hero &amp; multi-filter toolbar</sub></p>
    </td>
    <td width="50%">
      <img src="./screenshots/05-cocktails-catalog.png" alt="Cocktails DB IBA selection filtered grid" />
      <p align="center"><sub><strong>Tag &amp; Category Filtering</strong> — live IBA selection (Americano, Angel Face, Aviation)</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./screenshots/06-cocktails-recipe.png" alt="Negroni recipe detail view with ingredients checklist" />
      <p align="center"><sub><strong>Recipe Detail View</strong> — clickable style tags, up to 15 measured ingredients &amp; checklist</sub></p>
    </td>
    <td width="50%">
      <img src="./screenshots/07-cocktails-about.png" alt="Cocktails DB editorial About page" />
      <p align="center"><sub><strong>Editorial About Page</strong> — custom photography &amp; structured index overview</sub></p>
    </td>
  </tr>
</table>

### Mobile Responsive Experience

<p align="center">
  <img src="./screenshots/08-mobile-welcome.png" alt="Mobile responsive view of React Projects welcome page" width="320" />
  <br />
  <sub><strong>390×844 Mobile Viewport</strong> — crisp single-column hierarchy and touch-friendly controls</sub>
</p>

---

## Repository Structure

```text
.
├── 1-birthday-reminder/       # setup/ + final/
├── 2-tours/                   # setup/ + final/
│   ...
├── 15-cocktails/              # Upgraded flagship showcase + Welcome landing page
│   ├── setup/
│   └── final/                 # Served by default via root npm workspace
│       ├── public/images/     # Editorial photography
│       ├── public/screenshots/# Browser captures displayed in the demo band
│       └── src/
│           ├── data/projectsCatalog.js
│           ├── pages/Welcome.js
│           ├── pages/Home.js
│           ├── pages/SingleCocktail.js
│           ├── pages/Favorites.js
│           ├── pages/About.js
│           └── utils/cocktailApi.js
│   ...
├── 23-quiz/                   # setup/ + final/
├── screenshots/               # High-res README screenshots (2× Retina)
├── .env.example               # Optional API key documentation
└── package.json               # Root workspace scripts pointing to 15-cocktails/final
```

---

## Full 23-Project Curriculum

Every directory listed below contains **both** a `setup/` starter folder and a completed `final/` folder.

### `useState`
| # | Project | Directory | Highlights |
| :-: | :--- | :--- | :--- |
| 01 | **Birthday Reminder** | [`./1-birthday-reminder`](./1-birthday-reminder) | List rendering, count tracking, one-click reset |

### `useEffect` & Conditional Rendering
| # | Project | Directory | Highlights |
| :-: | :--- | :--- | :--- |
| 02 | **Tours** | [`./2-tours`](./2-tours) | Remote itinerary fetch, expand/collapse copy, remove & refresh |
| 03 | **Reviews** | [`./3-reviews`](./3-reviews) | Circular card switcher with previous, next, and random navigation |
| 04 | **Questions** | [`./4-accordion`](./4-accordion) | Independent expandable FAQ accordion components |
| 05 | **Menu** | [`./5-menu`](./5-menu) | Dynamic category filters derived via `Set` + local imagery |
| 06 | **Tabs** | [`./6-tabs`](./6-tabs) | Async career timeline switcher with loading fallback |
| 07 | **Slider** | [`./7-slider`](./7-slider) | Auto-advancing carousel with wrap-around index & cleanup |

### Forms & `useRef`
| # | Project | Directory | Highlights |
| :-: | :--- | :--- | :--- |
| 08 | **Lorem Ipsum Generator** | [`./8-lorem-ipsum`](./8-lorem-ipsum) | Controlled numeric input with safe paragraph slicing |
| 09 | **Color Shades Generator** | [`./9-color-generator`](./9-color-generator) | Hex tint/shade generator (`values.js`) + clipboard copy |
| 10 | **Grocery Bud** | [`./10-grocery-bud`](./10-grocery-bud) | Full CRUD list manager persisted in `localStorage` |
| 11 | **Navbar** | [`./11-navbar`](./11-navbar) | Responsive nav measuring real height via `useRef` |

### `useContext` & `useReducer`
| # | Project | Directory | Highlights |
| :-: | :--- | :--- | :--- |
| 12 | **Modal & Sidebar** | [`./12-sidebar-modal`](./12-sidebar-modal) | Shared UI overlay state via React Context + custom hook |
| 13 | **Stripe Submenus** | [`./13-stripe-submenus`](./13-stripe-submenus) | Coordinate-driven floating submenus with adaptive columns |
| 14 | **Cart** | [`./14-cart`](./14-cart) | `useReducer` shopping bag with steppers, removal & live totals |

### React Router & `useCallback` (Live Flagship Demo)
| # | Project | Directory | Highlights |
| :-: | :--- | :--- | :--- |
| 15 | **Cocktails DB + Welcome Hub** | [`./15-cocktails`](./15-cocktails) | Editorial recipe browser, debounced search, `AbortController`, IBA/Classic tag filters, up to 15 measured ingredients, local Favorites, and this collection's landing page (`/`) |

### Advanced Projects (APIs, Pagination, Search & Theming)
| # | Project | Directory | API / Stack |
| :-: | :--- | :--- | :--- |
| 16 | **Markdown Preview** | [`./16-markdown-preview`](./16-markdown-preview) | Split-pane editor with `react-markdown` |
| 17 | **Random Person** | [`./17-random-person`](./17-random-person) | Random User API profile field inspector |
| 18 | **Pagination** | [`./18-pagination`](./18-pagination) | GitHub API with client-side chunking & custom `useFetch` |
| 19 | **Stock Photos** | [`./19-stock-photos`](./19-stock-photos) | Unsplash API infinite scroll (`REACT_APP_ACCESS_KEY`) |
| 20 | **Dark Mode** | [`./20-dark-mode`](./20-dark-mode) | CSS custom property theming (`moment`) + persistence |
| 21 | **Movie DB** | [`./21-movie-db`](./21-movie-db) | OMDb API multi-route search (`REACT_APP_MOVIE_API_KEY`) |
| 22 | **Hacker News** | [`./22-hacker-news`](./22-hacker-news) | HN Algolia API with `useReducer` pagination |
| 23 | **Quiz** | [`./23-quiz`](./23-quiz) | OpenTDB API configurable trivia (`axios`) + score modal |

---

## Quick Start

### 1. Run the Welcome Landing Page & Live Cocktails DB Demo

From the repository root:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`:
- `/` — **Welcome & Sales Landing Page** (full 23-project index, licensing & inquiry form)
- `/cocktails` — **Cocktails DB Discover** (live API search, category & tag filters)
- `/cocktail/11003` — **Sample Recipe Detail** (Negroni with measured checklist & tags)
- `/favorites` — **Local Favorites Shelf** (`localStorage`)
- `/about` — **Editorial About Page**

### 2. Run Any Individual Project (`1`–`23`)

Each folder is a standalone React project containing `setup/` and `final/`:

```bash
cd 10-grocery-bud/final
npm install
NODE_OPTIONS=--openssl-legacy-provider npm start
```

> **Note for Node 18+ / 22+:** `NODE_OPTIONS=--openssl-legacy-provider` prevents OpenSSL 3 webpack 4 hash errors in older `react-scripts` packages. The root workspace scripts for `15-cocktails/final` already configure this automatically.

---

## Environment Variables

Only two advanced projects require API keys (see [`.env.example`](./.env.example)):

| Variable | Project | Purpose |
| :--- | :--- | :--- |
| `REACT_APP_ACCESS_KEY` | `19-stock-photos` | Unsplash API client key |
| `REACT_APP_MOVIE_API_KEY` | `21-movie-db` | OMDb API key |

All other projects—including **Cocktails DB** (`15-cocktails`)—run with zero API key setup.

---

## Licensing & Pricing

| License | Price | Best For | Included |
| :--- | :---: | :--- | :--- |
| **Solo Edition** | **$29** (one-time) | Individual developers & freelancers | All 23 projects (`setup/` + `final/`), Cocktails DB flagship edition, personal client use |
| **Studio License** *(Most chosen)* | **$79** (one-time) | Small teams & agencies (up to 5 seats) | Everything in Solo + internal training decks, env setup guide, compatibility notes |
| **Workshop Pack** | **$149** (one-time) | Bootcamps, instructors & classrooms | Unlimited seats per cohort, structured 8-module progression, procurement documentation |

To reserve a license or request team/workshop invoicing, run the app and use the **Pricing** section on `/` or email **[tahmazov.ismayil@gmail.com](mailto:tahmazov.ismayil@gmail.com)** directly.

---

## Regenerating Screenshots

The README and landing page screenshots in `./screenshots/` are captured from the live running app at `http://127.0.0.1:3000` (2× Retina, `1440×900` desktop and `390×844` mobile).

---

<p align="center">
  <sub>Built cleanly with React · Source archive includes all 23 tutorial projects (<code>setup/</code> &amp; <code>final/</code>).</sub>
</p>
