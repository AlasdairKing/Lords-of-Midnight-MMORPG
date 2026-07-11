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

Pushes to `main` build the app and publish the `dist` folder to the `gh-pages` branch via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

**One-time repo settings (required):**

1. Open **Settings → Actions → General → Workflow permissions** and choose **Read and write permissions**.
2. Open **Settings → Pages** and set **Build and deployment → Source** to **Deploy from a branch**.
3. Choose branch **`gh-pages`**, folder **`/ (root)`**, then save.
4. Merge this fix to `main` (or push directly). The workflow publishes built files to `gh-pages`; Pages serves them at the URL above.

To redeploy without a code change, run **Deploy to GitHub Pages** from the **Actions** tab.
