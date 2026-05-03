# React Project 01

A modern React application built with Vite, Tailwind CSS, and PNPM.

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   cd \"asssigment/React Project-01\"
   pnpm install
   ```

2. **Start development server**
   ```bash
   pnpm dev
   ```
   Opens http://localhost:5173

3. **Build for production**
   ```bash
   pnpm build
   ```

4. **Preview production build**
   ```bash
   pnpm preview
   ```

## 🛠 Project Structure

```
asssigment/React Project-01/
├── public/           # Static assets (favicon, icons)
├── src/
│   ├── assets/       # Images and static files
│   ├── App.jsx       # Root component
│   ├── main.jsx      # App entry point
│   ├── index.css     # Global styles with Tailwind
│   └── App.css       # App-specific styles
├── index.html        # App entry point
├── package.json      # Dependencies & scripts
├── pnpm-lock.yaml    # PNPM lockfile
├── tailwind.config.js # Tailwind config
├── vite.config.js    # Vite config
├── postcss.config.js # PostCSS config
└── eslint.config.js  # ESLint config
```

## 🌈 Styling with Tailwind CSS

- Tailwind directives in `src/index.css`
- Configured in `tailwind.config.js`
- PostCSS setup for Tailwind

## 🔧 Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS
- **PNPM** - Package manager
- **ESLint** - Code linting

## License

MIT
