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

## GitHub Pages

The site is deployed automatically when changes are pushed to `main`.

**Live site:** https://alasdairking.github.io/Lords-of-Midnight-MMORPG/

### One-time setup (repository owner)

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
3. Merge the deploy workflow to `main`. The first successful run publishes the site.

After that, every push to `main` rebuilds and redeploys the site.
