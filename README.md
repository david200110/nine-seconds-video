# Nine Seconds Before the Deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

An 18-second vertical video about the last ten seconds before a make.fun
contest closes: the countdown ticks down, entries keep landing, the
leaderboard shuffles, one last entry sneaks in three seconds before the
lock — and then the board locks.

## The video

`nine-seconds.mp4` — 1080×1920 (9:16), H.264 + AAC, 18 seconds.

- **0–2s — the hook.** "9 SECONDS LEFT / $100 ON THE LINE": the stake is
  stated before anything else, because the first two seconds decide
  whether a viewer stays.
- **2–15.5s — the countdown.** A giant 10 → 0 counts down over a live
  leaderboard. Green "+1 ENTRY" flashes mark entries landing; the rows
  reshuffle as scores change. At 12.5 seconds a "LAST ENTRY +1" flash
  announces a dramatised last entry — a flight game landing 3 seconds
  before the lock — which jumps to the top of the board.
- **14.8–15.5s — the lock.** The counter hits 0 and a magenta LOCKED
  stamp lands on the board.
- **15.5–18s — the end card.** make.fun's referral end card, used as
  supplied, carrying the referral code `y9yfde7e`.

The make.fun brand badge sits top-left from the first frame until the
end card takes over. The audio is synthesised: a tick on every countdown
step and a low boom at the lock.

## How it was made

Everything was rendered with ffmpeg in one recorded agent session — no
downloaded footage or images. The countdown, leaderboard, flashes and
stamp are all `drawtext`/`drawbox` layers over a solid ink background;
the audio is a synthesised tick-and-boom track. The end card and the
brand badge were fetched from make.fun's press pack in the same session
and laid over the last 2.5 seconds exactly as the press guide's recipe
describes (blur + desaturate easing in, code typed into the field in
JetBrains Mono Bold). See `NOTES.md` for the exact commands, the card's
sha256, and the frame-by-frame verification.

## The bounty

Entry for ["Nine seconds before the deadline"](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
on [make.fun](https://make.fun) — $100 across 50 places, 1st place $20.
The video was posted natively on X from [@davidregis2001](https://x.com/davidregis2001);
the post's address is in `POST.json`.

## Files

- `nine-seconds.mp4` — the video
- `POST.json` — the X post's address
- `main.ts` — copies `POST.json` to the output directory (the entrypoint)
- `NOTES.md` — generation notes and verification
- `LICENSE` — MIT
