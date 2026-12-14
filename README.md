# Benjamin Anderson — personal portfolio

A responsive, buildless redesign of the supplied ePortfolio. Open `index.html` directly in a browser, or serve this directory with:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Visit `http://127.0.0.1:4173`. No packages or build step are required. Stop the server with Ctrl+C.

## Editing

- `index.html`: biography, projects, credentials, contact details, and social metadata.
- `styles.css`: layout, color palette, responsive styling, reduced motion, and print styling.
- `script.js`: mobile navigation and footer year. Content, links, the email draft button, and case-study disclosure work without JavaScript.
- `assets/Benjamin Anderson.pdf`: resume, preserved from the supplied archive.

## Content and deployment

All project descriptions and credentials are based on the supplied archive. Case studies identify lab or simulated work where supported; no performance figures, employment details, or certification verification URLs have been invented. Credential status and the supplied resume have not been independently verified or updated.

The original Google Analytics measurement ID (`G-EMTH1EFBZZ`) is preserved. Social-preview metadata uses the original README's domain, `https://benjaminanderson.xyz/`; change the absolute Open Graph URLs if deploying elsewhere. The supplied image files are local, with no font or icon CDN dependencies.

Upload the contents of this directory to your existing static website host to replace the current site. This copy has not been published or connected to hosting.

## License

MIT License

Copyright (c) 2024 Benjamin Anderson

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
