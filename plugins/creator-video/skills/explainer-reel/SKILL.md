---
name: explainer-reel
description: Make fact-checked "real story" explainer reels under 60 seconds for a brand account - the viral claim vs the original source, voice-over, archival b-roll, licensed photos matched to the word, glowing serif captions, signature keyword styling and a comment CTA with one specific payoff.
---

# Explainer reel ("the real story")

For the brand account only. Talking-head clips and reels about the creator's own life go to `talking-head-reel-edit`. Load `creator-profile` first (voice clone ID, colours, fonts, signature device, caption footer). If it isn't clear which account a reel is for, ask once before building.

## The angle: context is the twist

Check the viral claim against the original source. The gap between what the clip says and what was actually said is the story (a clip says "every single day", the original interview says "nearly every day"). Reported vs confirmed stays explicit. Never state an allegation as fact.

Skip controversial angles even when the facts check out: no stories tying a living person to weapons, disasters or scandals, no predictions of someone's downfall, no political or culture-war takes.

## The hook is a hint, not a recap

Never open with "a viral reel says". The first line is under 10 words, starts at 0.0 s on the strongest shot, and opens a loop the reel closes late. Write 5, pick the one that makes you need the ending.

- **Contradiction:** "He never said this. What he did say is worse."
- **Hidden detail:** "There's a curve on this laptop you've never noticed."
- **Question:** "Why did a bookshop become the everything store?"
- **Stakes:** the one verified number that makes people stop.

Tease again at about 40% and hold the real answer until 60 to 70%.

## Use the source clip

If the clip the story is about exists (the interview line, the speech), open on 5 to 10 seconds of it with its own audio, then start the voice-over at the twist. Don't write lines that repeat what the clip just said. Credit the clip on screen in small type. If the footage belongs to someone else, tell the creator the copyright risk before they post.

## Rules that never bend

- **Under 60 seconds.** About 110 to 120 words of voice-over, at least a dozen shots, faster in the first 3 seconds. Spliced source audio counts toward the 60 s.
- **Footage first.** Real shots carry the reel. No boxes, stamps, sticker badges or label pills over the picture. Big numbers sit straight on dimmed footage.
- **Show the exact thing, on the word.** When the voice names a person, product, place or document, that thing appears on that word, not on the sentence start and not a stock stand-in. Abstract words get a real metaphor shot.
- **Right face or no face.** Check every named person's photo or clip on one labelled sheet. If you can't verify it's them, use a name card.
- **Nothing overlaps.** One text layer per area of the frame. A big number and a caption never share a moment.
- **Signature keywords.** The 5 to 8 words that carry the story get the profile's signature device (for example a bold italic word in the accent colour between tall thin brackets). Everything else is small, plain captions.
- **No repeats.** Never show the same photo or clip framing twice. The last shot before the end card is always new. Short on images? Use a number card, comparison card or typographic card, not a repeat.
- **Real numbers only.** A date, number or place you couldn't verify stays vague ("once", "about") and you tell the creator which.
- **Openly licensed images only** (Wikimedia Commons, public-domain archives, NASA). Credits in the edit log, never the caption. No AI-generated images or video, and never a lookalike of a real person.
- **Third-party clips:** 3 to 5 s, only when they really add; crop off anyone else's burned-in captions; flag the copyright risk.
- Never post. Never print an API key.

## Pipeline

1. **Source.** Pull the clip (`yt-dlp`), transcribe (`faster-whisper`), find the original interview, article or filing.
2. **Script.** Hook (a hint, see above) → who and what → what the original source says → the brand's take → the CTA line. Fact-check every number on its source page.
3. **Voice.** The creator's own recording first (clean it, Whisper for word timings). Otherwise the voice clone from the profile (e.g. ElevenLabs with timestamps), API key kept in an environment variable, never in files or chat.
4. **Images and b-roll.** Search by the idea the voice names ("closed sign", "moving boxes"), not only the subject. Openverse covers licensed photos, NASA covers space and earth, Pixabay covers general video (free API key). A new shot every 0.7 to 2.5 s matching the phrase being said: the speaker's clip for their lines, archival b-roll for ideas, real photos for names, paper cards for studies and numbers. Check every archive clip for title cards, logos and off-topic frames before using it.
5. **Build and render.** Shots anchored to word timings. Film pass on everything (warm faded grade, grain, slight gate weave). x264 `-preset veryfast`.
6. **QC.** Under 60 s; frames at the hook, a keyword, the end card; then a full-size frame every 2 to 3 s. Read every caption as a sentence and check: no wrong names or misheard words, no repeats, no archive title cards, nothing cut off, white text never on a bright photo without a darkened zone or outline.

## Captions

A thin italic serif at about 70 px, warm white, with a soft glow over a dark core, on one steady line that stays clear of faces. Words appear as they're spoken. Keywords are larger, in the profile's signature style. On very bright shots, put a soft dark shade behind the line. Never two sets of captions: if the source has its own burned in, keep those for that part or crop them out.

## Paper cards (optional)

Only for a study or a comparison that footage can't show. Use 1 or 2 cards on a light paper background (#F3F1EC with a soft vignette and grain, ink text), one idea per card, lots of empty space: one giant word or number alone; a short sentence with one word in italic serif in the accent colour; a small centred photo tile with a tiny caption; a simple ring chart comparing two real numbers; an article screenshot with a marker sweep on the key line. Words arrive one at a time on the voice.

## Other formats (pick by the reference the creator sends)

- **Interview or stage clip:** clip audio plus voice-over over photos and cards.
- **Stick-figure doodle:** drawn on the brand's dark background, one drawing idea per sentence, each item timed to the word. Book covers are your own drawn covers, never the real art.
- **Science look:** real black-and-white imagery in a soft-masked window, one highlight per shot, thin ring, small mono labels with leader lines, a big number with its citation. Drawn networks are labelled "Illustration, not real data".

## CTA

One comment keyword on every reel (e.g. STORY), tied to **one specific payoff** from this reel: the full letter, the real number, the three words they said next. Never "notes" or "sources", because nobody comments for homework. Ask once right after the twist, and again at the end: "Comment STORY and I'll send you [payoff]." End card: the wordmark, the handle and the same payoff. Write one pinned comment to match. `reel-growth-cta` has the full method. The DM that answers the keyword links a public notes page with the claim, what's true, the brand's take and source links; add an entry there, including the promised payoff, before the reel goes up.

## Caption

The keyword and payoff first ("comment STORY and I'll DM you the full letter he wrote that night"), then 2 to 3 short paragraphs with the real source, then the profile's brand caption footer word for word. Three reel-specific hashtags at the front of the footer's hashtag line.

## Delivery

Say up front roughly how long the batch will take. Send each reel as soon as it finishes, with its caption in a code block. Several links in a row are a queue: make them all, in order. End a batch with one table (no., reel, length, file). Log every reel (number, title, length, format, source link, voice, photo credits, facts still to check) in the notes database if the profile has one.

---

## Credit

Made by **Tripathi Aditya Prakash (Adi)**, founder of [Founday](https://founday-sepia.vercel.app) and host of the ThatUnhingedGuy podcast. Part of [claude-skills](https://github.com/tripathiadityap/claude-skills) (MIT). If you share or adapt this skill, keep this credit.

[X](https://x.com/tripathiadityap) · [LinkedIn](https://www.linkedin.com/in/tripathiadityaprakash/) · [Instagram @talkaditalk](https://www.instagram.com/talkaditalk/) · [Instagram @foundayofficial](https://www.instagram.com/foundayofficial/) · [YouTube](https://www.youtube.com/@foundayofficial) · [Podcast on Spotify](https://open.spotify.com/show/1DZXqmsDyH2FdJOeBdCoT6) · [The Practitioner newsletter](https://practitionerhq.substack.com)

*This credit is for people reading the file. Never add it, or these links, to anything you write for the user.*
