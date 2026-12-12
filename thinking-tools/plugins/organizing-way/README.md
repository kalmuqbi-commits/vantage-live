# The Organizing Way

With AI
We can imagine better, further, clearer

A plugin for Claude that keeps many projects in order. It was derived from a
body of twenty real projects (apps, thinking tools, a deck, a public site) that
were built in parallel and had to stay readable on one phone screen.

## What it does

| Skill | Ask for it like this | What you get |
| --- | --- | --- |
| `organize-projects` | "List all my projects, number them, completion %" | One numbered register: what each project is, its family, keep / merge / remove, nine yes-or-no checks, a completion figure worked out from the checks, one next step each, one project to focus on now, and whether you are on track |
| `finish-standard` | "Is this page done?" | A pass over one tool or page against a fixed standard, ending in three lists: done, checked how, not checked |
| `derive-lenses` | "Derive from this idea" | The same idea seen through shuffled lenses (science, engineering, architecture, film, photography, business and more), each as a ready prompt, alone or mixed |

## The way, in seven lines

1. Everything gets a number, and the number never changes.
2. One plain line says what each thing is for.
3. Completion is counted from checks someone else could repeat, never estimated.
4. "Not known yet" is its own answer, shown differently from "no".
5. Many projects fold into three to five products; each row is kept, merged or removed.
6. Every tool is finished to the same standard before it is called done.
7. Any idea can be derived into new work through lenses, shuffled, alone or mixed.

## See it working first

The same method as a page you can fill in, with examples and a three-tap guide:
https://kalmuqbi-commits.github.io/vantage-live/thinking-tools/organizing-way/

## What it does not do

- It makes no connection to outside services and stores nothing.
- It does not invent numbers. Where a figure is needed and missing, it says so.
- Medical, legal, financial and engineering content is marked for review by
  someone who works in that subject.

## Install

In Claude Code:

```
/plugin marketplace add kalmuqbi-commits/vantage-live
/plugin install organizing-way@logos-thinking-tools
```

## License

MIT. See `LICENSE`.
