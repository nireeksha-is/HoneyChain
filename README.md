# SIH Project Documentation

## Overview
This repository contains the **Smart Innovation Hub (SIH)** web application built with modern web technologies. It provides a responsive, premium UI with dynamic interactions, adhering to best practices for performance, accessibility, and maintainability.

---

## Tech Stack
- **HTML5** – Semantic markup for structure and accessibility.
- **CSS3 (Vanilla)** – Custom design system with glassmorphism, gradients, and micro‑animations. No Tailwind or other utility frameworks are used.
- **JavaScript (ES2024)** – Core application logic, module bundling via Vite.
- **Vite** – Fast development server and build tool.
- **React + TypeScript** – Component‑based UI with type safety.
- **Oxlint** – Linting for code quality and consistency.

---

## Folder Structure
```
SIH/
├─ public/                # Static assets (favicon, images)
├─ src/                   # Application source code
│  ├─ assets/            # Images, icons, and fonts
│  ├─ components/        # Reusable React components
│  ├─ pages/             # Page‑level components (routing)
│  ├─ styles/            # Global CSS and design tokens
│  ├─ App.tsx            # Root component
│  └─ main.tsx           # Application entry point
├─ .oxlintrc.json        # Oxlint configuration
├─ index.html             # HTML entry point
├─ package.json           # NPM scripts and dependencies
├─ tsconfig.json          # TypeScript configuration
├─ vite.config.ts         # Vite configuration
└─ README.md              # Project documentation (this file)
```

---

## Setup & Installation
1. **Prerequisites**
   - Node.js (≥ 18.x) and npm (≥ 9.x) installed.
2. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/sih.git
   cd sih
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Optional lint rules** – To enable type‑aware linting, install the extra plugin:
   ```bash
   npm i -D oxlint-tsgolint
   ```
   Then edit `.oxlintrc.json` to set `"typeAware": true`.

---

## Running the Project (Development)
Start the Vite dev server with hot‑module replacement:
```bash
npm run dev
```
Open **http://localhost:5173** in your browser. The server watches for file changes and updates the UI instantly.

---

## Building for Production
Create an optimized static bundle:
```bash
npm run build
```
The output appears in the `dist/` directory, ready to be deployed to any static‑file host (Netlify, Vercel, GitHub Pages, etc.).

---

## Development Workflow
1. **Create a feature branch** from `main`.
2. **Add components** in `src/components/` following the existing design system.
3. **Write CSS** in `src/styles/` – use CSS variables for colors, spacing, and typography to maintain consistency.
4. **Run lint** before committing:
   ```bash
   npx oxlint .
   ```
5. **Push and open a Pull Request** – CI will run lint, type‑checking, and build verification.

---

## Example Usage
The app demonstrates a sleek dashboard with animated cards and a dark‑mode toggle. Open `src/pages/Dashboard.tsx` to see how components are composed and styled with CSS custom properties.

---

## Contributing
Feel free to submit issues or pull requests. Follow these guidelines:
- Keep the design system consistent.
- Write clear commit messages.
- Ensure all linting and build steps pass.

---

## License
This project is licensed under the MIT License – see the `LICENSE` file for details.


This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
