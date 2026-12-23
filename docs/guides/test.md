# Test

Prove your change the way a visitor would see it, and know which test to write.

## Run the tests

```sh
make test
```

It builds the app, then runs two suites:

| Suite     | Finds its tests in                    | Runs them in                          |
| --------- | ------------------------------------- | ------------------------------------- |
| `unit`    | `apps/web/src/**/__tests__/*.test.ts` | Node                                  |
| `website` | `apps/web/specs/website/**/*.spec.ts` | A headless Chromium, on the built app |

## One example

The test in `apps/web/specs/website/today/habits.spec.ts` opens `/today` in a fresh browser. It
adds a habit, ticks it and reloads. The habit must still be there, still ticked.

It passes only if the page, the storage and the day all work together. That is why a
website test is your first choice: it breaks when a visitor would notice.

## Pick your test

- **You changed something a visitor can reach.** Write a website test. It visits one
  page by its address, on the production build. Each visit starts with empty storage.
- **You changed a rule with many odd cases.** Write a unit test, in the `__tests__/`
  folder beside the code. There is one today, `apps/web/src/domain/__tests__/workspace.test.ts`.
  It tries every damaged document the parser must refuse, which would take dozens of
  page visits.

## Write a website test

1. **Put it in its page's folder**, such as `apps/web/specs/website/journal/`. Import `website`
   from `website.specification.ts`.
2. **Compare the whole page.** Each test writes the page's outline in full, as a screen
   reader meets it, and says what the console holds: nothing, except on the 404 page.
   Something you did not mean to change shows up too.
3. **Fix the date** with `.clock(...)` when the page shows one or counts a day.
   Otherwise the test passes today and fails tomorrow.
4. **Write `{{uuid}}`** where an entry's generated id appears.

The [`@jterrazz/test` manual](https://github.com/jterrazz/package-test/blob/main/docs/guides/website-specs.md)
explains every step you can use.

## What you check by eye

No test measures a size or a position. Look at the layout, the focus order and the
sidebar yourself, on a wide window and a narrow one. No test may claim that pairing or
coaching works either, because neither exists yet.

## Mutation

A green test can prove nothing. So `make check` ends with `typescript mutation`: it
breaks your changed lines one by one, and a test must fail each time. A break nobody
notices fails the check.

The unit tests judge the domain, and the website tests judge the pages. For a page, the
breaks happen on the server only, and the browser runs the normal code. So a view is judged
by the text and structure the server sends. Some lines cannot be judged that way:

| What is broken                                             | Why no test sees it                                       |
| ---------------------------------------------------------- | --------------------------------------------------------- |
| An attribute such as `aria-current`, a class or `disabled` | The browser keeps the server's value without comparing it |
| The value of a form field                                  | The browser sets it again when it takes over the page     |
| A choice that depends on saved data or a search            | Both are always empty on the server                       |
| The dependencies of a callback                             | Only an effect reads them, and the server runs none       |

Mark such a line with `// Stryker disable next-line` and your reason, so the next reader
knows it was a choice. What a click does runs in the browser, so it is counted and not
judged.

Two files hold nothing else: `use-escape.ts` and `workspace-dialog.tsx`.
`apps/web/studio.config.ts` leaves them out, with the reason.

## Next

- [Develop](develop.md) has the other commands, and the production build to look at.
- [Architecture](../concepts/architecture.md) explains why the server's page is always empty.
