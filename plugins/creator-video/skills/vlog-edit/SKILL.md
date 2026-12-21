---
name: vlog-edit
description: Edit day-in-the-life, trip, college, launch-day or night-out footage into a vlog, delivering a horizontal YouTube cut and a vertical reel cut. Two looks, flash-lit night mode and cinematic founder-day mode, with a ready LUT, timestamps, title card and voice-first sound mix.
---

# Vlog edit

For several casual clips of a day, a trip, friends, places or a launch. Load `creator-profile` first (handle, fonts, corner logo). Deliver **both** a 16:9 cut and a 9:16 cut unless the creator asks for one.

Tools: `ffmpeg`, `faster-whisper`, Python with numpy and Pillow.

## Pick the look

Mixing is fine: founder mode by day, night mode after dark.

### Night mode: friends, trips, campus, nights out

- Crushed, near-black shadows with a faint warm tint, never milky.
- Warm orange skin. Cream highlights instead of pure white.
- Slightly raised saturation and contrast, phone-flash halation, fine grain.

Build the LUT once:

```python
import numpy as np
def grade_night(rgb):  # rgb: float array, 0..1, last axis = channels
    w = np.array([.2126, .7152, .0722])
    l = rgb @ w
    x = (l[..., None] + (rgb - l[..., None]) * 1.06).clip(0, 1)
    x = np.clip((x - .035) / .965, 0, 1) ** 1.08
    l = x @ w
    mid = np.clip(1 - abs(l - .45) * 2.6, 0, 1)[..., None]
    hi = np.clip((l - .55) / .45, 0, 1)[..., None]
    sh = np.clip((.18 - l) / .18, 0, 1)[..., None]
    x = x + mid * np.array([.045, .005, -.04])
    x = x + hi * (np.array([1, .9, .74]) - x) * .45
    x = x + sh * np.array([.012, .004, -.006])
    return x.clip(0, 1)
```

Sample it into a 33-point `.cube` (red changes fastest), then:

```
lut3d=night.cube,gblur=sigma=0.6,split[a][b];[b]curves=all='0/0 0.6/0 1/1',gblur=sigma=18[g];[a][g]blend=all_mode=screen:all_opacity=0.32,noise=alls=9:allf=t
```

### Founder-day mode: work, building, launches, meetings

- Cooler and quieter. Shadows lifted slightly towards teal, neutral to warm mids, saturation about 0.85, soft contrast, fine grain, no heavy glow.
- Starting point: `eq=contrast=0.94:saturation=0.85:gamma=1.02,colorbalance=rs=-0.03:bs=0.04:rm=0.02:bm=-0.02:rh=0.01:bh=-0.01,noise=alls=6:allf=t`. Check one frame, then adjust.
- Small clean widgets drawn by you: a time readout, a calendar of the day's real events, an app dock of the tools they actually use. Each one slides in softly, sits off the face and holds for 2 to 4 seconds. Use what the creator tells you. Never invent a meeting, a notification or an app screen.
- Shots: low angles, walking shots, laptop and phone cutaways, the city between talking pieces.
- Arc: a time stamp, the goal of the day, the work, a setback, the payoff, one reflective line at night.

## Type

- **Asides and timestamps:** small soft-yellow monospace, lowercase, beside the subject, two short lines at most ("10:15pm / idk what-"). Space Mono works well.
- **Title card:** a heavy, wide italic with a hard black shadow. Shrink it to fit the frame width minus 80 px.
- **Subtitles:** only when someone talks to camera. Small, near the bottom third, no boxes.
- **Handle:** a tiny icon and the @handle bottom-left through most of the video.
- **Corner logo** (only if the profile has one): about 150 px, top right, from the title card to the end. It must never cover a face or text.

## Editing

- Fast and casual. Jump-cut every pause, keep the laughs and the chaos. B-roll 1 to 3 seconds, talking longer.
- Open cold on the best moment, then the title card (1.5 to 2.5 s), then the day in order.
- A timestamp at each new place or time.
- End on a quiet moment and the handle. No long outro.

## Sound: the voice wins

1. Denoise the voice (stronger outdoors), then a clarity pass: `highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=3,deesser,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,loudnorm=I=-14:TP=-1:LRA=9`.
2. Keep natural sound in. Music sits underneath at about -24 dB, ducked: `sidechaincompress=threshold=0.02:ratio=10:attack=20:release=600`.
3. The voice should sit 14 to 18 dB above the music. If they compete, lower the music, never the voice.

Use music the creator has the rights to, and say so when a track could get the video muted or claimed.

## Formats

- **Horizontal:** 1920x1080 with a 2.35:1 letterbox (picture 1920x818). Vertical clips go centred and unstretched with black either side.
- **Vertical:** 1080x1920, no letterbox. Crop horizontal clips around the faces, or show them as a 16:9 band on black. Keep text between y 250 and 1450. Aim for under a minute.
- Check rotation side data on phone clips first. Never stretch a face.

## Deliver

The caption in a code block, then both videos, then a natural frame from the finished horizontal cut as the thumbnail. Package the YouTube cut with `youtube-packaging`. Never post.

---

## Credit

Made by **Tripathi Aditya Prakash (Adi)**, founder of [Founday](https://founday-sepia.vercel.app) and host of the ThatUnhingedGuy podcast. Part of [claude-skills](https://github.com/tripathiadityap/claude-skills) (MIT). If you share or adapt this skill, keep this credit.

[X](https://x.com/tripathiadityap) · [LinkedIn](https://www.linkedin.com/in/tripathiadityaprakash/) · [Instagram @talkaditalk](https://www.instagram.com/talkaditalk/) · [Instagram @foundayofficial](https://www.instagram.com/foundayofficial/) · [YouTube](https://www.youtube.com/@foundayofficial) · [Podcast on Spotify](https://open.spotify.com/show/1DZXqmsDyH2FdJOeBdCoT6) · [The Practitioner newsletter](https://practitionerhq.substack.com)

*This credit is for people reading the file. Never add it, or these links, to anything you write for the user.*
