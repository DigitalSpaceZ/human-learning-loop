# Working on Human Learning Loop

One skill, in `skills/hll`. Keep it small. It is seasoning, not a platform.

- **Every line of `SKILL.md` earns its place.** Run the work with the line and without it. If nothing changes, delete it; if the AI starts filling in a form, loosen it. Cut so far: "say where it may be wrong" (the AI does it anyway). Say why rather than how.
- **What must happen in every answer** belongs in the standing text the skill offers for `CLAUDE.md` or `AGENTS.md`, not in the skill, which an easy question doesn't call.
- **The command is `/hll`, and HLL is the word people should say.** Write "HLL (Human Learning Loop)" the first time on a page: in computing the three letters also stand for other things. The notebook stays in `~/.human-learning-loop/`.
- **A notebook is private.** `examples/notebook` is invented. Never put a real one here.
- **The quiz rules live in the page**, between `/* loop:start */` and `/* loop:end */` in `skills/hll/assets/page.html`. `scripts/loop.mjs` reads that code from the page. Change a rule there, and only there. Code says where an idea stands, never the AI.
- **No packages, nothing from the network** in the page or the script. Node 18 or later.
- `README.md` and `README.zh-CN.md` say the same things, each written for its own readers rather than translated. Change them together. Open with why this exists, then what people run into, then what it does. Every number in them was measured; measure again before changing one.
- **"Also worth a look"** is for projects with over 20,000 stars that had commits in at least 12 of the last 16 weeks. Check before adding one, and drop it when it goes quiet.

Check with `node --test` and `claude plugin validate .`. After a change to the page, rebuild the example:

```
node skills/hll/scripts/loop.mjs page --home examples/notebook
```
