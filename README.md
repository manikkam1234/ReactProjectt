# WalletView

A production-ready React.js application based on a Figma prototype.  
Includes routing, responsive layout, transaction history API integration, and reusable components.  

---

## 🚀 Features

- **Pages & Routing**
  - Home (Landing page)
  - QR Page
  - History (with API data fetching and pagination)
  - Profile
  - NotFound (fallback 404 page)  

- **Layout**
  - Navbar and Sidebar (common across pages)
  - Responsive design for desktop and mobile
  - Hover, focus, and transition effects

- **State Management**
  - React Hooks (`useState`, `useEffect`)
  - Context API (`AppProvider` + `useApp` hook)

- **API Integration**
  - Axios instance (`client.js`) with optional Bearer token
  - Transaction history fetch via `useTransactions` hook
  - Loading and error states handled

- **Styling**
  - TailwindCSS (utility-first, responsive design)
  - Modular components

- **Other**
  - Clean, modular folder structure
  - Error handling for API & routing
  - Minimal dependencies for lightweight build

---

## 📁 Project Structure

reactprojectaug/
├── public/
│ └── favicon.ico
├── src/
│ ├── api/
│ │ └── transactions.js
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── Sidebar.jsx
│ │ └── Pagination.jsx
│ ├── context/
│ │ ├── AppProvider.jsx
│ │ └── useApp.js
│ ├── hooks/
│ │ └── useTransactions.js
│ ├── layouts/
│ │ └── AppLayout.jsx
│ ├── pages/
│ │ ├── Home.jsx
│ │ ├── QR.jsx
│ │ ├── History.jsx
│ │ ├── Profile.jsx
│ │ └── NotFound.jsx
│ ├── utils/
│ │ └── client.js
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── .env
├── package.json
└── vite.config.js


---

## ⚡ Setup & Installation

```bash
npm install
# or
yarn

npm run dev
# or
yarn dev

```


