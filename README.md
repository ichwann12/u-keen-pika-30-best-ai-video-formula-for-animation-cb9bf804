# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![Competition](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ichwann12/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ichwann12/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entry for the [make.fun bounty](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804): a compact, repeatable formula for AI animation video that another creator could rerun the next day — prompt template, workflow, tool chain and exact settings that lock one character, one sound and one look across every scene, applied scene by scene to *Milo the Orange Cat and the Rain Lantern*.

## How it runs

`main.ts` (Node 22, stdlib only) writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` — UTF-8 text under the 1000-character gate.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## The formula (LOCK-3)

- **Template:** `"[STYLE] [SHEET] in [SETTING], [ACTION], [CAMERA], [LIGHT], seed 4242, ref charsheet.png"` — same first line in every scene prompt; only ACTION and SETTING change.
- **Workflow:** character sheet → ref image (Midjourney `--seed 4242 --ar 9:16`) → video per scene (Kling/Veo 3 image-to-video, ref locked, seed 4242) → voice per character (ElevenLabs clone, fixed voice ID) → edit in CapCut, 24fps, 9:16.
- **Character lock:** identical sheet text + seed 4242 + same ref image every scene; reject any frame where Milo's eyes or scarf differ and regenerate.
- **Sound lock:** Milo = warm tenor voice `"milo-warm"`; rain loop −18dB, piano 60BPM C-major, same meow clip; final mix −14 LUFS.
- **Quality lock:** 9:16, 24fps, Pixar-style 3D, soft warm light, motion 5/10, no camera shake.
- **Milo, scene by scene:** S1 walk in rain, lantern unlit (rain + piano) · S2 lantern glows gold, rain turns to sparkles (chime swell) · S3 share the light under one umbrella with friends (chorus meow).
- **Handoff:** last frame of scene N is the first ref of scene N+1; seed, sheet, voice and palette never change.
