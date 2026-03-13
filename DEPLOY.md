# Deploy Phase2_Land to GitHub Pages

## Step 1 — Create a GitHub repo

1. Go to github.com → click **New repository**
2. Name it exactly: `phase2-land-prototype`
3. Set visibility to **Public**
4. Leave "Add README" unchecked
5. Click **Create repository**

## Step 2 — Connect your local project to GitHub

Open Terminal and run:

```bash
cd /Users/jojofranklin/projects/Phase2_Land
git remote add origin https://github.com/YOUR_USERNAME/phase2-land-prototype.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3 — Build and deploy

```bash
cd /Users/jojofranklin/projects/Phase2_Land/app
npm run deploy
```

This builds the app and pushes it to a `gh-pages` branch automatically.

## Step 4 — Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Branch**, select `gh-pages` and keep `/ (root)`
4. Click **Save**

## Step 5 — Access the live URL

Wait ~60 seconds, then your team can access the prototype at:

```
https://YOUR_USERNAME.github.io/phase2-land-prototype/
```

---

## Redeploying after changes

Any time you make updates, just run:

```bash
cd /Users/jojofranklin/projects/Phase2_Land/app
npm run deploy
```

> **Note:** If you name the GitHub repo something different than `phase2-land-prototype`,
> let Claude know and the `vite.config.js` base path will need to be updated to match.
