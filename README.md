# Rock Paper Scissors

A browser-based **Rock Paper Scissors** game built as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum. Upgraded from an earlier console-only script to an interactive, event-driven web app.

🔗 **[Live Demo](https://yash259-code.github.io/odin-Rock-Paper-Scissors/)**

---

## How to Play

1. Open the **[Live Demo](https://yash259-code.github.io/odin-Rock-Paper-Scissors/)** (or open `index.html` locally in any browser).
2. Click **Rock**, **Paper**, or **Scissors** to play a round against the computer.
3. Watch the live scoreboard update at the top and the round-by-round breakdown appear below.
4. The first side to reach **5 wins** takes the match and locks the buttons. Refresh the page to start a new game.

## Features

- **First-to-5 Match Logic:** Tracks player and computer scores in real time and automatically ends the game once either side hits 5 points.
- **Detailed Round Log:** Displays both choices and the outcome for every round (e.g., `You win! paper beats rock`).
- **No-Scroll Multi-Column Layout:** Uses CSS Flexbox column wrapping (`flex-direction: column; flex-wrap: wrap`) so long matches flow into new columns instead of stretching the page vertically.
- **Randomized Computer Moves:** Generates unbiased choices (`rock`, `paper`, `scissors`) using `Math.random()`.

## Built With

- **HTML5** — Semantic page structure
- **CSS3** — Flexbox layout and spacing
- **JavaScript (ES6)** — Event listeners and DOM manipulation

