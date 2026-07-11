# Lords-of-Midnight-MMORPG

based on the classic 1980s strategy game, the MMORPG lets you play in a procedurally-generated Icemark, recruiting Lords and conquering castles. 

unlike the ZX Spectrum original, you play only one Lord. you get one turn per actual terrestrial day, and can move, recruit and attack. 

## Technical stack

HTML/JavaScript/React application. 

## Version 1

simply create a user interface that allows you to look around the landscape. 

start with a pre-generated map based on the original map: start at a tower.

## Running locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

### Controls

- Arrow keys or on-screen buttons: turn left/right, move forward/back
- Click/tap the landscape canvas: top to move forward, bottom to move back, sides to turn

You begin at the Tower of the Moon in the Forest of Shadows, looking southeast across the Icemark.

## Live demo

After GitHub Pages is enabled (see below), the app is published at:

https://alasdairking.github.io/Lords-of-Midnight-MMORPG/

## GitHub Pages setup

Pushes to `main` deploy automatically via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

**One-time repo settings (required):**

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Merge the deploy workflow to `main` (or push these changes directly). The first successful workflow run publishes the site.

To deploy manually without waiting for a push, run the **Deploy to GitHub Pages** workflow from the **Actions** tab.
