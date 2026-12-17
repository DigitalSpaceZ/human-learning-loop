#!/usr/bin/env node
// The notebook's helper. No packages to install; needs Node 18 or later. The notes and me.md are plain files that any
// agent writes by itself; this script only builds the page and keeps the quiz.
//
//   node loop.mjs page                        builds a page from the notes, me.md and the quiz, and prints where it is
//   node loop.mjs due                         quiz: the ideas to ask about today
//   node loop.mjs add card.json               quiz: checks a new card and keeps it (- reads it from standard input)
//   node loop.mjs ask <id> ask.json           quiz: a new situation for an idea that is coming back
//   node loop.mjs pick <id> <choice> [--on 2026-12-16]   quiz: the person's call; the first choice is 0
//
// Everything lives in ~/.human-learning-loop, outside every project, unless --home names another folder. It is private.
// Where a quiz idea stands is worked out by the code inside assets/page.html; this script reads that same code.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const template = path.join(here, "..", "assets", "page.html")

export function rules(html = fs.readFileSync(template, "utf8")) {
  const code = /\/\* loop:start \*\/([\s\S]*?)\/\* loop:end \*\//.exec(html)?.[1]
  if (!code) throw new Error("assets/page.html has lost its rules")
  return new Function(`${code}\nreturn { stateOf, askOf, addDays }`)()
}

/** Width on screen: a Chinese character counts as two letters. */
const width = (text) => [...String(text ?? "")].reduce((sum, c) => sum + (c.codePointAt(0) > 0x2e7f ? 2 : 1), 0)

/** What is wrong with a question. A good one can honestly be missed and doesn't point at its answer. */
export function faultsOfAsk(ask) {
  const faults = []
  const choices = ask?.choices ?? []
  if (!ask?.scene || !ask?.ask) faults.push("needs a scene and a question (scene, ask)")
  if (choices.length < 2 || choices.length > 4) faults.push("needs two to four choices; three is best")
  if (!Number.isInteger(ask?.right) || ask.right < 0 || ask.right >= choices.length) faults.push('"right" must be the number of the right choice, counted from 0')
  else {
    const wrong = choices.filter((_, i) => i !== ask.right).map(width)
    const right = width(choices[ask.right])
    if (right > 1.4 * Math.max(...wrong) && right - Math.max(...wrong) > 8) faults.push("the right choice is clearly the longest, which gives it away; make the choices about the same length")
  }
  if (new Set(choices).size !== choices.length) faults.push("two choices are the same")
  if (choices.some((c) => /^(all|none|both) of|以上(都|皆)/i.test(c))) faults.push('no "all of the above": it tests test-taking, not judgement')
  if (width(ask?.scene) > 420) faults.push(`the scene is too long (${width(ask.scene)} letters, at most 420)`)
  return faults
}

export function faultsOfCard(card) {
  const faults = []
  for (const name of ["id", "idea", "truth", "plain", "exact", "spot"]) if (!card?.[name]) faults.push(`needs "${name}"`)
  if (card?.id && !/^[a-z0-9-]+$/.test(card.id)) faults.push('"id" may hold small letters, digits and hyphens')
  if (!card?.asks?.length) faults.push('needs "asks" with one question')
  for (const ask of card?.asks ?? []) faults.push(...faultsOfAsk(ask))
  const words = ["truth", "plain", "exact", "cost", "spot"].reduce((sum, name) => sum + width(card?.[name]), 0)
  if (words > 1400) faults.push(`the explanation is longer than one screen (${words} letters, at most 1400); cut it`)
  return faults
}

/** The choices in a random order. Left alone, an AI puts the right one in the same place nearly every time. */
export function shuffled(ask, random = Math.random) {
  const order = ask.choices.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { ...ask, choices: order.map((i) => ask.choices[i]), right: order.indexOf(ask.right) }
}

/** Every note in the folder: the project is its folder, the title its first heading, the date its last change. */
export function readNotes(home) {
  const root = path.join(home, "notes")
  if (!fs.existsSync(root)) return []
  return fs.readdirSync(root, { recursive: true }).map(String).filter((name) => name.endsWith(".md")).map((name) => {
    const text = fs.readFileSync(path.join(root, name), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n")
    const title = /^# (.+)$/m.exec(text)?.[1].trim() ?? path.basename(name, ".md")
    const id = name.replaceAll("\\", "/").replace(/\.md$/, "")
    return { id, project: id.includes("/") ? id.slice(0, id.lastIndexOf("/")) : "", title, updated: fs.statSync(path.join(root, name)).mtime.toLocaleDateString("sv-SE"), md: text.replace(/^# .+$/m, "").trim() }
  }).sort((a, b) => (a.updated < b.updated ? 1 : a.updated > b.updated ? -1 : a.id < b.id ? -1 : 1))
}

/** "<" is escaped, so no text can end the script block. */
export function build(data, html = fs.readFileSync(template, "utf8")) {
  const safe = JSON.stringify(data, null, 1).replace(/</g, "\\u003c")
  return html.replace(/(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/, (_, open, close) => `${open}\n${safe}\n${close}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const args = process.argv.slice(2)
  const option = (name) => {
    const at = args.indexOf(`--${name}`)
    return at < 0 ? undefined : args.splice(at, 2)[1]
  }
  const home = path.resolve(option("home") ?? path.join(os.homedir(), ".human-learning-loop"))
  const file = path.join(home, "cards.json")
  const today = option("on") ?? new Date().toLocaleDateString("sv-SE")
  const [command, id, value] = args
  const data = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { lang: "en", cards: [] }
  const { stateOf, askOf } = rules()
  const stop = (message) => {
    console.error(message)
    process.exit(1)
  }
  const save = () => {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`)
  }
  const read = (from) => JSON.parse(fs.readFileSync(from === "-" ? 0 : from, "utf8").replace(/^﻿/, ""))
  const find = (wanted) => data.cards.find((card) => card.id === wanted) ?? stop(`There is no card "${wanted}".`)
  const refuse = (faults) => faults.length && stop(`Not kept yet:\n- ${faults.join("\n- ")}`)

  if (command === "due") {
    const due = data.cards.filter((card) => stateOf(card, today).due)
    if (!due.length) console.log("Nothing is due today.")
    for (const card of due) {
      const used = askOf(card)
      const fresh = (card.picks ?? []).length < card.asks.length
      console.log(JSON.stringify({ id: card.id, in: card.in, idea: card.idea, state: stateOf(card, today).state, ask: card.asks[used], note: fresh ? undefined : "asked before: write a new situation first (loop.mjs ask)" }))
    }
  } else if (command === "add") {
    const { lang, ...card } = read(id)
    refuse(faultsOfCard(card))
    if (lang) data.lang = lang
    const old = data.cards.findIndex((item) => item.id === card.id)
    if (old >= 0) stop(`There is a card "${card.id}" already. Add a new situation to it with: loop.mjs ask ${card.id} ask.json`)
    data.cards.push({ ...card, asks: card.asks.map((ask) => shuffled(ask)), made: today, picks: [] })
    save()
    console.log(`Kept. ${data.cards.length} cards.`)
  } else if (command === "ask") {
    const ask = read(value)
    refuse(faultsOfAsk(ask))
    find(id).asks.push(shuffled(ask))
    save()
    console.log("Kept.")
  } else if (command === "pick") {
    const card = find(id)
    const used = askOf(card)
    const choice = Number(value)
    if (!Number.isInteger(choice) || choice < 0 || choice >= card.asks[used].choices.length) stop("Which choice? The first one is 0.")
    card.picks = [...(card.picks ?? []), { on: today, ask: used, pick: choice }]
    save()
    const { state, next } = stateOf(card, today)
    console.log(`${choice === card.asks[used].right ? "Right" : "Not right: it was " + card.asks[used].right}. ${card.idea}: ${state}, back on ${next}.`)
  } else if (command === "page") {
    const me = path.join(home, "me.md")
    const out = path.join(home, "index.html")
    const notes = readNotes(home)
    const chinese = /[\u4e00-\u9fff]/.test(notes.map((note) => note.title).join(""))
    fs.mkdirSync(home, { recursive: true })
    fs.writeFileSync(out, build({ ...data, lang: fs.existsSync(file) ? data.lang : chinese ? "zh" : "en", me: fs.existsSync(me) ? fs.readFileSync(me, "utf8") : undefined, notes }))
    console.log(out)
  } else stop(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 14).map((line) => line.replace(/^\/\/ ?/, "")).join("\n"))
}
