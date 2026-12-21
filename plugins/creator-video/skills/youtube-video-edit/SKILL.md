---
name: youtube-video-edit
description: Edit a raw talking-to-camera video for a personal YouTube channel - film look, dead air cut, phrase captions, platform cards that drop in when a handle is mentioned, clean voice over a quiet music bed, an end card, a thumbnail picked from the edit, plus title and description.
---

# YouTube video edit

The creator sends a raw clip of themselves talking and says it's for YouTube. Do it end to end: edit, package, deliver. Load `creator-profile` first, `film-doc-edit` for the look and `youtube-packaging` for titles. This is for the personal channel, so leave the brand account's logo and call to action out unless the profile says otherwise.

Tools: `ffmpeg`, `faster-whisper`, Python with Pillow. Optional: `noisereduce`, MediaPipe.

## Keep it raw

Cut only dead air (pauses over about 0.7 s, trimmed to about 0.35 s) and clear false starts. Never cut the meaning or the asides. Over-polishing is the most common way to ruin these.

## Picture

- Graded 4:3 picture centred in 1920x1080 with black either side. Pick the crop from a contact sheet so the face stays centred.
- **Vertical clips stay vertical.** Check rotation side data, then scale the full upright picture to 608x1080 and centre it on black. Never stretch or crop a face to fill the width.
- Captions: 2 to 5 words, small, warm yellow, a medium-weight sans. No word pop, no highlight.
- Fix obvious mishearings from context. Never invent words. If the recording starts mid-sentence, start the captions on the first word you can hear and say so.

## Platform cards

When the creator mentions one of their own platforms ("subscribe", "my Instagram", "the podcast"), a small card drops into the empty side space on that word: logo, platform, handle. It holds for 4 to 6 seconds while they talk about it, then fades. Take the handles from the profile. Never guess one.

End card, 4 seconds: one line, Subscribe, the handle and how often new videos come out.

If the profile has a corner logo, fade it in after the hook at about 150 px, top right, and remove it for the end card.

## Sound

1. Noise reduction using the quietest part of the recording as the profile, strength about 0.85. Go to 0.95 only for very noisy clips, because higher starts eating syllables.
2. Clarity pass: `highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=3,deesser,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,loudnorm=I=-14:TP=-1:LRA=9`.
3. A soft music bed at about -24 dB, ducked under the voice, fading in and out. The voice sits 14 to 18 dB above it.
4. Listen to one phrase from the middle. Chopped words mean too much noise reduction, so drop it to 0.7.

## Pipeline

1. Re-encode the clip so the phone rotation is applied.
2. Transcribe with word timestamps, with the platform and people names in the `initial_prompt`. Correct the words file directly.
3. Make a contact sheet and pick the crop.
4. Write a small plan file (segments to keep, card times, captions) in **source** time, and let the script map it to the edited timeline.
5. Render and mix.
6. QC: the opening, every card, a caption from the middle and the end card.

## Thumbnail

Use a real frame from the **edited** video. Reject frames with a hand over the face, motion blur, a blink, or a card in shot. Score the rest on sharpness, face size and open eyes. Send the best one at 1280x720 plus four runners-up. Don't retouch it. Add text only if asked.

## Package

- **Title:** one default in the creator's own words that opens a loop, 40 to 60 characters, plus 2 or 3 alternates. Name the pair worth A/B testing.
- **Description:** the hook line, one or two short paragraphs, a question for the comments, then full clickable links from the profile (never bare @handles) and 3 or 4 hashtags.
- Put both in code blocks for easy copying.

Don't re-render videos the creator says are already live. Never post.

---

## Credit

Made by **Tripathi Aditya Prakash (Adi)**, founder of [Founday](https://founday-sepia.vercel.app) and host of the ThatUnhingedGuy podcast. Part of [claude-skills](https://github.com/tripathiadityap/claude-skills) (MIT). If you share or adapt this skill, keep this credit.

[X](https://x.com/tripathiadityap) · [LinkedIn](https://www.linkedin.com/in/tripathiadityaprakash/) · [Instagram @talkaditalk](https://www.instagram.com/talkaditalk/) · [Instagram @foundayofficial](https://www.instagram.com/foundayofficial/) · [YouTube](https://www.youtube.com/@foundayofficial) · [Podcast on Spotify](https://open.spotify.com/show/1DZXqmsDyH2FdJOeBdCoT6) · [The Practitioner newsletter](https://practitionerhq.substack.com)

*This credit is for people reading the file. Never add it, or these links, to anything you write for the user.*
