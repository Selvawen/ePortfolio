# Benjamin Anderson | Personal Portfolio

My personal website brings together my work in cybersecurity, cloud infrastructure, and software development. I built it to share my projects, explain how I approach security problems, and connect with others interested in the field.

[Visit my portfolio](https://benjaminanderson.xyz/)

## My work

My projects explore threat detection, incident response, and security automation:

- **AWS CloudTrail Threat Detection Pipeline:** A Terraform-managed lab for detecting sensitive API activity and storing structured alerts for investigation.
- **DFIR AI Assistant:** A tool for analyzing Windows event logs and organizing findings into case reports with timelines and indicators of compromise.
- **FHIR Exfiltration Detection:** A healthcare-focused project using simulated API activity, Kafka, and explainable risk scoring to identify unusual data access.
- **Vulnerability Management Program:** A simulated program covering policy, stakeholder alignment, and remediation.
- **Unauthorized Tor Usage Investigation:** A threat-hunting scenario using endpoint telemetry and KQL to trace installation and network activity.

The site also includes my education, certifications, resume, and links to my GitHub and LinkedIn profiles.

## How I built the site

I used HTML, CSS, and JavaScript to create a responsive static website with:

- Project summaries and expandable case studies.
- A mobile navigation menu and keyboard-accessible controls.
- Reduced-motion support and print styles.
- Optimized project images and social-sharing metadata.
- An email button that opens a draft without displaying my address on the page.

The site requires no package installation or build step.

## Run locally

Clone this repository and open `index.html` in a browser, or serve the repository directory with Python:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://127.0.0.1:4173/). Stop the server with Ctrl+C.

## Project structure

- `index.html` — Page content, education, projects, credentials, and metadata.
- `styles.css` — Layout, colors, responsive design, and accessibility styles.
- `script.js` — Mobile navigation and the footer year.
- `assets/` — My profile photo, project screenshots, certification badges, social preview, and resume.
- `favicon.svg` — Site icon.

## License

MIT License

Copyright (c) 2024 Benjamin Anderson

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
