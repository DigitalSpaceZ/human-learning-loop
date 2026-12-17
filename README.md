# Human Learning Loop

[中文](README.zh-CN.md)

**AI keeps getting better. Can the person directing it keep up?**

Human Learning Loop is an add-on (a skill) for AI tools like Claude Code, Codex and Cursor. When the AI finishes something, it tells you how it was made and what you could say next.

## Why this exists

The way I work is: I say what I want, and AI makes it. The bigger a project got, the more the AI handed back, and the less of it I understood.

It took me a long time to notice. **What held me back was no longer how smart the AI was. It was whether I could keep up with it.** Often I could see at a glance that something was wrong, and had no idea how to put it, or which way to point.

AI is like a very fast horse. It still needs a rider who understands it and knows the way.

People who build with AI talk about two steps: build it, then verify it. I think there has to be a third: **learn from it.** Every time AI moves a project forward, it should bring the person directing it forward too. Otherwise you end up with an AI that can do everything and a person who understands nothing. A partnership like that won't last.

Human Learning Loop is that third step.

## Has this happened to you?

| What happens | What it does |
| --- | --- |
| You can tell at a glance that something is off, but all you can say is "try again" | It gives you two or three sentences you could say next, clear about what to change and into what |
| The AI says "done", and you don't know whether to believe it | It tells you how the thing was made: which model, which prompt, what it decided against and what that costs, and one way to check it yourself |
| A week later someone asks how it was made, and you can't say | Every piece of work gets a note, from your first words to the result, with the prompts word for word |
| You want to ask why, but not in the middle of the work | Ask in a second conversation. It answers from the notes and leaves your project alone |
| Every explanation starts from zero, including the parts you know | It writes down what you have asked and what you can already judge, and next time starts from what you don't know yet |

Change a single word or a colour and you get one sentence back. No lecture.

## For example

You've designed an AI librarian for a website. Something about her feels cold, and you can't say what. So tell it exactly that:

![A page with a question box. The question: she feels a little cold to me, how do I say that? The answer tells cold light from a cold expression, and ends with a sentence to say to the AI.](docs/question.png)

"A little cold" turns into two questions: is it the light, or her expression? You get a sentence you can use right away. And the next time something feels off, you know where to look first.

*The librarian is an invented example. The answer is real: Sonnet 5.5 wrote it, given the note, a few lines about you, and the question.*

## Install

In Claude Code (2.1.275 or later):

```
/plugin install human-learning-loop --marketplace DigitalSpaceZ/human-learning-loop
```

In Codex, Cursor, OpenCode and [dozens of other AI tools](https://github.com/vercel-labs/skills/blob/main/docs/agents.md):

```
npx skills add DigitalSpaceZ/human-learning-loop
```

## How to use it

**Right after a piece of work**, pick one thing you're curious about and ask:

> /human-learning-loop Why did you put the example before the list of features? Show me both openings, and teach me how to judge which works better for a first-time reader.

**To take your time with it**, open a second conversation in the same project and start with `/human-learning-loop`. It reads the notes first, then takes your questions, and writes both questions and answers back into the notes.

**To have it in every answer**, say yes when it offers a short text for your `CLAUDE.md` or `AGENTS.md`. Installing it isn't enough. For simple questions the AI often doesn't reach for it: in a test with eight ways of asking in Chinese, twice each, it did so 6 times out of 16.

The notes live in `~/.human-learning-loop/` on your computer, as plain text files, outside every project. What it knows about you is in `me.md`. If a line is wrong, change it. [Here is an example of a note](examples/notebook/notes/Library/librarian.md).

## Every line has to earn its place

This skill is a page of instructions for an AI. While writing it, I had the AI do the same work with the instructions and without them, to see which ones make a difference. Those that didn't were cut. There were four jobs, three big ones and one change of a single word. Sonnet 5.5 did each of them twice, and another AI judged the answers without knowing which was which:

| Does the answer have… | No instructions | One sentence | First draft | Now |
| --- | --- | --- | --- | --- |
| how it was made | 4/6 | 4/6 | 5/6 | 6/6 |
| what was turned down, and the price | 3/6 | 4/6 | 6/6 | 6/6 |
| where it may be wrong | 6/6 | 6/6 | 6/6 | 6/6 |
| words to say next | 3/6 | 1/6 | 6/6 | 6/6 |
| a lecture after a one-word change (fewer is better) | 0/2 | 1/2 | 2/2 | 0/2 |

"Say where it may be wrong" was cut, because the AI says so anyway. And it now starts with "first decide how much this deserves", because the first draft gave a lecture about a changed colour. These are small numbers. They show a direction, not a proof.

## Not proven yet

**Does it make people better at directing AI?** I don't know yet. The test above shows that the answers change, not that people do. That takes a few weeks and a look through your own notes. Whether it helped or not, open an issue and tell me.

**Does the question box in the picture work?** It's built to answer when you open its page on claude.ai, and nobody has tried that on the real claude.ai yet. The answer in the picture came from giving Claude the same prompt the box would send.

## A few details

Notes need nothing but an AI that can write files. To turn them into a page like the one in the picture, or to get a few questions to test yourself with, you need Node 18 or later and nothing else. The page is a single file and loads nothing from the internet. Opened on your computer, its question box copies your question for a second conversation. `node --test` runs the tests.

## Also worth a look

- [AI Demand](https://github.com/DigitalSpaceZ/ai-demand): before you start a project or add a feature, find out whether it's really needed, or whether AI can already do it.
- [mattpocock/skills](https://github.com/mattpocock/skills) ![stars](https://img.shields.io/github/stars/mattpocock/skills?style=flat&label=stars): its `/teach` is for learning a whole subject, over several lessons.
- [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) ![stars](https://img.shields.io/github/stars/KnowifyLab/Understand-Anything?style=flat&label=stars): when you take over a codebase you can't read, it draws a map you can click through and ask about.

MIT license.
