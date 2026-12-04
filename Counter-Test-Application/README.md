# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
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

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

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

# Counter Application – Testing Assignment

## Project Overview
This project focuses on testing a simple Counter application built with React and TypeScript.
The purpose of this assignment is to practice exploratory testing, test case design, test execution, defect reporting, confirmation testing, and code coverage.

## Technologies Used
- React 19.2
- TypeScript
- Vite 8.3
- Jest
- React Testing Library

## Application Features
The Counter application includes three buttons:

- **Increment:** Increases the counter by one.
- **Decrement:** Decreases the counter by one.
- **Reset:** Returns the counter to zero.

## Installation and Setup

Navigate to the project folder:

```bash
npm install
```
Start the application:

```bash
npm run dev
```
Open the local address displayed in the terminal.

## Running Tests
Run the Jest tests:

```bash
npm test
```

Run tests with code coverage:
```bash
npm run test:coverage
```

## Test Cases
Four test cases were created:

| Test ID | Description |
|---|---|
| TC-001 | Increment counter |
| TC-002 | Decrement counter |
| TC-003 | Reset counter |
| TC-004 | Multiple actions in sequence |

## Defect Found
During testing, I discovered that the Decrement button was increasing the counter instead of decreasing it.

The problem was corrected, and confirmation testing was performed successfully.
See `report-testing.md` for the complete test plan, test execution results, and defect report.

## Code Coverage Results

| Coverage Type | Result |
|---|---:|
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

## Conclusion
All four test cases passed after the defect was corrected. The assignment helped me practice testing a React application, identifying defects, and reviewing code coverage using Jest.
