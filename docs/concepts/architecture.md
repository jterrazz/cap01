# One app, and a document in your browser

cap01 has no backend: what you write is one document your browser keeps. Follow a
habit through the code, and you know where everything lives.

## Follow one habit

You open `/today`, type "Walk" and tick it.

```text
/today
   │  the server renders the page,
   │  with an empty workspace
   ▼
your browser
   │  reads the saved document,
   │  then enables the form
   ▼
you tick "Walk"
   │  today's date joins the habit
   ▼
the document is saved again
```

1. **The route finds the view.** `src/app/routes/view.tsx` knows ten names, `today`
   among them. Any other address gets a 404 and a page with a link home.
2. **The browser reads the document.** It sits in `localStorage`, under
   `cap01-workspace-v1`. The server cannot see it, so the page it sends is always
   empty and its form waits until the document is read.
3. **The domain changes it.** `toggleHabit` adds the day to the habit, or removes it if
   it was there. The day is the one on your own calendar. In UTC, a walk ticked late
   in the evening could count for the next day.
4. **The browser saves the whole document.** It holds the habits with their dates, the
   journal entries and one intention.

## Three folders, from the page to the rule

The app is in `apps/web`, built with React Router and Vite.

| Folder              | Holds                                                               |
| ------------------- | ------------------------------------------------------------------- |
| `src/app/`          | The document, the route table and two thin route modules            |
| `src/presentation/` | The top bar, sidebar, dialog and views, with the hooks they use     |
| `src/domain/`       | Habits, journal entries and the intention: no React, and no storage |

The rules sit apart from React so a test can try them without a page.

## A damaged document is refused whole

Suppose one saved habit lost its title. `parseWorkspace` rejects the entire document
instead of showing the part it understands. The app then says:

```text
Your saved workspace could not be loaded.
Changes will stay in this session.
```

From there it stops saving. Your damaged document stays as it was, where it can still
be repaired, instead of being replaced by an almost empty one. When the browser refuses
to save, the app says that too.

In both cases your new changes last only while you stay on that page. Opening another one
reads the saved document again.

## Which pages hold something

| Address                            | What you find                                                 |
| ---------------------------------- | ------------------------------------------------------------- |
| `/` and `/mobile`                  | The phone app to come. Its button says pairing is not ready   |
| `/today`                           | Your habits. The sidebar calls it Habits                      |
| `/journal`                         | Your entries, newest first                                    |
| `/goals`                           | One intention                                                 |
| `/overview`, `/coach`, `/insights` | The same counts and links, each under its own title           |
| `/mind`, `/health`, `/work`        | Three areas that lead to the shared habits, journal and goals |

An area does not filter anything yet: all three open the same workspace.

## Where it stops

There is no sign-in, sync, analytics or AI service, and this repository deploys
nothing. Clear your browser's storage and your entries are gone.

An API and a native phone app are planned. Neither has an empty folder waiting for it,
because an empty member would have to be built and checked while proving nothing. A new
app joins `apps/` when it has real code.

## Next

- [Develop](../guides/develop.md) runs the app on your machine.
- [Visual system](visual-system.md) explains how these pages should look.
