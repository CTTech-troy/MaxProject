# Frontend Application

React + TypeScript + Vite frontend for the Symptom Screening System.

**See the main README for full project documentation**: [../README.md](../README.md)

## Quick Start

```bash
npm install
npm run dev
```

App runs on `http://localhost:5173`

## Development

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type check (TypeScript)
npm run type-check

# Lint code
npm run lint
```

## Environment Variables (Optional)

Create `.env.local` for custom backend URL:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Default: Uses environment variables or deployed backend

## Project Structure

```
src/
├── pages/
│   ├── ScreeningPage.tsx    # Main chat interface
│   ├── ResultsPage.tsx      # Results display
│   ├── LandingPage.tsx      # Home page
│   └── AboutPage.tsx        # Project info
├── components/
│   ├── Navbar.tsx           # Navigation header
│   ├── Layout.tsx           # Page wrapper
│   ├── DiseaseCard.tsx      # Result cards
│   └── LanguageModal.tsx    # Language selector
├── context/
│   └── LanguageContext.tsx  # Multi-language state
├── App.tsx                  # Main app
└── main.tsx                 # Entry point
```

## Key Pages

- **LandingPage**: Introduction and How It Works
- **ScreeningPage**: Main doctor-style chat interface
- **ResultsPage**: Urgency score and recommendations
- **AboutPage**: Project information and disclaimer

## Technologies

- React 18
- TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)
- Framer Motion (animations)

## Building for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder ready for deployment.

### Deploy to Netlify

1. Connect GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist/`
4. Netlify auto-deploys on push

## Related Files

- Backend API: [../backend](../backend)
- Main Documentation: [../README.md](../README.md)
- System Architecture: [../backend/ARCHITECTURE.md](../backend/ARCHITECTURE.md)
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
