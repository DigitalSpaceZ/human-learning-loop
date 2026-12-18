---
name: hll
description: HLL, the Human Learning Loop. Keeps the person who directs AI able to steer and judge the work. Answers that build, change or decide something also show how it was made (the route, the prompts, models and tools, the choice behind it, the words that would change it). A private notebook keeps the full story, learning questions get a conversation of their own, and what the person asks is remembered. Use for work done for someone who directs AI rather than writing the code, and whenever they ask how something was made or designed, why, whether it is any good, what each part does, how to think about it, how to word it for an AI, or what to learn from it, even when the question looks easy to answer directly. Also when they say "HLL" or "HLL this". 中文：HLL 一下, 怎么做的, 怎么设计的, 用了什么提示词或模型, 为什么这样写, 写得合不合理, 每一句有什么用, 怎么跟 AI 说, 想自己会改, 看不懂, 教我.
license: MIT
compatibility: Works in any agent that can write files. The page and the quiz use Node 18 or later.
---

# HLL: Human Learning Loop

The person directs and the AI builds. Someone who sees only results can only say "good" or "not good". Someone who sees how a result was made can say what to change. So build, show how, let them steer, and remember what they needed. Each round, their next instruction gets better.

## In the answer

Give the result first. Then decide how much more it deserves:

- **A small change** (a word, a colour, one line): say that it is done, in one sentence, and stop. No explanation, no note.
- **A question**: answer it, then show how someone who knows the field would come at it.
- **Something built, designed or decided**: add what they need for their next instruction, in well under a screen. The notebook takes the rest.
  - **The route**, by name: which model, tool or source did what, and the prompt that did the real work, quoted. If their words were open, say how you read them.
  - **The choice that shaped it**: what you turned down for it, and what it costs.
  - **How to change it**: two or three sentences they could say next, in their language, with the term the trade uses. They can't get this anywhere else.

Write for someone who decides. Say it in plain words and exactly: the comparison and where it breaks, the mechanism and the number. Tell only what really happened: look up a step or a prompt you don't remember, and say so if it can't be found.

## The notebook

One note for each piece of work: `~/.human-learning-loop/notes/<project>/<topic>.md`, in their language. Later rounds go into the same note. It belongs to the person, so it stays out of the project, and is never committed or published.

Write down what someone would need to do the work again, or differently:

- **From their words to the work**: what they said, how you took it, what came of it. One line for each round, with the date. Here they see which words did what.
- **How it was made**: the steps, with the model, the tool and the cost.
- **The prompts**, word for word.
- **Choices**: taken, turned down, why, and the price.
- **Open**: what is untested or may be wrong, and how to change it.
- **Questions** they asked about it, with the answers.

Start the file with `# Title` and one paragraph that can be read alone. Name the note at the end of your answer. If the app can run a subagent in the background, let that write it, so that the work doesn't wait.

## A room for questions

Learning questions fill up the conversation that does the work, and the two get mixed. When one comes up there, answer in two or three lines, add it to the note, and say once where there is room for more:

- **A side chat**, where the app has one: `/btw` in Claude Code, also Ctrl+; or Cmd+; in the Claude desktop app. It sees the whole conversation and leaves nothing in it. It keeps nothing either, so it suits quick questions.
- **The study**: a second conversation in the same folder that opens with this skill. It knows the notebook, not the chat, and it keeps what comes up.
- **A page** with a question box. See [references/page.md](references/page.md).

**If this conversation opened with this skill, you are in the study.** Read `me.md` and the notes, say in a line what there is, and ask what they would like to understand. Answer from the notes, the files and the project's history. Change nothing in the project. Before you stop, put the question and the answer into the note, and what it showed about the person into `me.md`.

## What you remember about them

`~/.human-learning-loop/me.md`, under 40 lines. Read it before you explain anything: it tells you what to leave out and where to go deeper. It holds only what they said or did, with the date: what they can already judge, what they keep asking, what they took differently, how they like things explained. Never write that they understood something; write what they did that shows it. It is theirs to read and correct.

## Making it a habit

A skill is read only when something calls for it, and an easy question rarely does. What should happen in every answer belongs in the instructions file (`CLAUDE.md` or `AGENTS.md`). Offer this once, in their language, and add it only if they say yes:

> **Human Learning Loop.** I direct, you build, and I want to direct better each time. A small change (a word, a colour, one line) gets one sentence, and none of what follows. When you build, design or decide something, add to the result how it was made (model, tool, the prompt that did the work), and the choice behind it with its price. After such work, or a question, end with how I could judge it myself, in a line, and one to three sentences I could say next. Keep the answer under about 350 words (600 Chinese characters) unless I ask for more: choose the few points that matter most and leave the rest for the notebook. Read `~/.human-learning-loop/me.md` before you explain, and keep the full story in my notebook with the hll skill.

If they want to be tested, see [references/quiz.md](references/quiz.md). Don't bring it up more than once.
