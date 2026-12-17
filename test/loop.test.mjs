import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { build, faultsOfAsk, faultsOfCard, readNotes, rules, shuffled } from "../skills/human-learning-loop/scripts/loop.mjs"

const { stateOf, askOf } = rules()
const ask = { scene: "A scene.", ask: "What happens?", choices: ["this one", "that one", "the other"], right: 1 }
const card = (...picks) => ({ id: "c", asks: [ask], picks: picks.map(([on, pick]) => ({ on, ask: 0, pick })) })

test("a new idea is due at once", () => {
  assert.deepEqual(stateOf(card(), "2026-12-16"), { state: "new", due: true, next: "2026-12-16", first: null })
})

test("a right call comes back after three days, a wrong one tomorrow", () => {
  assert.deepEqual(stateOf(card(["2026-12-16", 1]), "2026-12-16"), { state: "called", due: false, next: "2026-12-19", first: true })
  assert.deepEqual(stateOf(card(["2026-12-16", 0]), "2026-12-17"), { state: "again", due: true, next: "2026-12-17", first: false })
})

test("two right calls on one day are one lucky afternoon", () => {
  assert.equal(stateOf(card(["2026-12-16", 1], ["2026-12-16", 1]), "2026-12-16").state, "called")
  assert.equal(stateOf(card(["2026-12-16", 1], ["2026-12-18", 1]), "2026-12-18").state, "called")
})

test("right on two days at least three days apart makes it yours", () => {
  const s = stateOf(card(["2026-12-16", 1], ["2026-12-19", 1]), "2026-12-19")
  assert.equal(s.state, "yours")
  assert.equal(s.next, "2027-01-02")
})

test("a wrong call starts the count again", () => {
  assert.equal(stateOf(card(["2026-12-16", 1], ["2026-12-19", 1], ["2027-01-02", 0]), "2027-01-02").state, "again")
  assert.equal(stateOf(card(["2026-12-16", 1], ["2026-12-19", 0], ["2026-12-20", 1]), "2026-12-20").state, "called")
})

test("an idea that comes back uses a new situation while there is one", () => {
  const two = { asks: [ask, ask], picks: [{ on: "2026-12-16", ask: 0, pick: 1 }] }
  assert.equal(askOf({ asks: [ask, ask], picks: [] }), 0)
  assert.equal(askOf(two), 1)
  assert.equal(askOf({ ...two, picks: [...two.picks, { on: "2026-12-19", ask: 1, pick: 1 }] }), 1)
})

test("a question that gives itself away is refused", () => {
  assert.deepEqual(faultsOfAsk(ask), [])
  assert.match(faultsOfAsk({ ...ask, choices: ["yes", "no, because the marker could see which side was which", "no"] })[0], /longest/)
  assert.match(faultsOfAsk({ ...ask, choices: ["this", "that", "All of the above"] })[0], /all of the above/)
  assert.match(faultsOfAsk({ ...ask, right: 3 })[0], /right/)
  assert.match(faultsOfAsk({ ...ask, choices: ["this", "this", "that"] })[0], /same/)
})

test("a card needs its explanation, and one screen of it", () => {
  const full = { id: "c", idea: "i", truth: "t", plain: "p", exact: "e", spot: "s", asks: [ask] }
  assert.deepEqual(faultsOfCard(full), [])
  assert.match(faultsOfCard({ ...full, spot: "" })[0], /spot/)
  assert.match(faultsOfCard({ ...full, exact: "x".repeat(1500) })[0], /one screen/)
  assert.match(faultsOfCard({ ...full, plain: "中".repeat(750) })[0], /one screen/)
})

test("shuffling keeps the right choice right", () => {
  for (let i = 0; i < 50; i++) {
    const mixed = shuffled(ask)
    assert.equal(mixed.choices[mixed.right], "that one")
    assert.deepEqual([...mixed.choices].sort(), [...ask.choices].sort())
  }
})

test("no text can break out of the page's data block", () => {
  const html = build({ cards: [{ idea: "</script><b>" }] })
  assert.equal(JSON.parse(/id="data">([\s\S]*?)<\/script>/.exec(html)[1]).cards[0].idea, "</script><b>")
})

test("from a new card to a page, on the command line", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "loop-"))
  const one = path.join(dir, "one.json")
  const script = fileURLToPath(new URL("../skills/human-learning-loop/scripts/loop.mjs", import.meta.url))
  const loop = (...args) => execFileSync(process.execPath, [script, ...args, "--home", dir], { encoding: "utf8" })
  fs.writeFileSync(one, JSON.stringify({ lang: "en", id: "c", idea: "i", truth: "t", plain: "p", exact: "e", spot: "s", asks: [ask] }))
  assert.match(loop("add", one, "--on", "2026-12-16"), /Kept/)
  const due = JSON.parse(loop("due", "--on", "2026-12-16"))
  assert.match(loop("pick", "c", String(due.ask.right), "--on", "2026-12-16"), /Right.*called, back on 2026-12-19/)
  assert.match(loop("due", "--on", "2026-12-17"), /Nothing is due/)
  assert.match(JSON.parse(loop("due", "--on", "2026-12-19")).note, /new situation/)
  assert.ok(fs.existsSync(loop("page").trim()))
})

test("every installer can read the skill's name and description", () => {
  const head = /^---\n([\s\S]*?)\n---\n/.exec(fs.readFileSync(new URL("../skills/human-learning-loop/SKILL.md", import.meta.url), "utf8").replace(/\r\n/g, "\n"))[1]
  for (const line of head.split("\n")) {
    const [, key, value] = /^([a-z-]+): (\S.*)$/.exec(line)
    // Claude Code forgives these; strict YAML readers drop the whole skill.
    assert.ok(!/: | #|:$/.test(value) && !/^["'[{&*!|>%@`-]/.test(value), `"${key}" needs quotes in YAML`)
    if (key === "name") assert.equal(value, "human-learning-loop")
    if (key === "description") assert.ok([...value].length <= 1024, "the description is longer than 1,024 characters")
  }
})

test("the page holds every note, with its project, title and text", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"))
  fs.mkdirSync(path.join(dir, "notes", "Shop"), { recursive: true })
  fs.writeFileSync(path.join(dir, "notes", "Shop", "page.md"), "# 首页是怎么做的\r\n\r\n第一段。\r\n\r\n## 提示词\r\n\r\n```\r\n</script>\r\n```\r\n")
  fs.writeFileSync(path.join(dir, "me.md"), "# Me\n")
  const [note] = readNotes(dir)
  assert.deepEqual([note.id, note.project, note.title], ["Shop/page", "Shop", "首页是怎么做的"])
  assert.ok(note.md.startsWith("第一段。\n\n## 提示词"))
  const script = fileURLToPath(new URL("../skills/human-learning-loop/scripts/loop.mjs", import.meta.url))
  const out = execFileSync(process.execPath, [script, "page", "--home", dir], { encoding: "utf8" }).trim()
  const data = JSON.parse(/id="data">([\s\S]*?)<\/script>/.exec(fs.readFileSync(out, "utf8"))[1])
  assert.equal(data.lang, "zh")
  assert.equal(data.notes.length, 1)
  assert.equal(data.me, "# Me\n")
  assert.deepEqual(readNotes(path.join(dir, "nothing")), [])
})
