# Rock, Paper, Scissors — Frontend Mentor Challenge

A responsive Rock, Paper, Scissors web app built with HTML, Tailwind CSS, and Vanilla JavaScript.

- **Live Demo:** [usmanrockpaperscissorgame.netlify.app](https://usmanrockpaperscissorgame.netlify.app/)

## Features

- **Gameplay & Scoring:** Win (`+1`), lose (`-1`), draw (`0`), default score of `12`, and a `0` score floor.
- **Persistent Score:** Saves score in `localStorage` (`fm_rps_score_v1`).
- **Battle Flow:** House placeholder, timed reveal, winner halo, and `PLAY AGAIN` reset.
- **Responsive Layout:** Compact triangle pick view, mobile 2-column battle row with result/action below, and a 3-column desktop battle view.
- **Accessible Rules Modal:** Native `<dialog>` with backdrop dismiss, close controls, and background `inert` locking.

## Tech Stack

- HTML5
- Tailwind CSS
- Vanilla JavaScript (ES6+)

## Local Setup

1. Clone the repository.
2. Install dependencies (if using Tailwind CLI):
   ```bash
   npm install