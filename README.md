# Bug Snap

[![CI](https://github.com/jordanantonio/bug-snap/actions/workflows/ci.yml/badge.svg)](https://github.com/jordanantonio/bug-snap/actions/workflows/ci.yml)

Turn a screenshot and a spoken or typed explanation into a GitHub issue.
Run the studio locally with React, TypeScript, Vite and Tailwind CSS. The CLI
shares the same offline Markdown generator.

## Try it

Use Node.js 24 and npm.

```sh
git clone https://github.com/jordanantonio/bug-snap.git
cd bug-snap
npm ci
npm run dev
```

Open the URL Vite prints. The studio starts with an annotated billing bug.
Try **Samples → Clipped invite**, then press **D** and drag over the email address.

1. **Capture.** Paste with Cmd/Ctrl+V, drop an image, upload a file or use **Capture** to share a screen, window or tab. Sharing stops after one frame.
2. **Annotate.** Choose a color and stroke width. Drag to mark a region, or click to place a number or text. Copy the composed PNG to the clipboard (v1.1) or download it. Exports use 2× resolution for images up to eight megapixels and 8192 pixels per side, then native resolution for larger images.
3. **Explain.** Type or dictate the steps, expected outcome and actual result. Open **Environment** to correct OS/browser detection, set severity, add comma-separated components or include logs.
4. **Review.** Choose Standard Bug Report, UI/Visual Glitch, Regression Report or Minimal Quick Bug. Switch to Markdown to edit the issue title, body and labels. Changing the report or annotations regenerates the draft. **Save** keeps up to ten text reports including logs in localStorage. Download your PNG separately before replacing an image.
5. **Publish.** Enter `owner/repo` and open a prefilled GitHub issue, copy a POSIX `gh` command or submit through the REST API. You can also copy Markdown without a repository. **Paste or attach the screenshot manually** in GitHub. Review the labels first and remove any that the repository lacks.

### Shortcuts

| Key              | Action                                    |
| ---------------- | ----------------------------------------- |
| R                | Rectangle highlight                       |
| A                | Arrow pointing toward the end of the drag |
| P                | Freehand pen                              |
| N                | Next numbered badge                       |
| T                | Text label                                |
| B                | Pixelate                                  |
| D                | Solid redaction                           |
| C                | Crop                                      |
| Cmd/Ctrl+Z       | Undo                                      |
| Cmd/Ctrl+Shift+Z | Redo                                      |

Shortcuts leave typing controls alone. Undo restores cropped content and original pixels in the editor. **Use solid redaction for secrets.** Pixelation may leave details readable. Inspect the exported image and scrub sensitive text and logs before sharing.

## Generation and privacy

**Local** parses English notes without a key or network request. Try “Open Billing, then click Manage. Expected: a dialog opens. Actual: the page freezes.” The parser suggests a component, severity and labels. It cannot infer missing reproduction details from pixels.

**OpenAI or Anthropic** uses your own key and a vision-capable model. Generating sends the composited PNG, text, environment, logs and local draft directly from the browser to the provider. Keys stay in memory. Check provider limits and review the result before publishing.

- Screen capture, clipboard and microphone features need browser support and permissions on localhost or HTTPS. Speech recognition may use a remote browser service even in Local mode. Use typed notes for offline work.
- Use a trusted local build with a fine-grained GitHub token scoped to the intended repository with Issues write access. Token persistence is optional and unencrypted. Clear it by unchecking Remember. **Recent → Clear history** removes saved reports.
- Prefilled issue text appears in the URL and may enter browser history. For long reports, use Markdown or the API. The app never uploads an attachment automatically.

## CLI

```sh
npm run build:cli
bin/bug-snap ./checkout.png --note "Open checkout. Expected: payment. Actual: blank page." > issue.md

# On macOS, omit the image to select a region with screencapture -i
bin/bug-snap --note "The save button overlaps the date."

# Creates a real issue using an authenticated GitHub CLI
bin/bug-snap --image ./checkout.png --note "Payment screen freezes" --repo owner/repo --file
```

The CLI prints Markdown to stdout and the local image path and label suggestions to stderr. It uses the filename as an attachment reminder. It does not analyze or upload the image. Add `--labels` when filing to apply the suggestions if those labels already exist. Run `npm link` after building to use `bug-snap` on your PATH.

## Verify a change

```sh
npx tsc --noEmit
npm test
npm run build
npx playwright install --only-shell chromium
npm run test:browser
```

Vitest covers the engine, generator, CLI and GitHub helpers. Playwright exercises the production build with simulated provider, speech and screen-sharing services.

[MIT license](LICENSE)
