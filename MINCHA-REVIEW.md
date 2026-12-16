# Weekday Mincha review milestone

This is a **development draft, not a publication-ready siddur**. No changes are intended for the live branch until Jamie and qualified reviewers approve them.

## Implemented
- A 19-blessing silent weekday Amidah draft, using a shared traditional core, selected nusach variants, and original draft English renderings.
- Date-specific Mashiv Haruach / Morid Hatal, rain request, Yaaleh Veyavo, Al Hanissim and selected Ten Days of Repentance changes.
- Region, date, Purim locality, summer dew, rain and Tachanun overrides. Calendar calculations are offline using the browser's Hebrew calendar, on the selected **daytime civil date**, not location/zmanim or sunset detection.
- Shabbat/festival-only Mincha not rendered as a weekday Amidah. Purim Meshulash is deliberately held back.
- An optional original personal healing petition immediately before the closing of Refa'einu. Name, ben/bat, mother's name, active/hide and remove. Preferences and names are saved in localStorage only; no network requests, real names in source, cloud sync or account. Clearing browser storage removes them.
- Initial Aleinu draft. Tachanun has a calendar-based show/omit status, but its complete text is still outstanding.
- New reading resources in the offline shell cache.

## Editorial / launch gates
- Verify every traditional text, nikud, variant (including Refa'einu, seasonal passages, Shalom Rav/Sim Shalom, concluding supplication), line break and translation independently against authorized editions. The current draft shares substantial material across nuschaot. Do not treat Chabad/Ashkenaz selection as fully validated yet.
- Review the exact placement and wording of the optional personal petition; it is an original prayer draft, not a quoted or certified traditional Yehi Ratzon. Name grammar and multiple names should be reviewed too.
- Complete opening/closing service order, concluding Ashrei verse, Kaddish placement, full Tachanun, Chazarat Hashatz, Kedushah, Modim D'Rabbanan, fast-day Aneinu and Nachem, and separate Shabbat/Yom Tov services. Fast days are flagged rather than silently presented as complete. The existing Kaddish section is untouched.
- Review calendar customs (e.g. Tachanun eves, community-specific dates, local occasions, Israel/Diaspora, Jerusalem/Purim variants, seasonal changes). Current diaspora automatic rain range is 2000–2099; outside it a manual choice is required. Purim Meshulash is blocked pending review. Date remains manual outside daytime context; no location is collected.
- Test on Safari, Chrome, installed iOS/Android, small screens, offline mode, keyboard and screen reader, plus service-worker upgrades.
- Establish explicit repository and content licensing. Traditional Hebrew is independently transcribed in this review draft, with original draft English language; modern commercial editions and translations are not copied. Verify source-version licensing before replacing texts with source transcriptions.

## Reference points for review
- [Sefaria, Siddur Ashkenaz](https://www.sefaria.org/Siddur_Ashkenaz)
- [Sefaria, Weekday Siddur Chabad, Mincha, Amidah](https://www.sefaria.org/Weekday_Siddur_Chabad%2C_Mincha%2C_Amidah)
- [Hebcal holiday calendar](https://www.hebcal.com/holidays/)
- [Hebcal Chanukah](https://www.hebcal.com/holidays/chanukah)
- [Chabad.org: Tachanun customs](https://www.chabad.org/library/article_cdo/aid/5776805/jewish/Tachanun.htm)
- [Chabad.org: civil calendar and rain prayer](https://www.chabad.org/library/article_cdo/aid/2060070/jewish/Why-Is-the-Prayer-for-Rain-Based-on-the-Civil-Calendar.htm)

These are reference points, not a claim of editorial certification.

## Test
Run `node mincha.test.cjs` from the repository root. Tests exercise the calendar, seasonal tokens, list actions, local storage, and HTML escaping using a simulated DOM event container. For visual testing run `python -m http.server 8000` and open localhost:8000. Production branch remains unchanged.
