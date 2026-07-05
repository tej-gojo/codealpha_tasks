# 🎵 Premium Music Player

A sleek, glassmorphic web-based music player with a bokeh-lit background, animated equalizer visualizer, and a dynamic playlist — built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

- **Glassmorphic UI** — frosted-glass player card with soft blur and glowing borders
- **Animated bokeh background** — drifting colored light orbs for ambient depth
- **Play / Pause / Next / Previous** controls
- **Shuffle** and **Repeat (loop)** modes
- **Progress bar** with click-to-seek and live time display
- **Volume slider** with dynamic icon (mute / low / high)
- **Animated equalizer bars** that bounce while a track plays
- **Smooth cover art & title/artist fade transitions** when switching songs
- **Dynamic playlist panel** ("Up Next") — click any track to play it instantly

## 📁 Project Structure

```
├── index.html                  # Main HTML structure
├── style.css                   # Glassmorphic styling, animations, responsive layout
├── script.js                   # Player logic (playback, playlist, controls)
├── raja_raja_kula.jpg          # Cover art — Raja Raja Kula
├── chenna.jpg                  # Cover art — Channa Mereya
├── eminem.jpg                  # Cover art — Without Me
├── Raja_Raja_Kula_-_Nota.mp3   # Audio track
├── Channa_Mereya.mp3           # Audio track
└── Without_me-Eminem.mp3       # Audio track
```

## 🎧 Included Tracks

| Title | Artist | Cover |
|---|---|---|
| Raja Raja Kula | Abhay Jodhpurkar | `raja_raja_kula.jpg` |
| Channa Mereya | Arijit Singh | `chenna.jpg` |
| Without Me | Eminem | `eminem.jpg` |

## 🚀 Getting Started

1. Keep all files (HTML, CSS, JS, images, and MP3s) in the **same folder**.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. No build step, server, or dependencies required — it runs entirely client-side.

> **Note:** Some browsers block audio autoplay until the user interacts with the page — this is expected behavior, just click Play once to start.

## ⚠️ Important: File Name Matching

The song data in `script.js` and the `src` attribute in `index.html` reference file names **exactly**. Since the uploaded files use underscores (e.g. `Raja_Raja_Kula_-_Nota.mp3`, `raja_raja_kula.jpg`) while the code currently references spaced names (e.g. `Raja Raja Kula - Nota.mp3`, `raja raja kula.jpg`), make sure the `src`/`cover` paths in `script.js` (and the `<img>` `src` in `index.html`) match your actual file names exactly, including case, spaces vs. underscores, and hyphens — otherwise the browser won't be able to load the audio or cover images.

## 🛠️ Built With

- **HTML5** — semantic structure & `<audio>` element
- **CSS3** — custom properties, glassmorphism, keyframe animations
- **JavaScript (ES6)** — DOM manipulation, event-driven audio control
- **Google Fonts** (Poppins)
- **Font Awesome 6** — icon set for controls

## 🎨 Customization

- **Colors/theme** — edit the CSS custom properties at the top of `style.css` (`:root`)
- **Add more songs** — add new objects to the `songs` array in `script.js`:
  ```js
  {
      title: "Song Title",
      artist: "Artist Name",
      src: "your-audio-file.mp3",
      cover: "your-cover-image.jpg"
  }
  ```
- **Visualizer bar count/speed** — adjust `.bar` elements in `index.html` and their animation delays in `style.css`

## 📄 License

This project is for personal/educational use. Audio and image assets are property of their respective owners/labels.