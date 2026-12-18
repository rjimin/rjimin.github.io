# Jimin Ryu

Personal portfolio for software engineering and research in path planning and virtual reality.
[Live site](https://rjimin.github.io/) · [GitHub profile](https://github.com/rjimin)

## Local development

Use Node.js 22 or 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm start
```

Run the checks before publishing.

```sh
npm test -- --watchAll=false --runInBand
npm run build
```

## Editing the site

- The React entry point is `src/index.js`. Section order lives in `src/App.js`.
- Edit the profile, roles, project links and skills in `src/data.js`.
- Research details and the 39-task comparison live in `src/pages/research/Research.js`.
- The interactive example runs A* on a small illustrative grid in `src/pages/introduction/planner.js`. The example is independent of the dissertation data.
- Theme colours and shared typography live in `src/styles/globals.scss`.
- The public CV, project reports and video are served from `public/`. Keep personal drafts and internal company information out of these files.

## GitHub Pages

The working source branch is `update`. Review feature branches against it. Pushing a source branch does not run the deployment script.

To publish an approved revision, run `npm run deploy` from that revision. The predeploy script builds the site and `gh-pages` publishes the build output to the `gh-pages` branch.
