#!/usr/bin/env node
/* Generates narration audio with the macOS `say` voice.
   Usage: node build/tts.js [--voice Samantha] [--rate 185] [--force]
   Reads every chapter file listed in index.html, synthesizes each narration line once
   (keyed by a hash of its caption text), converts it to AAC (.m4a) and writes
   audio/manifest.js. Re-running only generates new or changed lines. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const os = require("os");
const { execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const AUDIO = path.join(ROOT, "audio");
const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf("--" + k);
  return i >= 0 ? args[i + 1] : d;
};
const VOICE = opt("voice", "Samantha");
const RATE = opt("rate", "185");
const FORCE = args.includes("--force");

// ---- Load chapters exactly as the browser does --------------------------------
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map((m) => m[1]).filter((s) => !s.includes("player"));
const ctx = { console };
ctx.globalThis = ctx;
ctx.window = ctx;
vm.createContext(ctx);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), ctx, { filename: s });
const { CHAPTERS, H } = ctx;

// ---- Collect every line the player can speak -----------------------------------
const lines = new Map();
const strip = (s) => s.replace(/<[^>]+>/g, "");
for (const ch of CHAPTERS)
  for (const sc of ch.scenes) {
    sc.beats.forEach((t) => lines.set(H.hash(t), t));
    (sc.extra || []).forEach((t) => lines.set(H.hash(t), t));
    if (sc.quiz) {
      const ex = strip(sc.quiz.explain);
      ["Correct! ", "Not quite. "].forEach((p) => lines.set(H.hash(p + ex), p + ex));
    }
  }

// ---- Pronunciation fixes (captions keep the real spelling) ---------------------
const SAY = [
  [/ERPNext/g, "E R P Next"],
  [/\bERP-II\b/g, "E R P two"],
  [/\bERPs\b/g, "E R Ps"],
  [/\bERP\b/g, "E R P"],
  [/\bMRP\b/g, "M R P"],
  [/\bOdoo\b/g, "Oh-doo"],
  [/\bOdoo's\b/g, "Oh-doo's"],
  [/DoliStore/g, "Dolly store"],
  [/DoliCloud/g, "Dolly cloud"],
  [/Dolibarr/g, "Dolly-bar"],
  [/Suppliq/g, "Supply-Q"],
  [/Supabase/g, "Soopa-base"],
  [/S\/4HANA/g, "S 4 Hana"],
  [/\bR\/(\d)/g, "R $1"],
  [/\bRF\b/g, "R F"],
  [/\bSAP\b/g, "S A P"],
  [/\bSAP's\b/g, "S A P's"],
  [/GCash/g, "G-Cash"],
  [/\bPOS\b/g, "P O S"],
  [/\bPWD\b/g, "P W D"],
  [/\bBIR\b/g, "B I R"],
  [/\bTCO\b/g, "T C O"],
  [/\bBPR\b/g, "B P R"],
  [/\bCRM\b/g, "C R M"],
  [/\bSCM\b/g, "S C M"],
  [/\bCRP\b/g, "C R P"],
  [/\bEAI\b/g, "E A I"],
  [/\bMIE\b/g, "M I E"],
  [/\bMIE's\b/g, "M I E's"],
  [/\bCES\b/g, "C E S"],
  [/\bCES's\b/g, "C E S's"],
  [/\bECS\b/g, "E C S"],
  [/\bCCA\b/g, "C C A"],
  [/\bICI\b/g, "I C I"],
  [/\bEY\b/g, "E Y"],
  [/\bKPIs\b/g, "K P Is"],
  [/\bKPI\b/g, "K P I"],
  [/\bAPIs\b/g, "A P Is"],
  [/\bAPI\b/g, "A P I"],
  [/\bAPI's\b/g, "A P I's"],
  [/\bSEO\b/g, "S E O"],
  [/\bSEM\b/g, "S E M"],
  [/\bSMS\b/g, "S M S"],
  [/\bNAP\b/g, "N A P"],
  [/\bDMs\b/g, "D Ms"],
  [/\bDM\b/g, "D M"],
  [/\bCIO\b/g, "C I O"],
  [/\bCFO\b/g, "C F O"],
  [/\bCEO\b/g, "C E O"],
  [/\bIT\b/g, "I T"],
  [/\bIDE\b/g, "I D E"],
  [/\bAI\b/g, "A I"],
  [/\bRAG\b/g, "rag"],
  [/\bSQL\b/g, "sequel"],
  [/\bUML\b/g, "U M L"],
  [/\bERD\b/g, "E R D"],
  [/\bBPMN\b/g, "B P M N"],
  [/\bPDF\b/g, "P D F"],
  [/\bFAQs\b/g, "F A Qs"],
  [/\bFAQ\b/g, "F A Q"],
  [/\bNGOs\b/g, "N G Os"],
  [/\bNGO\b/g, "N G O"],
  [/\bGDPR\b/g, "G D P R"],
  [/\bSOC 2\b/g, "sock two"],
  [/\bUP Manila\b/g, "U P Manila"],
  [/\bSSS\b/g, "S S S"],
  [/Pag-IBIG/g, "Pag-ibig"],
  [/\bHR\b/g, "H R"],
  [/\bLG\b/g, "L G"],
  [/\bUNIX\b/g, "Unix"],
  [/\bKPMG\b/g, "K P M G"],
  [/\bHANA\b/g, "Hana"],
  [/\bFrappe\b/g, "Frap"],
  [/\butang\b/gi, "oo-tahng"],
  [/\bkupit\b/g, "koo-pit"],
  [/\bPlantUML\b/g, "Plant U M L"],
  [/\bpgAdmin's\b/g, "P G admin's"],
  [/\bpgAdmin\b/g, "P G admin"],
  [/\bMySQL\b/g, "My sequel"],
  [/\bGitHub\b/g, "Git hub"],
  [/\bChickenSad\b/g, "Chicken Sad"],
  [/\bChickenJoy\b/g, "Chicken Joy"],
  [/\bVS\b|\bvs\b/g, "versus"],
  [/\s*→\s*/g, ", then "],
  [/\s*·\s*/g, ", "],
  [/\s&\s/g, " and "],
  [/(\d)×/g, "$1 times"],
  [/\s*×\s*/g, " times "],
  [/₱\s?([\d,.]+)M\b/g, "$1 million pesos"],
  [/₱\s?([\d,.]+)/g, "$1 pesos"],
  [/\$([\d,.]+)M\b/g, "$1 million dollars"],
  [/\$([\d,.]+)B\b/g, "$1 billion dollars"],
  [/\$([\d,.]+)K\b/g, "$1 thousand dollars"],
  [/~/g, "about "],
  [/[“”]/g, ""],
  [/CMSC 128\.2/g, "C M S C one twenty-eight point two"],
  [/\bSL\b/g, "S L"],
  [/\bBOMs\b/g, "B O Ms"],
  [/\bBOM\b/g, "B O M"],
  [/\bPOs\b/g, "P Os"],
  [/\bPO\b/g, "P O"],
  [/\bDB\b/g, "database"],
  [/\bRICEFW\b/g, "rice F W"],
  [/\bECC\b/g, "E C C"],
  [/\bPHP\b/g, "P H P"],
  [/\bQR\b/g, "Q R"],
  [/\bUSA\b/g, "U S A"],
  [/\bUS\b/g, "U S"],
  [/\bUK\b/g, "U K"],
  [/\bSERP\b/g, "serp"],
  [/go\/no-go/g, "go or no-go"],
  [/(\w)\/(\w)/g, "$1 or $2"],
];
const toSpeech = (t) => SAY.reduce((s, [re, rep]) => s.replace(re, rep), t);

// ---- Synthesize -----------------------------------------------------------------
fs.mkdirSync(AUDIO, { recursive: true });
const manifestPath = path.join(AUDIO, "manifest.js");
let manifest = {};
if (!FORCE && fs.existsSync(manifestPath)) {
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8").replace(/^window\.AUDIO_MANIFEST\s*=\s*/, "").replace(/;\s*$/, ""));
  } catch {}
}
const run = (cmd, a) => new Promise((res, rej) => execFile(cmd, a, (e, out) => (e ? rej(e) : res(out))));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tts-"));

async function synth(key, text) {
  const file = `${key}.m4a`;
  const out = path.join(AUDIO, file);
  const speech = toSpeech(text);
  const sig = H.hash(`${VOICE}|${RATE}|${speech}`); // regenerate when wording, voice or rate change
  if (!FORCE && manifest[key] && manifest[key].s === sig && fs.existsSync(out)) return;
  const txt = path.join(tmp, key + ".txt");
  const aiff = path.join(tmp, key + ".aiff");
  fs.writeFileSync(txt, speech);
  await run("say", ["-v", VOICE, "-r", RATE, "-f", txt, "-o", aiff]);
  await run("afconvert", ["-f", "m4af", "-d", "aac", aiff, out]);
  const info = await run("afinfo", [out]);
  const d = parseFloat((info.match(/estimated duration: ([\d.]+)/) || [0, 0])[1]);
  manifest[key] = { f: file, d: Math.round(d * 100) / 100, s: sig };
  fs.rmSync(txt);
  fs.rmSync(aiff);
}

if (args.includes("--dry")) {
  // Print what the voice will actually read, for proof-listening the pronunciation map
  for (const t of lines.values()) console.log(toSpeech(t) + "\n");
  process.exit(0);
}

(async () => {
  const todo = [...lines.entries()];
  console.log(`${todo.length} narration lines · voice ${VOICE} @ ${RATE} wpm`);
  let done = 0;
  const workers = Array.from({ length: Math.max(2, os.cpus().length - 1) }, async () => {
    while (todo.length) {
      const [k, t] = todo.shift();
      await synth(k, t);
      if (++done % 25 === 0) console.log(`  ${done}/${lines.size}`);
    }
  });
  await Promise.all(workers);
  // drop stale entries
  for (const k of Object.keys(manifest)) if (!lines.has(k)) delete manifest[k];
  for (const f of fs.readdirSync(AUDIO)) if (f.endsWith(".m4a") && !manifest[f.replace(".m4a", "")]) fs.rmSync(path.join(AUDIO, f));
  fs.writeFileSync(manifestPath, "window.AUDIO_MANIFEST = " + JSON.stringify(manifest) + ";\n");
  const total = Object.values(manifest).reduce((a, m) => a + m.d, 0);
  console.log(`Done. ${Object.keys(manifest).length} clips, ${(total / 60).toFixed(1)} minutes of narration.`);
  fs.rmSync(tmp, { recursive: true, force: true });
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
