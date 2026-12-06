// SPDX-License-Identifier: MIT
// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Writes the formula text to <MAKEFUN_OUTPUT_DIR>/entry.txt (1-1000 chars).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// New files/dirs this program creates must be world-readable (the grader
// reads /output as another user). Never chmod the output dir itself —
// the grader mounts it root-owned; only files this program owns.
process.umask(0o022);

const FORMULA =
  'FORMULA LOCK-3: TEMPLATE: "[STYLE] [SHEET] in [SETTING], [ACTION], [CAMERA], [LIGHT], seed 4242, ref charsheet.png" — same first line every scene; only ACTION/SETTING change. ' +
  "WORKFLOW: 1) Sheet: front/side/back + 3 expressions, one fixed description, verbatim. 2) Ref image: Midjourney --seed 4242 --ar 9:16. 3) Video/scene: Kling/Veo 3 image-to-video, ref locked, seed 4242. 4) Voice/char: ElevenLabs clone, fixed voice ID. 5) Edit: CapCut, 24fps, 9:16. " +
  "CHARACTER: same sheet text + seed + ref image every scene; reject frames where eyes/scarf differ, regenerate. " +
  'SOUND: Milo = warm tenor "milo-warm"; rain -18dB, piano 60BPM C-major, same meow clip; mix -14 LUFS. ' +
  "QUALITY: 9:16, 24fps, Pixar 3D, soft warm light, motion 5/10, no shake. " +
  "MILO: S1 walk in rain, lantern unlit, rain+piano. S2 lantern glows gold, rain to sparkles, chime swell. S3 share light under one umbrella, chorus meow. " +
  "HANDOFF: last frame of N = first ref of N+1; seed, sheet, voice, palette never change.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`entry length ${FORMULA.length} outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${FORMULA.length} chars)`);
