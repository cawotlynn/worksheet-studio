# Portfolio notes

## Demo video script (40 seconds)

Every step works in Demo Mode on the live site.

| Time | Action on screen | Camera / zoom | Caption |
| --- | --- | --- | --- |
| 0:00–0:04 | Welcome screen. The cursor glides from the headline to the starter cards, and each card straightens on hover. | Start at 130% on "Build a worksheet in seconds", then ease back to 100%. | Worksheets in seconds |
| 0:04–0:08 | Click **Choose your topics**. Primary 4 and Mathematics are already set. Click the **Fractions** chip, which turns pink. | Pan left to the form, then zoom to 170% on the chip as it is clicked. | Built for Malaysia's syllabus |
| 0:08–0:12 | Click **Bilingual (EN + 中文)**. | Slide down at 160% and centre the Language control. Hold for half a second after the click. | English, 中文, or bilingual |
| 0:12–0:16 | Click **Create worksheet**. The loading sheet appears, then the worksheet. | Zoom to 150% on the button. On the click, pull back to 100% as the sheet loads. | One click to create |
| 0:16–0:21 | Scroll slowly from the title to Question 1. | Zoom to 140% on the paper and follow the scroll. | Translated line by line |
| 0:21–0:25 | Scroll to the top and turn on **Show Answer Key**. Scroll to the first answer. | Zoom to 180% on the switch, then glide down to the answer box at 150%. | Answers and explanations included |
| 0:25–0:31 | Type **Make Q3 harder** in the refine bar and press Enter. Show the "Swapped question 3" message, then the new question. | Zoom to 170% on the bar while typing. Pan down to Question 3 on the result. | Refine it, undo anytime |
| 0:31–0:36 | Click **Save to Library**, then open **Library**. | Zoom to 160% on the button. Whip-pan up to the Library tab, then pull back to 100%. | Saved and searchable |
| 0:36–0:40 | Cut to the A4 PDF, then to a plain end card with the name and link. | Slow push from 100% to 108% on the PDF. Keep the end card still. | Print-ready for class |

### Recording tips

- Record at 1920 × 1080 or higher with a clean browser window: no bookmarks bar, other tabs or notifications.
- Before recording, save three or four worksheets so the Library looks full.
- Record each row as its own clip, with a one-second pause before and after every click. Trim the scrolling between beats.
- Keep zooms between 140% and 180%, moving for 0.4–0.6 seconds. Hold at least one second so people can read.
- Use straight cuts between beats, and only one whip-pan.
- Don't describe the demo as live AI. It shows prepared samples.

## Auto-zoom tools for Windows

Checked on 29 December 2026.

1. **[OpenScreen](https://github.com/getopenscreen/openscreen):** the best fit. A free, MIT-licensed desktop app with automatic and manual zooms. Use this repository, because the original `siddharthvaddem/openscreen` is archived.
2. **[Cursorful](https://cursorful.com/):** the quickest to set up. A Chrome and Edge extension that zooms in on clicks. The free plan has no watermark or time limit, but is for non-commercial use.
3. **[Recordly](https://github.com/webadderallorg/Recordly):** a desktop app that zooms in on clicks and smooths the cursor. Free for personal use.

### The same effect in CapCut

1. Put the recording on the timeline and move the playhead to about 0.3 seconds before a click.
2. Add keyframes for **Scale** and **Position**.
3. Move forward 0.5 seconds. Set Scale to 160% and move Position so the button is centred.
4. Open the keyframe graph between the two points and choose an **ease out** curve.
5. Hold for 1–2 seconds and add another pair of keyframes with the same values.
6. Move forward 0.5 seconds and return Scale to 100% and Position to 0.
7. Copy the finished keyframes to later clicks and adjust only Position.

Menu names can differ between versions. CapCut has guides to [keyframes](https://www.capcut.com/resource/how-to-add-keyframes-in-capcut) and [easing](https://www.capcut.com/resource/how-to-use-ease-out-in-capcut-keyframes).

## GitHub "About"

**Description**

```
Printable KSSR/KSSM worksheets for Malaysian tutors, in English, 中文 or both, with answer keys. Built with React, TypeScript, Gemini and Supabase.
```

**Topics**

```
react typescript vite tailwindcss supabase vercel gemini-api zod education worksheet-generator bilingual malaysia
```

## Portfolio card

> Worksheet Studio helps Malaysian tutors create printable worksheets and answer keys in English, Chinese or both, using topics from Primary 1 to Form 5. I built it with React, TypeScript, Supabase and Vercel, with schema-checked Gemini generation and a private library protected by row level security.
