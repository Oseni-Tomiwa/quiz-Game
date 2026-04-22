# Quiz Game

A general knowledge multiple choice quiz built with vanilla HTML, CSS, and JavaScript.

## Features

- 10 questions across Science, Geography, History, Math, Nature, Language, and Pop Culture
- 15-second countdown timer per question with color warning (cyan → yellow → red)
- Instant answer feedback with correct answer reveal
- Results screen with score, grade, and per-question breakdown
- Dark theme matching the FocusTracker aesthetic

## Stack

- HTML + CSS + Vanilla JS (no dependencies, no build step)

## Running Locally

```bash
cd quiz-game
npx serve -p 3458 .
```

Then open `http://localhost:3458`.

## File Structure

```
quiz-game/
├── index.html   — markup and screen layout
├── style.css    — dark theme, animations, responsive grid
└── quiz.js      — game logic, timer, scoring, question bank
```

## Adding Questions

Edit the `QUESTIONS` array in `quiz.js`. Each entry follows this shape:

```js
{
  category: "Science",
  question: "Your question here?",
  options: ["A", "B", "C", "D"],
  answer: 2   // zero-based index of the correct option
}
```
