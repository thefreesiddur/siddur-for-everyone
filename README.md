# A Siddur for Everyone | סידור לכולם

A starter Progressive Web App (PWA) for a free Hebrew/English daily siddur with Chabad and Ashkenazi editions.

## Current prototype
- Responsive opening screen and dedication:
  אהרן בנימין בן נחמן מענדל ז״ל
- Chabad / Ashkenazi edition selection
- Shacharit / Mincha / Maariv navigation
- Quick section index
- Adjustable reading size
- Install prompt where supported
- Offline caching of the app shell

## Important
This is a working app shell, not a complete siddur yet. Prayer texts and translations are deliberately placeholders. They must be sourced from public-domain or appropriately licensed texts, and reviewed by knowledgeable editors for each nusach before public release. Do not copy proprietary ArtScroll or Kehot/Tehillat Hashem translations or page designs.

## Run locally
Because service workers require HTTPS or localhost, run a local web server in this folder, for example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish
Upload the contents of this folder to an HTTPS static host. Once hosted over HTTPS, users can add it to their home screen. The host should serve `index.html` at the site root and preserve the folder structure.

## Next development milestones
1. Select a licensed Hebrew text source and establish editorial review.
2. Add original English translations and verify Chabad/Ashkenazi differences.
3. Add full offline prayer-text storage and search.
4. Test install flows on current Android Chrome and iOS Safari.
5. Add privacy/accessibility review before public launch.

## First real-text milestone
The Morning Blessings section now includes Modeh Ani, Al Netilat Yadayim, Asher Yatzar, and Elohai Neshamah in Hebrew with vowel points and original English renderings. Other sections are visibly marked as not yet published instead of displaying placeholder prayers. These opening prayers are shared core texts; nusach-specific variants and the remaining service sections still require source-by-source review before release.
