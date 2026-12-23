# cap01

A quiet place to keep a few habits, write down a thought and hold on to one
intention, without opening an account.

## Why it exists

You decide to walk every day. A week later the walk is in one app, the note about
how it felt is in another, and the reason you started is nowhere. Each app wants an
account, a streak and your attention.

cap01 keeps the three together: the habit you tick today, the sentence you write
about it, and the direction it serves. It asks for little, and never scolds.

## How it works

Everything you write stays in your browser. No account, no server holding a copy.

```text
a habit, a thought, an intention
              │
              ▼
      the app in your browser
              │
              ▼
   one document, saved on this
   device and read again next time
```

This is an early preview, and it says so on screen. Habits, journal, goals and
search work. The coach, the insights and the phone app have a page that tells you
they are not connected yet.

## Try it

You need Node 24.

```sh
npm ci
npm run dev
```

Open <http://localhost:4320/today>, add "Walk" and tick it. The page counts it:

```text
1 of 1 completed today
```

Reload the page: the habit is still there, still ticked.

## Find your way

| You want to                      | Read                                            |
| -------------------------------- | ----------------------------------------------- |
| Follow a habit through the code  | [Architecture](docs/concepts/architecture.md)   |
| Keep the look when you change it | [Visual system](docs/concepts/visual-system.md) |
| Change the app                   | [Develop](docs/guides/develop.md)               |
| Prove your change                | [Test](docs/guides/test.md)                     |
| See every page                   | [The map](docs/README.md)                       |

The public website is another repository,
[cap01-website](https://github.com/jterrazz/cap01-website).
