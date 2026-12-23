# Documentation map

Every page about the cap01 app, by what you came to do. New here? The
[README](../README.md) says what the app is and starts it in two commands.

## Do something

- [Develop](guides/develop.md): start the app, find the file to change, run the checks.
- [Test](guides/test.md): what each suite proves, and which test your change needs.

## Understand

- [Architecture](concepts/architecture.md): follow one habit from the click to the disk.
- [Visual system](concepts/visual-system.md): the type, colors and sizes that keep it quiet.

## Decisions

- [Turborepo runs the workspace tasks](decisions/001-turborepo-runs-the-workspace-tasks.md):
  why no root script names an app.
- [The toolchain judges the workspace from its root](decisions/002-the-toolchain-judges-the-workspace-from-its-root.md):
  why one check covers every app.
- [The template](decisions/_template.md) is where a new record starts.
