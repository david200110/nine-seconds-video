# Generation notes — "Nine seconds before the deadline"

Bounty: `post-x-nine-seconds-before-the-20261129-0600`, $100 total, 50 places
(1st $20). Deadline Tue 1 Dec 2026 13:00 WIB. make.fun account @david200110,
X account @davidregis2001 (David posts the video himself; the agent never
posts to X and never asks for a password). Play code for this bounty:
`makefun-bilberry-stadium-dipper`. Referral code: `y9yfde7e`
(https://make.fun/r/y9yfde7e).

## Creative decisions (and why)

- **Hook first, stakes first.** The first two seconds are "9 SECONDS LEFT /
  $100 ON THE LINE" in the biggest type in the video. On X the first two
  seconds decide whether anyone stays, and the money is the reason to care.
- **A real countdown, not a montage.** One giant number ticks 10 → 0 over
  13.5 seconds while a leaderboard shuffles underneath it. The countdown is
  the subject of the bounty ("the final seconds before a contest closes"),
  so it is the whole middle of the video instead of a decoration.
- **Entries landing, visibly.** Green "+1 ENTRY" flashes at 4.0s, 7.5s and
  10.0s, and the leaderboard rows reshuffle at 5s, 9s and 12.5s, so the
  board feels alive rather than static.
- **One dramatised last entry.** At 12.5s — three seconds before the lock —
  a pink "LAST ENTRY +1" flash announces a flight-game entry that jumps to
  #1 as @sky-flier (9,560). This is a dramatisation, not a real entry: the
  handles on the board (@nova-fox, @pixel-wren, @quiet-lynx, @turbo-otter,
  @sky-flier) are invented for the video. The stake is stated plainly on
  screen twice: "$100 across 50 places — 1st wins $20".
- **A hard lock.** At 0 the counter turns magenta and a LOCKED stamp lands.
  No fade-out, no ambiguity: the contest is closed.
- **Dark ink + make.fun magenta.** Background #14101a with magenta
  #c41c83 accents matches the make.fun brand and makes the white type pop
  on a phone screen. The make.fun brand badge runs top-left from frame 0
  until the end card, per the press guide.
- **Synthesised audio.** A short 880 Hz tick on every countdown step and a
  low 55 Hz boom at the lock, generated with ffmpeg's aevalsrc — no
  downloaded sound, and the tick reinforces the countdown rhythm.
- **End card exactly as supplied.** The 9:16 transparent card is laid over
  the last 2.5 seconds, never redrawn, recoloured, cropped or cut, with the
  referral code typed into its field per the press guide's recipe.

## Layout fixes found by looking at the frames

1. First render: the "LAST ENTRY +1" flash (y 520) sat on top of the big
   "2" and its subtext was struck through by the digit. Fixed by moving the
   flash to y 150 (above the label) and the subtext to y 920 (below the
   number).
2. First composite: the brand badge (x 120, y 272, 330×128) covered the
   "SECONDS TO LOCK" label, which read "...NDS TO LOCK". Fixed by moving
   the label to y 430 (below the badge) and the number to y 520, the
   subtext to y 920, and the LOCKED stamp to y 930. Re-rendered and
   re-checked: all frames clean.

## Assets fetched in this session (all into /tmp/nine-sec-scratch, NOT the repo)

- Press manifest: `curl -sS https://make.fun/press/manifest.json`
  Guide: `curl -sS https://make.fun/press/llms.txt` (27,071 bytes)
- End card 9:16: https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm
  768,936 bytes, VP9 with alpha, 1080×1920, 60 fps, 2.5 s
  sha256: 286b76c671fa3bf3b1580a7c71675d7b7e502f4fb374b56d30f1104044808cd1
- Brand badge 9:16: https://make.fun/press/brand-badge/9x16/makefun-badge-9x16.png
  22,841 bytes
  sha256: 5633c94aeb8773339950f41b9299586f0b5a13594b3076a0c50e8ab0541e9772
- Code font: JetBrains Mono Bold, downloaded from
  https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/ttf/JetBrainsMono-Bold.ttf
  (274,096 bytes, valid TrueType). Used only for the referral code in the
  end-card field, at 62 px in ink #191419, from x 210 centred on y 1271,
  with the caret first covered white (x 208, y 1230, 9×82) — exactly the
  press guide's numbers (field x 153 y 1174 774×194; rest 1.433 s).
- On-screen text font: DejaVu Sans Bold / DejaVu Sans Mono Bold, already
  installed on the machine (/usr/share/fonts/truetype/dejavu/).

Badge check (2026-11-30 ~17:34 UTC): the main badge
`https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg`
returns 200 + SVG. The rank and reward badges
(`.../rank.svg`, `.../reward.svg`) returned 404 "not found" at build time —
presumably because no entry/rank exists yet for this bounty; all three
live badge lines are still in README.md from the first draft, as required.

## Commands run (in this session)

Environment: node v24.22.1, ffmpeg 8.1.2 (drawtext/libfreetype and the
libvpx-vp9 decoder both present), work dir ~/workspace/makefun/nine-seconds-work/,
scratch dir /tmp/nine-sec-scratch/.

1. Clip render — a Python script in scratch (`build_clip.py`) builds the
   ffmpeg filter_complex (colour background, drawbox strips, drawtext hook /
   countdown / leaderboard / flashes / LOCKED stamp) and runs:
   `ffmpeg -y -filter_complex <generated> -t 18 -an -c:v libx264
   -pix_fmt yuv420p -crf 18 -r 30 clip.mp4`
   Result: 18.000 s, 1080×1920, h264, 301,507 bytes.
2. Audio — `ffmpeg -y -v error -f lavfi -i
   "aevalsrc=sin(2*PI*880*t)*lt(mod(t-2\,1.227)\,0.07)+sin(2*PI*55*t)*exp(-2.5*(t-15))*gt(t\,15):s=44100:d=18"
   -c:a aac -b:a 128k audio.m4a` (ticks each countdown step + boom at the lock).
3. Final composite — the press guide's ffmpeg recipe, with the badge added
   and audio.m4a as input 3 (clip has no audio track of its own):
   `D=18.000000; T=15.5; ffmpeg -y -v error -i clip.mp4 -c:v libvpx-vp9 -i
   card-9x16.webm -i badge-9x16.png -i audio.m4a -filter_complex
   "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=60,
   tpad=stop_mode=clone:stop_duration=0[base];[base][2:v]overlay=enable='lt(t,15.5)',
   format=yuva420p,split[clip][soft];[soft]gblur=sigma=28,eq=saturation=0.35,
   fade=t=in:st=15.5:d=0.8:alpha=1[soft];[clip][soft]overlay[bg];
   [1:v]format=yuva420p,setpts=PTS-STARTPTS+15.5/TB[card];[bg][card]overlay=eof_action=pass,
   drawbox=x=208:y=1230:w=9:h=82:color=white:t=fill:enable='gte(t,16.933)',
   drawtext=fontfile=JetBrainsMono-Bold.ttf:text=y9yfde7e:fontsize=62:
   fontcolor=0x191419:x=210:y=1271-(ascent-descent)/2:enable='gte(t,16.933)'[v]"
   -map '[v]' -map '3:a' -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac
   -movflags +faststart nine-seconds.mp4`
4. Frame checks — `ffmpeg -i nine-seconds.mp4 -frames:v 1 first.png`,
   `-ss 8` mid frame, `-ss 13` last-entry frame, `-ss 15.2` LOCKED frame,
   `-sseof -0.1` last frame; each read back as an image (see Verification).
5. Entrypoint check —
   `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
   run twice; `cmp out/POST.json POST.json` both times.

## Verification results

- ffprobe of nine-seconds.mp4: duration 18.018005 s, 1080×1920, video
  h264 (60 fps), audio aac. Size 909,065 bytes.
  sha256: 12b369265324b9e3f1f2d0a1d374b0147291cd586b7c63ff9277eff0cc58ecb3
- First frame: make.fun badge top-left, "9 SECONDS LEFT / $100 ON THE
  LINE" legible, no overlap. PASS.
- Mid frame (8 s): badge clear of the "SECONDS TO LOCK" label, big "6",
  "+1 ENTRY" flash, leaderboard rows legible. PASS.
- Last-entry frame (13 s): "LAST ENTRY +1", "2", "a flight game — 3s
  before the lock", @sky-flier NEW at #1 — all legible, no overlap. PASS.
- LOCKED frame (15.2 s): magenta "0" and LOCKED stamp, no overlap. PASS.
- Last frame: magenta end card with mark + wordmark, "Use my referral
  code", white field carrying "y9yfde7e" in ink left of the copy button,
  no badge. PASS.
- main.ts: two runs, both exit 0, out/POST.json byte-identical to
  POST.json both times (determinism confirmed).
- Repo file list: exactly main.ts, POST.json, README.md, LICENSE,
  nine-seconds.mp4, NOTES.md. No scratch, font, card or badge files in
  the repo (all of those live in /tmp/nine-sec-scratch/).

## Status

POST.json currently holds a placeholder URL
(`https://x.com/davidregis2001/status/0000000000000000000`). The real
post URL will replace it in this same session after David posts the video
on X, then main.ts will be re-run and re-verified.

## Draft post text (verbatim — David copy-pastes this when posting)

"9 seconds to go. $100 across 50 places. One last entry lands — and the leaderboard LOCKS. ⏳

Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

makefun-bilberry-stadium-dipper

What's the closest you've ever cut a deadline?"
