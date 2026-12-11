# Public publishing and feedback setup

This is a static site with a root index.html, relative data files, and no build step. GitHub Pages can publish it from a repository branch.

## Publish

1. Create a GitHub repository called rap-and-recognition. The site URL lets the instructor view it; a public repository also lets them inspect code. Include only materials that may be shared publicly.
2. In VS Code, open /Users/evansmith/Desktop/rap-and-recognition, use Source Control to commit and push the project to GitHub, or upload its files through GitHub. Ensure index.html, styles.css, app.js, and data/ are at the publishing root.
3. In the repository, open Settings → Pages. Under Build and deployment, select Deploy from a branch, choose the default branch and /(root), then save.
4. Wait for deployment in Actions or Pages settings, then open the URL GitHub provides. A project URL commonly resembles https://USERNAME.github.io/rap-and-recognition/; copy the exact URL instead of guessing.
5. Add the real URL to README.md as a View the website link, docs/ENVIRONMENT.md, and index.html canonical/Open Graph metadata. A visible footer link can also point the instructor to the live site.
6. Commit and push those URL updates, then send the live URL to the instructor. Share the repository link separately if they also need the source code.

Once the URL exists, add this inside the index.html head:

~~~html
<link rel="canonical" href="https://USERNAME.github.io/rap-and-recognition/">
<meta property="og:url" content="https://USERNAME.github.io/rap-and-recognition/">
~~~

Replace the example with the exact Pages URL. Do not use a placeholder or local file URL for canonical metadata. See GitHub’s current instructions for [publishing from a branch and repository root](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Public feedback

Create a public Google Form named Rap & Recognition: corrections and feedback. Ask for the claim/page, issue or correction, and an optional source. Do not collect email by default or request sensitive information. Add the form link in the site footer. Evan Smith monitors weekly for the first month, then monthly; log accepted corrections and reasoned rejections in docs/CHANGELOG.md.

## Current state

No repository, deployed site, or live form URL has been supplied; the website is not yet public. Replace Pending publication with the exact Pages URL after deployment and opening it successfully.
