import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const T = require("../src/kern/teamspiel.js");

/* Der Raum, wie die Oberfläche ihn zeichnet: drei Zweiertische nebeneinander. */
const RAUM = { spalten: 3, tischBreite: 250, luecke: 26, randLinks: 24 };
const KACHEL = 112;
function platzX(spalte, seite) { return 24 + spalte * 276 + seite * 125 + 6; }

test("jede Tischreihe ist ein Team, auch der rechte Platz am Tisch", () => {
  for (let spalte = 0; spalte < 3; spalte++)
    for (let seite = 0; seite < 2; seite++)
      assert.equal(T.teamVonPosition({ x: platzX(spalte, seite), y: 0 }, RAUM, KACHEL), spalte);
});

test("frei geschobene Kacheln außerhalb des Raums landen am Rand", () => {
  assert.equal(T.teamVonPosition({ x: -80 }, RAUM, KACHEL), 0);
  assert.equal(T.teamVonPosition({ x: 2000 }, RAUM, KACHEL), 2);
});

function stoerung(kind, team, rundeId, minute) {
  return { typ: "stoerung", schuelerId: kind, team, rundeId,
    ts: "2026-12-03T08:" + String(minute).padStart(2, "0") + ":00Z" };
}

test("Striche zählen je Team, direkte Striche kommen dazu", () => {
  const runde = T.neueRunde("r1", "2026-12-03", "st1", 5, "2026-12-03T08:00:00Z");
  runde.direkt[2] = 1;
  const e = [stoerung("a", 0, "r1", 1), stoerung("b", 1, "r1", 2), stoerung("c", 0, "r1", 3)];
  const a = T.auswertung(runde, e);
  assert.deepEqual(a.striche, [2, 1, 1]);
  assert.deepEqual(a.geschafft, [true, true, true]);
});

test("nur Störungen dieser Runde zählen, andere Ereignisse nicht", () => {
  const runde = T.neueRunde("r1", "2026-12-03", "st1", 5, "x");
  const e = [stoerung("a", 0, "r0", 1), { typ: "qual_m", schuelerId: "a", team: 0, rundeId: "r1", ts: "y" },
    { typ: "stoerung", schuelerId: "a", ts: "z" }];
  assert.deepEqual(T.auswertung(runde, e).striche, [0, 0, 0]);
});

test("ab dem dritten Strich spielt ein Kind allein, sein Team ist geschützt", () => {
  const runde = T.neueRunde("r1", "2026-12-03", "st1", 3, "x");
  const e = [1, 2, 3, 4, 5].map((m) => stoerung("a", 1, "r1", m));
  const a = T.auswertung(runde, e);
  assert.deepEqual(a.striche, [0, 2, 0]);
  assert.deepEqual(a.allein, ["a"]);
  assert.equal(a.jeKind.a, 5);
  assert.deepEqual(a.geschafft, [true, true, true]);
});

test("höchstens die Grenze ist geschafft, eins darüber nicht", () => {
  const runde = T.neueRunde("r1", "2026-12-03", "st1", 2, "x");
  const e = [stoerung("a", 0, "r1", 1), stoerung("b", 0, "r1", 2),
    stoerung("c", 2, "r1", 3), stoerung("d", 2, "r1", 4), stoerung("f", 2, "r1", 5)];
  assert.deepEqual(T.auswertung(runde, e).geschafft, [true, true, false]);
});

test("die laufende Runde ist die ohne Ende", () => {
  const stand = { grenze: 5, runden: [{ id: "r1", ende: "x" }, { id: "r2", ende: null }] };
  assert.equal(T.laufendeRunde(stand).id, "r2");
  stand.runden[1].ende = "y";
  assert.equal(T.laufendeRunde(stand), null);
});

test("standVon ergänzt einen Kurs ohne Teamspiel", () => {
  const kurs = {};
  const t = T.standVon(kurs);
  assert.equal(t.grenze, 5);
  assert.deepEqual(t.runden, []);
  assert.equal(kurs.teamspiel, t);
});

test("Woche: Preis nur für Teams, die jede beendete Runde geschafft haben", () => {
  const r1 = T.neueRunde("r1", "2026-11-30", "s1", 1, "x"); r1.ende = "e";
  const r2 = T.neueRunde("r2", "2026-12-03", "s2", 1, "x"); r2.ende = "e";
  const r3 = T.neueRunde("r3", "2026-12-04", "s3", 1, "x");               /* läuft noch */
  const r0 = T.neueRunde("r0", "2026-11-27", "s0", 1, "x"); r0.ende = "e"; /* Vorwoche */
  const e = [stoerung("a", 0, "r1", 1), stoerung("b", 0, "r1", 2), /* Team 0 reißt r1 */
    stoerung("c", 2, "r3", 1), stoerung("d", 2, "r3", 2)];
  const w = T.woche({ runden: [r0, r1, r2, r3] }, e, "2026-12-02");
  assert.equal(w.montag, "2026-11-30");
  assert.equal(w.runden, 2);
  assert.deepEqual(w.geschafft, [1, 2, 2]);
  assert.deepEqual(w.preis, [false, true, true]);
});

test("Woche ohne Runde vergibt keinen Preis", () => {
  const w = T.woche({ runden: [] }, [], "2026-12-02");
  assert.deepEqual(w.preis, [false, false, false]);
});
