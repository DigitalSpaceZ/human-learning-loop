# Human Learning Loop

You direct, the AI builds. This skill shows you how everything was made, so that your next instruction is better.

[中文](README.zh-CN.md)

It is for people who direct AI and may not write code. If you only see results, you can only say "good" or "not good". With this skill:

- **Every answer shows how it was made**: which model and tools, the prompt that did the work, what was turned down and why, and two or three sentences you could say next to change it. A changed colour gets one sentence.
- **A notebook keeps the rest**: one note for each piece of work, from your words to the result, with the prompts word for word. Plain Markdown, in `~/.human-learning-loop/` on your computer, outside every project.
- **Questions get a room of their own**: a side chat, a second conversation that reads the notebook, or a page with a question box. The conversation that does the work stays about the work.
- **It remembers you**: what you could already judge, what you keep asking, how you like things explained. Only what you said or did, with the date, in a file you can read and correct.

![A page with a question box. The question: she feels a little cold to me, how do I say that? The answer tells cold light from a cold expression, and ends with a sentence to say to the AI.](docs/question.png)

*The librarian is an invented example. The answer is real: Sonnet 5.5 wrote it from the note, a few lines about the reader, and the question.*

## Install

In Claude Code (2.1.275 or later):

```
/plugin install human-learning-loop --marketplace DigitalSpaceZ/human-learning-loop
```

In Codex, Cursor, OpenCode and about 75 other agents:

```
npx skills add DigitalSpaceZ/human-learning-loop
```

Then type `/human-learning-loop`, or just ask "how was this made?".

**To have this in every answer**, say yes when it offers a short text for your `CLAUDE.md` or `AGENTS.md`. A skill is only read when something calls for it, and an easy question rarely does: asked in Chinese in eight ways, twice each, this one was picked up 6 times out of 16.

## What each line had to prove

We ran the AI with a line and without it, and deleted the line if nothing changed. Four pieces of work, each done twice by fresh Sonnet 5.5 agents, read by a judge who didn't know which was which:

| The answer has | Nothing added | One good sentence | First draft | Now |
| --- | --- | --- | --- | --- |
| how it was made | 4/6 | 4/6 | 5/6 | 6/6 |
| what was turned down, and the price | 3/6 | 4/6 | 6/6 | 6/6 |
| where it may be wrong | 6/6 | 6/6 | 6/6 | 6/6 |
| words to say next | 3/6 | 1/6 | 6/6 | 6/6 |
| a lecture after a one-word change | 0/2 | 1/2 | 2/2 | 0/2 |

So "say where it may be wrong" was deleted: the AI does that anyway. And the list of points became "first decide how much this deserves", because the first draft lectured about a changed colour. Small numbers: they show a direction, not a proof.

## What we don't know yet

**Does it make people better at directing?** Unknown. The test above shows that answers change, not that people do. That shows in your own notebook, a few weeks from now. Whichever way it went for you, open an issue and tell us.

**Does the question box hold up on claude.ai?** It has answered with its own prompt and a stand-in for claude.ai, as in the picture. Nobody has reported from the real place yet.

## Good to know

The notes need nothing but an agent that can write files. The page, and a small quiz for those who ask for one, use Node 18 or later, with nothing to install. The page loads nothing from the internet. Its question box answers when the page is open on claude.ai; as a file it copies your question for a second conversation. `node --test` runs the tests, and [`examples/notebook`](examples/notebook) shows what a notebook looks like.

## Others worth knowing

- [AI Demand](https://github.com/DigitalSpaceZ/ai-demand), its sibling, asks the other question: does AI need what you are building at all?
- [learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) for developers who want to keep their own coding skill: longer exercises, strong on the learning science.
- [codebase-to-course](https://github.com/zarazhangrui/codebase-to-course) turns a whole codebase into a course.

MIT license.
