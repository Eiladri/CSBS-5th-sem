# Mission 9+ — Official Curriculum Mapping

Source: MAKAUT CSBS Semester V Syllabus (`sem520.pdf`, 2020–2021 onward)

## Summary

| Subject | Code | PDF Pages | Chapters | Lessons | Populated Videos | Pending Videos | Course File |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **CN** | `PCC-CSBS501` | 2–3 | 5 | 21 | 21 | 0 | `data/courses/CN.js` |
| **DB** | `PCC-CSBS502` | 6–7 | 6 | 28 | 10 | 18 | `data/courses/DB.js` |
| **SE** | `ESC(CSBS)501` | 4–5 | 7 | 34 | 0 | 34 | `data/courses/SE.js` |
| **ML** | `ESC(CSBS)502` | 10–11 | 7 | 30 | 0 | 30 | `data/courses/ML.js` |
| **BS** | `HSMC-CSBS501` | 8–9 | 7 | 21 | 0 | 21 | `data/courses/BS.js` |
| **ERP** | `PEC-CSBS501C` | 15–16 | 10 | 37 | 0 | 37 | `data/courses/ERP.js` |
| **CO** | `MC-CSBS501` | 17 | 5 | 20 | 0 | 20 | `data/courses/CO.js` |
| **Total** | — | — | **47** | **191** | **31** | **160** | — |

Note: For **ERP**, Chapters 6–10 are website navigation labels assigned to the five instructional blocks following official Unit 5.

## Incremental Content Population

Use **Creator Console → Course Studio** or `node tools/courses/import.cjs <file>.json --dry-run`:

```json
{
  "subject": "SE",
  "chapter": 2,
  "lesson": "2.3",
  "videoUrl": "https://www.youtube.com/watch?v=...",
  "segments": [
    {
      "title": "Segment title",
      "start": "00:05:00",
      "end": "00:12:30"
    }
  ]
}
```
