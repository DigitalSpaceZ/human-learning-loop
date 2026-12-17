# Working on Human Learning Loop

One skill, in `skills/human-learning-loop`. Keep it small. It is seasoning, not a platform.

- **Every line of `SKILL.md` earns its place.** Run the work with the line and without it. If nothing changes, delete it; if the AI starts filling in a form, loosen it. Cut so far: "say where it may be wrong" (the AI does it anyway). Say why rather than how.
- **What must happen in every answer** belongs in the standing text the skill offers for `CLAUDE.md` or `AGENTS.md`, not in the skill, which an easy question doesn't call.
- **A notebook is private.** `examples/notebook` is invented. Never put a real one here.
- **The quiz rules live in the page**, between `/* loop:start */` and `/* loop:end */` in `skills/human-learning-loop/assets/page.html`. `scripts/loop.mjs` reads that code from the page. Change a rule there, and only there. Code says where an idea stands, never the AI.
- **No packages, nothing from the network** in the page or the script. Node 18 or later.
- `README.md` is the source, `README.zh-CN.md` its Chinese version. Change them together. Every number in them was measured; measure again before changing one.

Check with `node --test` and `claude plugin validate .`. After a change to the page, rebuild the example:

```
node skills/human-learning-loop/scripts/loop.mjs page --home examples/notebook
```
