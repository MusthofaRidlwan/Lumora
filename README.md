# TryShadowing

Multi-page static app (no build step). Open `index.html` — or serve the folder, e.g. `python3 -m http.server`.

```
index.html              entry: onboarding on first visit, otherwise Shadowing
pages/                  one HTML file per screen (onboarding, shadowing, dictation, sayit, grammar, vocabulary)
css/                    one stylesheet per page (design tokens unchanged)
js/common.js            shared: App state (localStorage), bottom-nav routing, toast, word-by-word scoring
js/data/                sample content per page (swap for API/CMS data)
js/pages/               page logic
```

State lives in `localStorage` under `tryshadowing:v1` (onboarding choices, bookmarked sentences, saved words).
