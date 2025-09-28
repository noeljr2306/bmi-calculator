# BMI Calculator (React + Vite)

This repository is a small BMI (Body Mass Index) calculator built with React and Vite. It includes a responsive UI, unit-system support (metric & imperial), validation and helpful result feedback.

Key features

- Calculate BMI using metric (kg, cm) or imperial (lbs, inches).
- Input validation with helpful error messages and sensible ranges.
- Clear result card showing BMI value, category, and short guidance.
- Simple, component-based React structure for easy reuse and testing.

Tech stack

- Vite (development server + build)
- React 19
- Tailwind CSS for styling
- lucide-react for lightweight icons

Getting started

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

Open http://localhost:5173 (or the URL printed by Vite) to view the app.

Available scripts (from `package.json`)

- `dev` - start Vite dev server
- `build` - build production assets
- `preview` - locally preview the production build
- `lint` - run ESLint across the project

Project structure (important files)

- `index.html` - app entry HTML
- `src/main.jsx` - React entry: mounts `<App />`
- `src/App.jsx` - top-level app wrapper
- `src/index.css` - global styles (Tailwind entry)
- `src/components/BMICalculator.jsx` - main container and state
- `src/components/BMIForm.jsx` - inputs and controls
- `src/components/BMIResult.jsx` - result display card
- `src/components/AboutBMI.jsx` - short info about BMI

How it works (contract)

- Inputs: weight (number), height (number), unitSystem (`metric` | `imperial`).
- Output: a result object with { value: number, category: string, description: string, color: string } when calculation succeeds.
- Error modes: form validation prevents calculation and shows field errors when inputs are missing, non-numeric, or outside expected ranges.

Notes and assumptions

- Tailwind CSS is included in `package.json`. Ensure `index.css` imports Tailwind directives (`@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`).
- The app expects an element with id `root` in `index.html` (Vite template provides this by default).

Customization ideas / next steps

- Add unit conversion helpers so users can enter mixed units.
- Persist last-entered values to localStorage.
- Add tests (Jest + React Testing Library) for component behavior and validation logic.

License

- This project does not include a license file. Add one if you plan to publish it.

Enjoy—open an issue or PR if you want to improve the calculator!
