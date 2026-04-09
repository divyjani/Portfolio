---
name: linkedin-extractor-pro
description: Deep-scans a LinkedIn profile to extract text, project images, and certification badges.
version: 1.1.0
---

# Instructions
1. **Navigate & Auth**: Use the **Browser Feature** to open the target LinkedIn URL. If a login wall appears, pause and request manual intervention from the user.
2. **Dynamic Scroll**: Execute a smooth scroll to the bottom of the page to trigger lazy-loading for the "Projects" and "Certifications" sections.
3. **Media Extraction**:
    * Identify `<img>` tags within the `projects-section` and `honors-section`.
    * For each image, capture the `src` URL and the associated project title.
    * Download these images into a local directory: `/assets/images/linkedin-imports/`.
4. **Data Mapping**:
    * Map "Experience" to a structured array including `company`, `role`, `duration`, and `description`.
    * Map "Skills" to a flat array for a tag-cloud component.
5. **Output**:
    * Create `profile-data.json` in the root.
    * Reference the downloaded local image paths in the JSON instead of the external LinkedIn URLs (to avoid hotlinking issues).

# Success Criteria
- [ ] `profile-data.json` exists and is valid.
- [ ] `/assets/images/linkedin-imports/` contains at least 3 project/cert images.
- [ ] All Next.js image paths in the JSON match the local file structure.