# Develop

Start the app, change it and run the checks CI will run.

## Start it

You need Node 24 and npm. Everything runs from the root of the repository.

```sh
make dev
```

The first run installs the dependencies. Open <http://localhost:4320>: your changes
appear as you save.

## Find the file to change

| You want to change    | Look in `apps/web/`   |
| --------------------- | --------------------- |
| A color, a size       | `src/app/globals.css` |
| What a page shows     | `src/presentation/`   |
| What an action does   | `src/domain/`         |
| Which addresses exist | `src/app/routes/`     |

Keep a route module thin: it picks a view and nothing more. Never commit a credential,
the app needs none.

To add a dependency, name the app. There is one lockfile, at the root:

```sh
npm install <package> --workspace @cap01/web
```

## Check it before you propose it

| Command      | What it does                                                         |
| ------------ | -------------------------------------------------------------------- |
| `make fix`   | Repairs what can be repaired alone, and rewrites the derived files   |
| `make lint`  | Generates the route types, then runs `typescript check` everywhere   |
| `make test`  | Builds, then runs the tests. It skips a tree it already proved green |
| `make build` | Builds the production bundle                                         |
| `make check` | `lint`, `test`, then [mutation](test.md#mutation), the way CI does   |

The website tests open a real Chromium. If Playwright cannot find one, run
`npx playwright install chromium`.

## Try the production build

```sh
npm run build
PORT=4342 npm run start
```

Open <http://localhost:4342>. React Router's own server serves
`apps/web/.artifacts/react-router/`. This is what the website tests visit, so look
here when a test disagrees with the development server.

## Why no script names the app

Look at the root `package.json`: `npm run build` runs `turbo run build`. Turborepo looks
for a `build` script in every folder of `apps/`. A second app will join by having one,
and the root will not change.

`turbo.json` holds the order. `test` waits for `build`, because the website tests visit
the built app. `typegen` writes the route types the type check reads, into
`.react-router/types`.

Two things surprise people:

- **A variable does not arrive.** Turborepo passes a script only the variables
  `turbo.json` names. `PORT` reaches `start` because it is listed there.
- **A result comes from the cache.** It lives in `.artifacts/turbo/`. Add `--force` to
  run again for real: `npx turbo run build --force`.

To run a task for this app alone, add `--filter=@cap01/web`.

## Some files are written for you

`apps/web/studio.config.ts` says what the app is, a `website` on `react`, and gives a
reason for each exception. `make fix` derives four files from it. Do not edit them by
hand, the check refuses it:

- `oxlint.config.ts` and `oxfmt.config.ts`, at the root, for the whole repository;
- `tsconfig.json` and `vitest.config.ts`, in `apps/web`.

The root has no `studio.config.ts`, because it is no app: it only lists its members in
`package.json`.

## Next

- [Test](test.md) helps you pick the test your change needs.
- [Architecture](../concepts/architecture.md) follows one habit through these folders.
