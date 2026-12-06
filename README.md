 # Mercy Beryl Anyango Julius: Portfolio

My personal portfolio website. It is a record of my education, projects, training, creative work and ambitions, written to be accurate. Completed work, ongoing work, volunteering and future plans are always labelled separately.

I am a fourth-year English and Literature student at Egerton University, Kenya, working across storytelling, climate communication, human rights advocacy and AI-assisted creative media.

## Built with

Plain HTML, CSS and JavaScript. No frameworks and no build tools. It is hosted free with GitHub Pages.

## What is in this project

- `index.html` holds all the page content and structure.
- `style.css` holds the colours, fonts and layout.
- `script.js` holds the menu, gallery, animations and the CV and certificate buttons. A box called SETTINGS at the very top is where you change a few simple things.
- `README.md` is this file.
- `images/gallery/` holds gallery photos.
- `images/projects/` holds one cover photo per project.
- `images/certificates/` holds certificate images.
- `cv/` holds the CV as a PDF.

## How to update the website

Always use exactly the file names below, in lowercase. Spelling matters.

### Add a photo to the gallery

Upload the photo to `images/gallery/` with the file name shown on its placeholder. Examples: `portrait-hero.jpg`, `trees-ngongongeri-01.jpg`, `speaking-01.jpg`, `creative-spoken-word.jpg`. It replaces the placeholder automatically.

### Add a project cover photo

Upload it to `images/projects/` with one of these names: `climatelensafrica.jpg`, `voices-of-the-unheard.jpg`, `ai-storytelling.jpg`, `community.jpg`, `digital-learning.jpg`.

### Add a certificate image

Upload it to `images/certificates/` with the matching name:

- `cert-ai-human-skills.jpg`
- `cert-ai-responsible-genai.jpg`
- `cert-ai-critical-thinking.jpg`
- `cert-ai-evaluating-outputs.jpg`
- `cert-ai-accountability.jpg`
- `cert-coding-with-ai.jpg`
- `cert-amel-human-rights.jpg`
- `cert-ahaki.jpg`

A View certificate button then appears on its own. To add a verification link, open `index.html`, find that certificate, and put the web address between the quotation marks after `data-verify=`. A Verify button then appears.

### Add a new achievement or certificate

In `index.html`, find an existing entry in the Learning section (each one is a line starting with `<li class="cert"`). Copy it, paste it below, and change the words and the image file name.

### Upload or replace the CV

Upload a PDF named `Mercy-Beryl-Anyango-Julius-CV.pdf` to the `cv/` folder. Uploading a file with the same name replaces the old one. The Download button appears automatically.

### Change simple settings

Open `script.js` and look at the SETTINGS box at the top:

- `PERSONAL_EMAIL`: put your email address between the quotation marks.
- `CV_UPDATED`: the month and year shown under the CV, for example `"January 2027"`.
- `HIDE_EMPTY_SLOTS`: change `false` to `true` to hide photo placeholders before sharing the site widely.

## Photo tips

- Keep each image under about 300 KB so the site stays fast on mobile data.
- Use squoosh.app in a browser to shrink photos. It also removes hidden location data.
- Turn off location tags in your phone camera before taking photos.
- Before uploading certificates, crop or blur any private numbers.
- Get permission before showing photos of children or other people.

## Publishing

In the repository, go to Settings, then Pages. Under Build and deployment, choose Deploy from a branch, select the `main` branch and the `/ (root)` folder, then Save. The site goes live after a minute or two.

## If something does not look right

- A change is not showing: wait two minutes, then reload the page.
- A photo is not showing: check the folder and that the file name is exactly right, in lowercase.
- The page looks plain: check that `style.css` and `script.js` are in the main folder next to `index.html`.

## Honesty note

Nothing on this site is invented. Where something is a course, a volunteer activity or work in progress, it says so.

## Credits

Fonts: Fraunces and Hanken Grotesk, from Google Fonts.

Text, photographs and creative work belong to Mercy Beryl Anyango Julius.
