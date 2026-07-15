# 1v1Center

Static site with free browser-based tools for students: GPA calculator, weighted grade calculator, Pomodoro study timer, word/character counter, unit converter, and a flashcard trainer.

No build step, no dependencies, no backend — just HTML, CSS, and vanilla JS.

## File structure

```
1v1center/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── tools/
    ├── gpa.html
    ├── grades.html
    ├── pomodoro.html
    ├── words.html
    ├── units.html
    └── flashcards.html
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `1v1center`).
2. Upload every file and folder in this project, keeping the folder structure intact (drag-and-drop on the GitHub web UI works, or use `git`):
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
5. Set **Branch** to `main` and folder to `/ (root)`, then click **Save**.
6. GitHub will publish the site at `https://YOUR_USERNAME.github.io/YOUR_REPO/` within a minute or two.

## Using a custom domain (1v1center.com)

1. In **Settings → Pages → Custom domain**, enter `1v1center.com` and save. This creates a `CNAME` file in your repo automatically.
2. At your domain registrar, add these DNS records:
   - Four `A` records for the apex domain pointing to GitHub's IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `YOUR_USERNAME.github.io`
3. Wait for DNS to propagate (can take up to 24 hours), then enable **Enforce HTTPS** in the Pages settings.

## Notes

- Everything runs client-side — nothing is sent to a server, and no accounts or sign-ups are required.
- The flashcard deck and any in-progress work reset on page reload, since there's no backend to persist data.
