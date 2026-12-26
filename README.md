# Kapil B. Borkar | Portfolio

GitHub Pages-ready static portfolio. The original dark/steel-blue colour palette, Kanit font, gradient buttons, monogram, large headings, light services section, rounded cards, and responsive layout are retained. The site requires no build tool, framework, backend, or npm installation.

## 1. Preview

Extract the ZIP and open `index.html` in Chrome. All project images load from the included local folders. The original Google Fonts link is retained; without an internet connection, the browser uses a fallback font.

## 2. Folder structure

```
Kapil_Borkar_Portfolio/
  index.html                 Main layout, contact details, experience
  style.css                  Original colours and layout + project styles
  script.js                  Gallery, navigation, and scroll animations
  projects.js                EDIT HERE: project titles, URLs, image paths
  gallery.js                 Generated graphic design and video gallery
  media-catalog.json         Imported media titles and category labels
  sync_gallery.py            Optional Python image scanner
  Update-Graphic-Gallery.bat  Optional Windows shortcut for image scanner
  .nojekyll                  GitHub Pages static-site marker
  assets/
    Kapil_Borkar_Resume.pdf  Public-facing updated professional résumé
  images/
    frontend/                Website screenshots and client logos
    figma/                   Figma and UI/UX previews
    graphic-design/
      general/               Graphic designs
      banners/               Banner artwork
      logos/                 Logos
      visiting-cards/         Visiting card designs
      videos/                MP4 project videos and local preview posters
```

## 3. Add a graphic design project (easy method)

1. Save your artwork or videos to `images/graphic-design/`. Use simple names, e.g. `wedding-banner.jpg` or `project-video.mp4`. Place files in the appropriate category folder to create individual cards.
2. To group multiple images as one project, create a folder, e.g. `images/graphic-design/brand-identity/`, and place the files in it.
3. Double-click `Update-Graphic-Gallery.bat` on Windows if Python 3 is installed. Or run `python sync_gallery.py` from this directory. This updates `gallery.js`; images become clickable gallery cards and videos play in the preview dialog.
4. Commit the images and the updated `gallery.js` to GitHub.

If Python is not installed, use the manual method below. GitHub Pages is static, so copying files alone does not update the visible gallery: you must update `projects.js` or generate `gallery.js`.

## 4. Add a project manually (recommended for custom titles and details)

Open `projects.js` in VS Code. Each category is an array: `frontend`, `figma`, `graphic`. Add one object inside the correct array. Remember the comma between project objects.

Graphic design example (replace these example names and use your own files):

```js
{
  title: "Brand Identity",
  type: "Logo & Branding",
  description: "Your client brief, design contribution and deliverables.",
  image: "images/graphic-design/brand-identity/cover.jpg",
  images: [
    "images/graphic-design/brand-identity/cover.jpg",
    "images/graphic-design/brand-identity/mockup.jpg"
  ],
  tools: ["Illustrator", "Photoshop"]
}
```

Figma example:

```js
{
  title: "Mobile App UI",
  type: "Figma prototype",
  image: "images/figma/mobile-app/cover.jpg",
  images: ["images/figma/mobile-app/screen-01.jpg"],
  description: "Explain the UX problem and your solution.",
  link: "https://www.figma.com/design/YOUR_REAL_FILE_ID",
  linkLabel: "View Figma",
  tools: ["Figma", "Prototyping"],
  theme: "visual-five"
}
```

Frontend example:

```js
{
  title: "My Website",
  type: "Responsive website",
  image: "images/frontend/my-website.jpg",
  description: "Explain your frontend contribution.",
  link: "https://your-live-website.example",
  linkLabel: "Live website",
  tools: ["HTML", "CSS", "JavaScript"],
  theme: "visual-two"
}
```

Add real images first. Image paths are case-sensitive on GitHub. Never use a Windows local path like `C:\\Users\\...` or a leading slash. Use matching relative paths with forward slashes.

To open a Figma file publicly, use a view-only share link with suitable access. Do not share confidential designs.

## 5. Publish on GitHub Pages

1. Create your GitHub repository.
2. Upload the **contents** of this folder to the repository root (so `index.html` is at the root). Include `images`, `assets` and all JavaScript files.
3. Commit and push to the main branch.
4. In the repository settings, open Pages and choose deployment from the main branch / root folder.
5. After deployment, copy the Pages URL and share it. Visitors will see the images because they are stored in the same repository and referenced locally.

You can also use this Git workflow in a terminal inside the extracted folder:

```bash
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

For later updates:

```bash
git add .
git commit -m "Add portfolio projects"
git push
```

## 6. Notes before publishing

- Frontend Developer dates are 2020–2025; the public résumé also reflects five years instead of four.
- The original portfolio’s freelance UI/UX entry remains 2024–2026, as supplied.
- Sales Assist is included as app UI design, with its existing Play Store link; no Figma file link was supplied. Add real Figma URLs when available.
- The provided Driven by Style LLC image is included in the frontend folder. Because the corresponding listed project is Duraflex Body Kits and the image names a different brand, the project currently keeps its original Duraflex text visual. Confirm that the image is appropriate, then uncomment the image line in that project if desired.
- The public Drive folder My-Portfolio supplied on this turn was imported: 391 image files and 8 original MP4 videos, including its Banner, Logo and Visiting-cards folders. Images are high-resolution Drive web previews (up to 1200 pixels where available; original file downloads used as fallback), suitable for portfolio display rather than print. The first Drive folder requires access and was not imported. Figma screen files/links were not supplied. PDF and CorelDRAW files from the Drive folder were not imported because the requested content was images and videos.
- The downloadable public résumé retains the professional first page and excludes the second page with birth date, full residential address, marital status and declaration for privacy. The provided phone number, email and city remain public; confirm you want to publish those.
- The original HTML listed the live project URLs; these were preserved, not independently verified. Before making the GitHub repo public, check every imported design, video, customer detail and any third-party artwork for publication permission. The archive includes all retrieved image/video files, including duplicates where the source folder contained them. Videos are local files; no autoplay or external Drive login is needed for the imported media.
