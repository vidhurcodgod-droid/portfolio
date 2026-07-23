# Vidhur Miryala Portfolio

A responsive personal portfolio built with React and Vite. It presents Vidhur's projects, technical focus, profile, and contact information with animated sections, interactive project cards, and a red-orange visual system.

## Live website

https://vidhurcodgod-droid.github.io/portfolio/

## Technology

- React 19
- Vite 8
- CSS
- GitHub Pages
- `gh-pages` for deployment

## Requirements

- Node.js 22 or newer is recommended
- npm
- Git and a GitHub account for deployment

Check the installed versions:

```bash
node --version
npm --version
git --version
```

## Getting started

```bash
git clone https://github.com/vidhurcodgod-droid/portfolio.git
cd portfolio
npm ci
npm run dev
```

Vite prints the local address in the terminal. Keep the terminal running while working on the site.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with automatic refresh |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

## Project structure

```text
portfolio/
├── src/
│   ├── App.jsx          # Portfolio content and React components
│   └── main.jsx         # React application entry point
├── hero-font.css        # Hero-name typography overrides
├── styles.css           # Layout, colors, responsive rules, and animations
├── index.html           # Vite HTML entry point and font loading
├── vite.config.js       # React plugin and GitHub Pages base path
├── package.json         # Dependencies and npm commands
└── package-lock.json    # Reproducible dependency versions
```

`Home.js` and `Projects.js` are legacy reference files from the earlier version. They are not imported by the current Vite application.

## Updating content

Most portfolio content lives in `src/App.jsx`.

- Update the `projects` array to add, remove, or edit projects.
- Edit the home section to change the introduction and availability tags.
- Edit the about section to update education, skills, and profile details.
- Update contact and social links before publishing.

Each project follows this structure:

```js
{
  number: "01",
  label: "IN PROGRESS",
  title: "Project title",
  description: "Short project description.",
  image: "https://example.com/image.jpg",
  alt: "Accessible image description",
}
```

## Updating the design

- Global colors, layout, responsive breakpoints, hover effects, and animations are in `styles.css`.
- The large `Vidhur Miryala` display font is configured in `hero-font.css`.
- Google Fonts are loaded from `index.html`.

When changing colors, update the custom properties at the beginning of `styles.css` so the visual system remains consistent.

## Production verification

Before committing changes, run:

```bash
npm run build
npm run preview
```

Check that navigation works, project images load, desktop and mobile layouts are readable, contact links are correct, and the browser console has no errors.

## Deploying to GitHub Pages

The project is configured for the repository path `/portfolio/` in `vite.config.js`. If the repository name changes, update the `base` value before deploying.

Commit and push the source:

```bash
git add -A
git commit -m "Describe the portfolio update"
git push origin main
```

Publish the production build:

```bash
npm run deploy
```

GitHub Pages may take a few minutes to update.

## Troubleshooting

### `npm` or `vite` is not found

Install a current Node.js release, restart the terminal, and run `npm ci` again.

### The deployed site has no styles or scripts

Confirm that `vite.config.js` contains:

```js
base: "/portfolio/"
```

Then run `npm run deploy` again.

### Port already in use

```bash
npm run dev -- --port 4174
```

### Deployment uses the wrong GitHub account

```bash
gh auth status
gh auth switch -u vidhurcodgod-droid
```

## Contribution workflow

For larger changes, create a branch instead of working directly on `main`:

```bash
git switch -c feature/short-description
```

Run the production build, commit the change, push the branch, and open a pull request for review.
