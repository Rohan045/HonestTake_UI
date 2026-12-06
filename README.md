# HonestTake landing website

Open [site/index.html](site/index.html) directly in a browser to review the local draft. All images and fonts ship with the page. Edits appear after saving the file and refreshing the browser.

| File | What to look for |
|---|---|
| [site/index.html](site/index.html) | The development notice, three-step workflow, Mira’s four story chapters, examples and contact email. Search for “If you saw this flyer” to find her question. |
| [site/styles.css](site/styles.css) | Font definitions and palette at the top, followed by rules for each page section. The 48rem media query switches the opening spread to one column. |
| [site/assets](site/assets/) | The supplied HonestTake logo and icon, their web-sized copies, story imagery, local fonts and font licenses. |
| [Project context](Docs/HONESTTAKE_CONTEXT.md) | Confirmed requirements, draft design decisions, phase history and the founder walkthrough. |

## Reviewing a change

1. Read the page at desktop and phone widths. Confirm that the development status is visible and the story is identified as fictional before the sample feedback appears.
2. Follow “Read Mira’s story.” Use Tab to reach a chapter and Enter or Space to open it. Read the follow-up and check how it changes Mira’s flyer.
3. Follow “Contact.” The email link should contain the official address `hello@honesttake.in`.

## Publishing

Netlify Free is the selected hosting target. The static publish directory is `site/` and the build command is empty. Only that folder belongs in the public deployment. Obtain founder approval before publishing or connecting the domain. At launch, inspect the existing DNS records, preserve the mail records, and check the website over HTTPS on the chosen domain.
