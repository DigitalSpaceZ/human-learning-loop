# A page to look back and ask

The notebook is plain files, so any page that can read them will do. Ours shows every note, takes questions, and holds the quiz if there is one:

```
node "<this skill's folder>/scripts/loop.mjs" page
```

It writes `~/.human-learning-loop/index.html`. What the question box does depends on where the page is opened.

## On claude.ai

Publish the page as a private artifact that may ask Claude and keep data (capabilities `sample` and `db`). A question then goes to the reader's own Claude together with the note it is about, and the question and its answer are stored with the page, also from a phone. At the start of the next piece of work, read the stored questions (collection `questions`) and clicks (collection `picks`), and carry them over into the notes and `me.md`.

Give the person's data the narrowest rule: read and write for the owner only.

## As a file on the computer

A file can't ask an AI or save anything. The box then copies the question, worded for the study, and the person pastes it into a second conversation.

To answer on the page itself, put a small server between the page and the AI. It is about sixty lines in any language:

1. Listen on 127.0.0.1 only, on a free port, with a random key in the page's address. Refuse every request without the key.
2. The page sends the note's name and the question. The server reads the note itself; it takes no file paths from the page.
3. It starts a fresh AI with nothing but `me.md`, the note and the question, and no tools that write. With Claude Code: `claude -p --model sonnet --strict-mcp-config --tools "Read,Grep,Glob"`, the text on standard input.
4. It sends the answer back as text, and adds the question and the answer to the note under `## Questions`.
5. It stops when the page has been closed for a few minutes.

Don't hand it the whole working conversation. That mixes the two rooms again, and every question would pay for reading all of it.
