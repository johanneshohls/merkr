/**
 * Das Teamspiel: die Klasse spielt in der Übungsphase in Teams gegen eine Grenze.
 *
 * Vorbild ist das Good Behavior Game (Barrish, Saunders, Wolf 1969). Jede
 * Tischreihe ist ein Team. Jede Störung in der Spielphase ist ein Strich für das
 * Team, in dem das Kind sitzt. Jedes Team, das höchstens die Grenze erreicht,
 * hat die Runde geschafft - es gewinnen also nicht nur die Besten.
 *
 * Zwei Regeln stehen hier und nicht in der Oberfläche, weil man sie beim
 * Hinsehen falsch macht:
 *
 * - Das Team steht am Strich, nicht am Sitzplatz. Wer nach der Stunde umgesetzt
 *   wird, nimmt seine alten Striche nicht ins neue Team mit, und die
 *   Wochenwertung bleibt, wie sie war.
 * - Wer in einer Runde schon zwei Striche hat, spielt allein weiter. Der dritte
 *   und jeder weitere zählen nicht mehr für sein Team. Sonst kann ein Kind, das
 *   sabotieren will, sein Team allein um den Preis bringen.
 */
const MerkrTeamspiel = (function () {

  const TEAMS = 3;
  const GRENZE_START = 5;
  /* Ab dem dritten Strich einer Runde spielt ein Kind für sich allein. */
  const PRO_KIND = 2;

  /**
   * In welcher Tischreihe eine Kachel liegt, von der Tafel aus gesehen von
   * links nach rechts. Gemessen an der Mitte der Kachel, damit ein Kind am
   * rechten Platz eines Tisches nicht in die Nachbarreihe rutscht.
   */
  function teamVonPosition(pos, raum, kachelBreite) {
    if (!pos || !raum) return 0;
    const mitte = Number(pos.x) + (Number(kachelBreite) || 0) / 2;
    const band = raum.tischBreite + raum.luecke;
    const i = Math.floor((mitte - raum.randLinks + raum.luecke / 2) / band);
    return Math.max(0, Math.min((raum.spalten || TEAMS) - 1, i));
  }

  function leererStand() {
    return { grenze: GRENZE_START, runden: [] };
  }

  /** Der Stand am Kurs, ergänzt um fehlende Felder. Ändert den Kurs. */
  function standVon(kurs) {
    if (!kurs.teamspiel || typeof kurs.teamspiel !== "object") kurs.teamspiel = leererStand();
    const t = kurs.teamspiel;
    if (!(Number(t.grenze) >= 0)) t.grenze = GRENZE_START;
    if (!Array.isArray(t.runden)) t.runden = [];
    return t;
  }

  /** Die Runde, die gerade läuft, oder null. */
  function laufendeRunde(stand) {
    if (!stand || !Array.isArray(stand.runden)) return null;
    for (let i = stand.runden.length - 1; i >= 0; i--) {
      const r = stand.runden[i];
      if (r && !r.ende) return r;
    }
    return null;
  }

  function neueRunde(id, datum, stundeId, grenze, jetzt) {
    const direkt = [];
    for (let i = 0; i < TEAMS; i++) direkt.push(0);
    return { id: id, datum: datum, stundeId: stundeId || null, start: jetzt,
      ende: null, grenze: Number(grenze), direkt: direkt };
  }

  /**
   * Was in einer Runde zählt.
   *
   * @param runde      {id, grenze, direkt: [n, n, n]}
   * @param ereignisse alle Ereignisse; gezählt werden Störungen mit rundeId
   * @returns {striche: [n,n,n], allein: [schuelerId], jeKind: {id: n},
   *           geschafft: [bool,bool,bool]}
   */
  function auswertung(runde, ereignisse) {
    const striche = [];
    for (let i = 0; i < TEAMS; i++) striche.push(Number((runde.direkt || [])[i]) || 0);
    const jeKind = {};
    const allein = [];
    const eigene = (ereignisse || [])
      .filter(function (e) { return e && e.typ === "stoerung" && e.rundeId === runde.id; })
      .slice()
      .sort(function (a, b) { return String(a.ts).localeCompare(String(b.ts)); });
    for (const e of eigene) {
      const n = (jeKind[e.schuelerId] || 0) + 1;
      jeKind[e.schuelerId] = n;
      if (n <= PRO_KIND) {
        const t = Math.max(0, Math.min(TEAMS - 1, Number(e.team) || 0));
        striche[t]++;
      }
      if (n === PRO_KIND) allein.push(e.schuelerId);
    }
    const grenze = Number(runde.grenze);
    return {
      striche: striche,
      allein: allein,
      jeKind: jeKind,
      geschafft: striche.map(function (n) { return n <= grenze; }),
    };
  }

  function montagVon(iso) {
    const d = new Date(iso + "T12:00:00");
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
  }

  /**
   * Die Woche, in der ein Datum liegt: wie viele beendete Runden, wie viele
   * davon je Team geschafft. Ein Team hat den Wochenpreis, wenn es jede Runde
   * der Woche geschafft hat und es mindestens eine gab.
   */
  function woche(stand, ereignisse, iso) {
    const montag = montagVon(iso);
    const runden = (stand && stand.runden || []).filter(function (r) {
      return r && r.ende && r.datum && montagVon(r.datum) === montag;
    });
    const geschafft = [];
    for (let i = 0; i < TEAMS; i++) geschafft.push(0);
    for (const r of runden) {
      const a = auswertung(r, ereignisse);
      a.geschafft.forEach(function (g, i) { if (g) geschafft[i]++; });
    }
    return {
      montag: montag,
      runden: runden.length,
      geschafft: geschafft,
      preis: geschafft.map(function (n) { return runden.length > 0 && n === runden.length; }),
    };
  }

  return {
    TEAMS: TEAMS,
    GRENZE_START: GRENZE_START,
    PRO_KIND: PRO_KIND,
    teamVonPosition: teamVonPosition,
    standVon: standVon,
    laufendeRunde: laufendeRunde,
    neueRunde: neueRunde,
    auswertung: auswertung,
    woche: woche,
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = MerkrTeamspiel;
