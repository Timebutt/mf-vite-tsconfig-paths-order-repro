# @module-federation/vite: a share resolved through tsconfig `paths` is put in the first host init batch

`@acme/logger` is a workspace library shared under its tsconfig path alias (`libs/logger/src/index.js`, no `package.json`). It imports the shared package `pkg-core` and uses it at module evaluation.

```sh
npm install
npm run check
```

Output on `@module-federation/vite` 1.25.4 / vite 8.4.0:

```
tsconfig path  : [["@acme/logger", "pkg-core"]]
absolute import: [["pkg-core"], ["@acme/logger"]]
```

With the alias only, `hostInit` puts `@acme/logger` in the same batch as `pkg-core`. With `import` set to the absolute entry file (`ABSOLUTE_IMPORT=1` in `vite.config.js`), it comes in a later batch. `remoteEntry.js` orders both builds correctly (`[["pkg-core"], ["@acme/logger"]]`).
