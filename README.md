# CodeAlpha_MusicPlayer

A multi-page music player built for **Task 4** of the CodeAlpha Frontend Development Internship.

## Description
This project is a music player that runs in the browser. Each song has its own page (`song1.html`, `song2.html`, `song3.html`). The player shows the song title, artist, cover and duration, and has play, pause, next and previous controls, a progress bar and a volume control. A playlist links all the songs together, and autoplay opens the next song when the current one ends.

## Features
- One song per page, three pages in total
- Play / pause, next / previous (these open the neighbouring page and wrap around)
- Song title, artist, cover image and duration display
- Progress bar with live current time (click or drag to seek)
- Volume control
- Playlist with the current song highlighted
- Autoplay: the next song page opens and plays when a song ends (can be switched off)
- Volume and autoplay settings are remembered between pages
- Keyboard shortcuts
- Responsive design for desktop and mobile

## Keyboard Shortcuts
| Key | Action |
|---|---|
| `Space` | Play / pause |
| `→` | Next song |
| `←` | Previous song |

## Technologies Used
- HTML5
- CSS3 (Flexbox, custom properties, media queries)
- JavaScript (HTML5 Audio API, `localStorage`)

## Project Structure
```
CodeAlpha_MusicPlayer/
├── index.html      (redirects to song1.html)
├── song1.html
├── song2.html
├── song3.html
├── style.css       (shared by all pages)
├── script.js       (shared by all pages)
├── README.md
├── music/
│   ├── song1.wav
│   ├── song2.wav
│   └── song3.wav
└── images/
    ├── cover1.jpg
    ├── cover2.jpg
    └── cover3.jpg
```

## How to Run
1. Download or clone this repository:
   ```
   git clone https://github.com/YOUR_USERNAME/CodeAlpha_MusicPlayer.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` with the **Live Server** extension (or double-click the file).

## How It Works
- Every page loads the same `script.js`. The `<body data-song="0">` attribute (0, 1 or 2) tells the script which song belongs to that page.
- The songs are stored in a `songs` array (title, artist, file, cover, page).
- A single `Audio` object plays the song. The player listens to these events:
  - `loadedmetadata` to show the duration
  - `timeupdate` to move the progress bar and update the current time
  - `ended` to open the next page when autoplay is on
- Next and previous navigate to the neighbouring page using `?play=1`, so the new page starts playing right away.

## Adding Your Own Songs
1. Put your audio files in the `music/` folder and your covers in `images/`.
2. Edit the `songs` array at the top of `script.js`.
3. Update the `<title>` and the "Song X of 3" label in each HTML page.

## Note on Autoplay
Some browsers block audio that starts on a newly opened page without a click. If this happens, the player shows "Press Play to start the song." This is browser behaviour, not a bug.

## Screenshots
Add your screenshots here:

![Music Player Screenshot](screenshot.png)

## Live Demo
[View the live project](https://YOUR_USERNAME.github.io/CodeAlpha_MusicPlayer/)

## Music Credits
Add the song title, artist, source and license for every song you use. Example:
- "Song Name" by Artist, from Pixabay Music (royalty-free)

## Author
**V Sai Kowshtub**
Frontend Development Intern, CodeAlpha
Student ID: CA/DF1/446761

## Acknowledgement
Created as part of the CodeAlpha Frontend Development Internship (1 December 2026 – 30 December 2026).
