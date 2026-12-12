# Bhuvaneshwari M. · Java Full Stack Developer

A personal portfolio with a paper-inspired Recruiter Mode and an interactive engineering core in Explore Mode. Both experiences share project, skills, career and contact pages.

## Architecture

- React, TypeScript, Vite and React Router power the site. Tailwind CSS and custom design tokens define the visual system.
- Portfolio facts and reusable records live in `src/content.ts`. Route screens load on demand. The Explore core loads Three.js, React Three Fiber and Drei when the viewport and WebGL support it. The SVG core and accessible module list provide the same navigation.
- API Guardian uses the deterministic state reducer in `src/guardian.ts`. All requests, database writes and response loss are simulated in the browser. Motion handles request feedback.
- Experience mode, reduced motion and sound preferences are stored locally. Sounds are off by default. The command palette and developer terminal operate entirely in the browser.
- Contact uses a prefilled email draft and depends on the visitor’s configured mail app.

## Development

Requires Node.js 22 or newer and npm. From the checkout:

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000
```

In a managed workspace with a read-only home directory, use `npm ci --cache /tmp/bm-npm-cache`. The development entry point is `/`. Add `--strictPort` when the port must not change.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The Playwright suite runs against the production build. To use an existing browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its path, such as `/usr/bin/chromium`. Use `npm run preview` to serve the build locally.

## Resume and project updates

The resume page previews and downloads the public copy at `public/resume.pdf`. After replacing the PDF, set the version in `src/content.ts` to the first 12 characters of its SHA-256 digest and rebuild. The browser test checks both the version and downloaded bytes. The supplied resume’s phone number was redacted for this public copy. Check future versions for private contact information. Set `VITE_RESUME_URL` if publishing at a different URL, or set it to an empty value to hide the PDF while keeping the summary.