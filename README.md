# yousufsiddiqui.com

Personal website for Yousuf Siddiqui — UNC Chapel Hill, Business Administration major,
Chemistry minor, pre-med. Hosted on GitHub Pages at the custom domain in `CNAME`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | About Me (landing page) |
| `resume.html` | Embedded resume PDF + download link |
| `research.html` | Research statement and references |
| `contact.html` | Email, phone, LinkedIn |
| `style.css` | All styling, including dark mode and print styles |
| `script.js` | Theme toggle, mobile nav, scroll progress, reveal animations, copy buttons |
| `headshot.jpg` | Profile photo (compressed for web) |
| `resume.pdf` | Resume, linked from `resume.html` |
| `CNAME` | Custom domain for GitHub Pages |

## Updating

- **Resume:** replace `resume.pdf` with the new file, keeping the same name.
- **Research statement:** edit the paragraph inside `research.html`.
- **Colors:** change the variables at the top of `style.css` (`--navy`, `--blue`, etc.).
  Dark-mode values live in the `html[data-theme="dark"]` block right below.

No build step — plain HTML, CSS, and JavaScript. Push to the default branch and
GitHub Pages redeploys automatically.
