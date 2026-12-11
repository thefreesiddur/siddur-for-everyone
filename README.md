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


## Kaddish section
This build adds Chabad and Ashkenazi texts for Chatzi Kaddish, Kaddish Shalem, Kaddish Yatom, and Kaddish D'Rabbanan, with Hebrew and English. Please have a local rav or siddur editor review nusach and seasonal customs before public release.

### Text references used for the Kaddish section
- Chabad.org, “Mourner's Kaddish in Hebrew & English”: https://www.chabad.org/library/article_cdo/aid/371110/jewish/Kaddish-in-Hebrew-English.htm
- Chabad.org, “Kaddish D'Rabanan”: https://www.chabad.org/library/article_cdo/aid/389652/jewish/Kaddish-DRabanan.htm
- Sefaria, Siddur Ashkenaz — Half Kaddish: https://www.sefaria.org/Siddur_Ashkenaz%2C_Kaddish
- Sefaria, Siddur Ashkenaz — Kaddish d'Rabbanan: https://www.sefaria.org/Siddur_Ashkenaz%2C_Kaddish%2C_Kaddish_d'Rabbanan
- Sefaria, Siddur Ashkenaz — Kaddish Shalem: https://www.sefaria.org/Siddur_Ashkenaz%2C_Weekday%2C_Shacharit%2C_Concluding_Prayers%2C_Kaddish_Shalem

The English renderings in the app are original translations for this project. Nusach and seasonal customs can vary by community; have a local rabbi or siddur editor review before public release. In particular, the Ten Days of Repentance and special services may require wording changes not yet implemented here.


## Bundled prayer-content milestone

The Shacharit **Tzitzit and Tallit** section is now bundled locally in `prayer-content.js` rather than loaded from Sefaria at runtime. It includes the tzitzit blessing, tallit blessing, and Psalm 36:8–11, with original English renderings. The bundled file is loaded before the app and included in the service-worker cache, so this section is available offline after the updated app shell is installed.

Hebrew text reference: [Sefaria — Siddur Ashkenaz, Weekday Shacharit, Preparatory Prayers, Tallit](https://www.sefaria.org/Siddur_Ashkenaz%2C_Weekday%2C_Shacharit%2C_Preparatory_Prayers%2C_Tallit). Sefaria identifies the digitized Hebrew text source as CC-BY. The English renderings in this project are original. The content is shared core wording; practice and placement may vary between communities.


### Tefillin prayers — first bundled milestone

The Tefillin section now includes the core blessings as bundled content, with separate Chabad and Ashkenazi forms. The Chabad sequence displays its single customary blessing; the Ashkenazi sequence displays the second blessing and *Baruch Shem* response. Chabad normally uses one blessing for both arm and head tefillin when they are put on consecutively; the Ashkenazi presentation here includes the second blessing for the head tefillin and the customary *Baruch Shem* response. The section is explicitly marked as still in progress: the preparatory *L'shem yichud* and associated Torah passages have not yet been added.

Sources consulted:
- [Sefaria — Siddur Ashkenaz, Weekday Shacharit, Preparatory Prayers, Tefillin](https://www.sefaria.org/Siddur_Ashkenaz%2C_Weekday%2C_Shacharit%2C_Preparatory_Prayers%2C_Tefillin)
- [Chabad.org — What You Need to Know About Putting On and Taking Off Tefillin](https://www.chabad.org/library/article_cdo/aid/7264099/jewish/What-You-Need-to-Know-About-Putting-On-and-Taking-Off-Tefillin.htm)

The English renderings in this project are original. These are prayer-text references, not personal halachic instructions; follow the custom of your community and rabbi.
