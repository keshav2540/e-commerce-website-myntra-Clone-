# 🛍️ Myntra Clone — E-Commerce Website

A full-stack e-commerce web app inspired by Myntra, built with **React + Redux Toolkit** on the frontend and a **Node.js/Express** REST API on the backend.

## 📋 Table of Contents

- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Installation & Setup](#-installation--setup)
- [Available Scripts](#-available-scripts)
- [API Reference](#-api-reference)
- [Redux Store Structure](#-redux-store-structure)
- [Component Overview](#-component-overview)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

## 📸 Screenshots

| Homepage (Product Listing) | Bag Page |
|---|---|
| ![Homepage](https://github.com/user-attachments/assets/cb9b0f21-5e95-44d7-92a5-788fffa0722e) | ![Bag Page](https://github.com/user-attachments/assets/10e790dc-fea5-492a-bea2-b2e8d921df98) |

<details>
<summary>Loading Screen</summary>

![Loading Screen](https://github.com/user-attachments/assets/715c1765-415e-4056-97d9-844c9a91735f)

</details>
## 💻 Code Preview

A glimpse of the `Bagsummary.jsx` component — calculates cart totals (MRP, discount, convenience fee) from Redux state.

![Code Preview](https://github.com/user-attachments/assets/4e5d925b-67a3-4f25-84dd-55bc3cd2ba9d)

## ✨ Features

- Browse product items fetched dynamically from a backend API
- Loading spinner while items are being fetched
- Add items to shopping bag
- Remove items from shopping bag
- Bag summary view showing selected items
- Responsive UI built with Bootstrap
- Client-side routing with React Router

## 🛠️ Tech Stack

**Frontend**
- React 19
- Vite
- Redux Toolkit + React Redux
- React Router DOM
- Bootstrap 5
- React Icons

**Backend**
- Node.js
- Express
- Body-Parser
- File-based JSON storage (`items.json`)

## 📁 Folder Structure

```
e-commerce-website-myntra-Clone/
├── myntra-backend/
│   ├── data/                  # Item storage helpers
│   ├── index.js                # Express server & API routes
│   ├── items.json              # Product data store
│   └── package.json
│
└── mytra-frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── HomeItem.jsx
    │   │   ├── Bag.jsx
    │   │   ├── BagItem.jsx
    │   │   ├── Bagsummary.jsx
    │   │   ├── fetchItems.jsx
    │   │   └── loadingSpinner.jsx
    │   ├── routes/
    │   │   ├── App.jsx
    │   │   └── home.jsx
    │   ├── store/
    │   │   ├── index.js
    │   │   ├── itemsSlice.js
    │   │   ├── bagSlice.js
    │   │   └── fetchStatusSlice.js
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+)
- npm

### 1. Clone the repository
```bash
git clone https://github.com/keshav2540/e-commerce-website-myntra-Clone-.git
cd e-commerce-website-myntra-Clone-
```

### 2. Setup Backend
```bash
cd myntra-backend
npm install
node index.js
```
Backend runs on `http://localhost:8080`

### 3. Setup Frontend
```bash
cd mytra-frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` (default Vite port)

## 📜 Available Scripts

**Frontend (`mytra-frontend/`)**
| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |

**Backend (`myntra-backend/`)**
| Command | Description |
|---|---|
| `node index.js` | Start Express server on port 8080 |

## 🔌 API Reference

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/items` | Fetch all product items |
| `GET` | `/items/:id` | Fetch a single item by ID |
| `POST` | `/items` | Add a new item |

**Sample response — `GET /items`**
```json
{
  "items": [
    {
      "id": "0.234567",
      "title": "Sample Product",
      "price": 999,
      "image": "..."
    }
  ]
}
```

> Note: CORS is enabled for all origins on the backend.

## 🗃️ Redux Store Structure

The store (`src/store/index.js`) combines three slices:

| Slice | State Shape | Purpose |
|---|---|---|
| `items` | `Array` | Stores fetched product items |
| `bag` | `Array` | Stores items added to the shopping bag |
| `fetchStatus` | `{ fetchDone, currentlyFeching }` | Tracks API fetch/loading state |

**Key actions**
- `itemsActions.addInitialItems(items)` — populates items after fetch
- `bagActions.addToBag(item)` — adds item to bag
- `bagActions.removeFromBag(item)` — removes item from bag
- `fetchStatusAction.markFetchingStarted / markFetchingEnd / marktFetchDone` — controls loading state

## 🧩 Component Overview

| Component | Responsibility |
|---|---|
| `Header.jsx` | Top navigation bar |
| `Footer.jsx` | Page footer |
| `fetchItems.jsx` | Fetches items from backend & dispatches to store |
| `loadingSpinner.jsx` | Shown while items are loading |
| `HomeItem.jsx` | Displays individual product card |
| `Bag.jsx` | Displays bag page |
| `BagItem.jsx` | Displays individual bag item |
| `Bagsummary.jsx` | Shows bag total/summary |

## 🔮 Future Improvements

- User authentication (login/signup)
- Product filtering & search
- Persist bag data (localStorage/DB)
- Checkout & payment integration
- Product categories & detail pages
- Wishlist feature
- Backend migration to a real database (MongoDB)

## 👤 Author

**Keshav**
- GitHub: [@keshav2540](https://github.com/keshav2540)
- Email: kn254085@gmail.com
