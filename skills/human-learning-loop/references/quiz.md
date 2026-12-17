# If they want to be tested

A quiz is an extra, for someone who asks for it. Calling an answer before seeing it makes it stick better than reading it, and meeting it again after a gap makes it last.

**One question.** Take the idea from a note that they will have to judge again: a way it can go wrong, a choice with a price, a number that misleads. Put it as a real situation from their project with three choices. The wrong ones are what a sensible person might think. No hints, choices of about the same length, no term they haven't met.

**One click.** Use the app's question dialog if it has one (`AskUserQuestion` in Claude Code), else A, B, C. Nothing else in that message. Then show what really happened, in plain words, exactly, and how to see it themselves next time.

**Keep it.**

```
node "<this skill's folder>/scripts/loop.mjs" add card.json          a new card; the script refuses one that gives its answer away
node "<this skill's folder>/scripts/loop.mjs" due                    what has come back today
node "<this skill's folder>/scripts/loop.mjs" ask <id> ask.json      a new situation for an idea that comes back
node "<this skill's folder>/scripts/loop.mjs" pick <id> <0, 1 or 2>  their call, by its place in the kept card
```

```json
{
  "lang": "en", "id": "stock-expires", "in": "Project", "idea": "Which answers go stale",
  "asks": [{ "scene": "…", "ask": "…", "choices": ["…", "…", "…"], "right": 1 }],
  "truth": "…", "plain": "…", "exact": "…", "spot": "How to see it yourself next time"
}
```

An idea comes back after 3 days, then 14, then 45, or tomorrow after a wrong call. Code says where it stands: "yours" takes right calls on two days at least three days apart. Never say it yourself. A wrong call goes into `me.md` as something to explain another way.
