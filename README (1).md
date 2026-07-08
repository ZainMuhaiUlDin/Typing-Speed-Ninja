# Typing Speed Ninja ⌨️🥷

A minimal, dark-themed typing speed test built with vanilla HTML, CSS, and JavaScript. Type the given sentence as fast and accurately as possible while tracking your time, WPM, and accuracy in real time.

## Features

- **Live stats** — Time, Words Per Minute (WPM), and Accuracy update as you type.
- **Character-level feedback** — Correct letters turn green, incorrect letters turn red, and the current letter is highlighted.
- **Random sentences** — Click "New Sentence" to load a new random sentence to type.
- **Auto-lock on completion** — Input disables once you've finished typing the sentence.

## Project Structure

```
├── index.html      # Page structure
├── index.css       # Styling and theme
├── index.js        # Typing logic and stats calculation
└── README.md       # Project documentation
```

## How It Works

1. A random sentence loads and is split into individual `<span>` characters.
2. As you type in the input field, each typed character is compared against the target sentence:
   - ✅ Correct → green
   - ❌ Incorrect → red (underlined)
   - 🔲 Current position → highlighted
3. **WPM** is calculated as `(correct characters / 5) / minutes elapsed`.
4. **Accuracy** is calculated as `(correct characters / total typed characters) * 100`.
5. Clicking **New Sentence** resets all stats and loads a new sentence.

## Getting Started

No build tools or dependencies required.

1. Clone or download the project files.
2. Open `index.html` in your browser.
3. Start typing!

## Tech Stack

- HTML5
- CSS3 (Flexbox, custom properties)
- Vanilla JavaScript (no frameworks)

## Future Improvements

- Add a countdown/timed mode
- Track best scores using local storage
- Add difficulty levels (short/medium/long sentences)
- Mobile-responsive layout

## License

Free to use and modify for personal or educational purposes.
