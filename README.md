# Chalkboard JS Quiz

A simple, dependency-free quiz app built with vanilla HTML, CSS, and JavaScript — styled like a chalkboard, with a handwritten-font headline, animated progress dots, and a results screen that reviews every answer.

Built as a learning project to practice core JavaScript: array/object data structures, DOM manipulation, event listeners, closures, and array iteration methods.

## Features

- 9 multiple-choice JavaScript questions, stored as an array of objects
- Dynamically rendered questions and options — nothing is hardcoded in the HTML
- Answers stored by index (not pushed), so changing your pick on a question overwrites it cleanly
- Score calculated by comparing two parallel arrays (`questions` and `answers`) at the end
- A results screen showing total score plus a per-question review (your answer vs. the correct one)
- Fully responsive, with hover/focus states and entrance animations on each new question

## Tech stack

- HTML5
- CSS3 (custom properties, flexbox, media queries, keyframe animations)
- Vanilla JavaScript (ES6+) — no frameworks, no build step

## How to run it

No installation needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Open `index.html` in your browser (double-click it, or use a tool like VS Code's "Live Server" extension).

## Project structure

```
.
├── index.html      # Page structure and placeholders for question/options
├── style.css       # Chalkboard theme, layout, responsiveness, animations
└── script.js       # Quiz logic: data, state, rendering, scoring
```

## How it works (high level)

1. **Data** — a fixed array of question objects (`question`, `options`, `answer`).
2. **State** — `currentIndex` (which question is showing) and `answers` (the user's picks, one slot per question).
3. **Render** — `showQuestions()` reads `questions[currentIndex]` and builds the question text and option buttons in the DOM.
4. **Interaction** — clicking an option overwrites `answers[currentIndex]` and highlights the chosen button.
5. **Scoring** — once the last question is answered, `showScore()` loops through `questions` and `answers` together, counting matches.
6. **Review** — the results screen lists every question alongside what was picked and what was correct.

## What I practiced building this

- Structuring data as an array of objects
- `document.createElement`, `textContent`, and `appendChild` for dynamic rendering
- Closures (each option button "remembers" its own option text)
- The difference between `push()` and assigning by index
- `forEach` vs `.map()` — picking the right tool for the job
- Basic state management without a framework

## License

Free to use for learning purposes.
