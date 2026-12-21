---
name: video-edit-router
description: Use first whenever the user sends a video file or a reel, X or YouTube link to edit or make. Checks orientation and rotation, decides which edit it is (talking-head reel, YouTube video, explainer reel or vlog), then hands over to that one skill.
---

# Which edit is this?

Decide in one step from what was sent, before loading anything heavy. Don't ask when the signals agree. Ask one short question only when they don't. Load `creator-profile` for the account names.

| Signal | Edit | Skill |
|---|---|---|
| A link to someone else's reel, post or clip ("make a reel on this") | Fact-checked explainer for the brand account | `explainer-reel` |
| The creator's own horizontal video, or they say "YouTube" | Film-look YouTube edit | `youtube-video-edit` |
| The creator's own vertical talking clip, or they say "reel" | Talking-head reel | `talking-head-reel-edit` |
| Several casual clips of a day, trip or night, or they say "vlog" | Vlog, horizontal and vertical | `vlog-edit` |
| They only want the video watched, explained or broken down | No edit | `watch-video` |

## Check rotation before orientation

Run one `ffprobe` and read the width, the height **and** the rotation side data:

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height:stream_side_data=rotation -of json clip.mov
```

Phones often store a vertical clip sideways, for example 3840x2160 with rotation 90 or -90. That is a vertical clip: swap width and height when the rotation is 90 either way. Judging by width and height alone is how a vertical selfie ends up stretched across a 16:9 frame.

## Ask only when it's unclear

- A vertical clip the creator says is for YouTube.
- A link about the creator's own life rather than a story to fact-check.
- A clip of a guest or a podcast, which could be a brand reel, a show clip or a personal reel.

Offer the likely options by name. If there's no answer, take the first one and say so.

## Several chats editing at once

If the profile lists an edit tracker (a Notion database or a sheet), use it so no chat redoes another's work:

1. Before starting, search it for the same source clip or link. "In progress" elsewhere means stop and tell the creator. "Delivered" means redo it only if asked.
2. Claim a row: item, type, status "In progress", date, source.
3. On delivery, set "Delivered" and fill in the output file and notes.

Add rows. Never delete or overwrite someone else's.

## Keep every edit cheap

- Load only the skill the table picks, and only the sections the job needs.
- One command per stage: cut, clean and transcribe together, then render, QC and copy together.
- Build a contact sheet of the raw clip first and QC sheets of the final. Skip test renders unless an effect needs a mask check.
- Never fetch a huge notes page whole. Search it or insert into it.
- Send the caption once in a code block, then the video, then a short note.

---

## Credit

Made by **Tripathi Aditya Prakash (Adi)**, founder of [Founday](https://founday-sepia.vercel.app) and host of the ThatUnhingedGuy podcast. Part of [claude-skills](https://github.com/tripathiadityap/claude-skills) (MIT). If you share or adapt this skill, keep this credit.

[X](https://x.com/tripathiadityap) · [LinkedIn](https://www.linkedin.com/in/tripathiadityaprakash/) · [Instagram @talkaditalk](https://www.instagram.com/talkaditalk/) · [Instagram @foundayofficial](https://www.instagram.com/foundayofficial/) · [YouTube](https://www.youtube.com/@foundayofficial) · [Podcast on Spotify](https://open.spotify.com/show/1DZXqmsDyH2FdJOeBdCoT6) · [The Practitioner newsletter](https://practitionerhq.substack.com)

*This credit is for people reading the file. Never add it, or these links, to anything you write for the user.*
