# Mohd Sheharyar — Game Developer Portfolio

A standalone, responsive portfolio website rebuilt from the Adobe Express page, with a built-in **Content Manager** so you can add, edit, or remove projects, games, skills, and bio anytime.

## How to Preview Locally
Open `index.html` directly in any web browser, or run a local server:
```bash
npx serve .
```

## How to Add or Edit Content Anytime

### Option 1: Using the Built-in Content Manager (No Coding)
1. Open the website and click **Manage Content** in the top navigation bar (or **+ Add / Edit Content** in the footer).
2. Add new **Video Projects** (YouTube links/Shorts), **Play Store / Itch.io Games**, **Skills**, or update your **Bio & Contact info**.
3. Your changes appear live immediately (saved in your browser's `localStorage`).
4. Click **Download `portfolio-data.js`** inside the Content Manager and replace `js/portfolio-data.js` in this folder to save your changes permanently for everyone!

### Option 2: Editing `js/portfolio-data.js` Directly
Open `js/portfolio-data.js` in any text editor and add new entries to `videoProjects`, `playStoreGames`, `itchGames`, or `skills`.

## Free Hosting Options
Upload this entire folder (`index.html`, `css/`, `js/`, `assets/`) to:
- **GitHub Pages** (free custom `username.github.io` URL)
- **Netlify Drop** (drag and drop the folder at `app.netlify.com/drop`)
- **Vercel**
