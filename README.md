# 🎓 Top Courses

A sleek, responsive course browser built with **React 19** and **Tailwind CSS v4**. Fetches live course data from a public API, lets users filter by category, and like/unlike courses — complete with toast notifications and a custom loading spinner.

## ✨ Features

- 📡 Fetches course data live from a REST API
- 🗂️ Filter courses by category (All, Development, Business, Design, Lifestyle)
- ❤️ Like / unlike courses with instant toast feedback
- ⏳ Custom animated loading spinner while data is fetched
- 🎨 Dark, card-based UI styled entirely with Tailwind CSS v4
- ⚡ Built with Vite for a fast dev experience and optimized production build

## 🎥 Demo

![App Demo](./src/assets/Recording2026-06-19104033-ezgif.com-speed.gif)

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI Library | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Notifications | react-toastify |
| Icons | react-icons |
| Linting | ESLint 10 (flat config) + eslint-plugin-react-hooks |

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Top header bar
│   ├── Filter.jsx       # Category filter buttons
│   ├── Cards.jsx        # Maps & filters courses into Card components
│   ├── Card.jsx         # Individual course card with like/unlike logic
│   ├── Loading.jsx       # Loading spinner shown during fetch
│   ├── Loading.css
│   └── data.jsx         # Filter categories + API endpoint
├── App.jsx              # Root component — fetch logic & layout
├── main.jsx             # App entry point
├── index.css            # Tailwind import
└── App.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/top-courses.git
cd top-courses

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173`.

## 📌 Notes

- This project consumes a public third-party API for course data; if the API is unavailable, an error toast will be shown.
- Liked courses are currently stored in component state only (not persisted) — refreshing the page will reset likes.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).