const state = { edition: "chabad", service: "shacharit", section: 0, textSize: 1.18 };
const services = {
  shacharit: {
    en: "Shacharit", he: "שַׁחֲרִית",
    sections: ["Morning blessings", "Pesukei Dezimra", "Shema and its blessings", "Amidah", "Tachanun and closing prayers"]
  },
  mincha: {
    en: "Mincha", he: "מִנְחָה",
    sections: ["Opening verses", "Ashrei", "Amidah", "Tachanun and closing prayers"]
  },
  maariv: {
    en: "Maariv", he: "מַעֲרִיב",
    sections: ["Shema and its blessings", "Amidah", "Aleinu"]
  }
};
const editionInfo = {
  chabad: { title: "Chabad", subtitle: "נוסח חב״ד" },
  ashkenaz: { title: "Ashkenazi", subtitle: "נוסח אשכנז" }
};

// First verified content milestone: shared opening prayers used in weekday
// Shacharit. English renderings below are original translations for this project.
const morningBlessings = [
  {
    title: "Modeh Ani",
    heTitle: "מוֹדֶה אֲנִי",
    note: "Recited upon waking, before washing the hands.",
    hebrew: "מוֹדֶה אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה. רַבָּה אֱמוּנָתֶךָ.",
    english: "I give thanks before You, living and eternal King, for You have mercifully restored my soul within me. Great is Your faithfulness."
  },
  {
    title: "Al Netilat Yadayim",
    heTitle: "עַל נְטִילַת יָדַיִם",
    note: "The blessing for ritual hand-washing, recited according to the applicable halachic practice.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who has made us holy through Your commandments and instructed us concerning the washing of the hands."
  },
  {
    title: "Asher Yatzar",
    heTitle: "אֲשֶׁר יָצַר",
    note: "The blessing traditionally recited after using the bathroom.",
    hebrew: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים, חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם וְלַעֲמֹד לְפָנֶיךָ אֲפִילוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.",
    english: "Blessed are You, Adonai our God, Sovereign of the universe, who formed the human being with wisdom and created within us many openings and cavities. It is known before Your glorious throne that if even one of them were blocked, or if even one were opened when it should remain closed, we could not endure and stand before You even for a single hour. Blessed are You, Adonai, who heals all flesh and acts wondrously."
  },
  {
    title: "Elohai Neshamah",
    heTitle: "אֱלֹהַי נְשָׁמָה",
    note: "A prayer of gratitude for the soul.",
    hebrew: "אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה הִיא. אַתָּה בְרָאתָהּ, אַתָּה יְצַרְתָּהּ, אַתָּה נְפַחְתָּהּ בִּי, וְאַתָּה מְשַׁמְּרָהּ בְּקִרְבִּי. וְאַתָּה עָתִיד לִטְּלָהּ מִמֶּנִּי וּלְהַחֲזִירָהּ בִּי לֶעָתִיד לָבוֹא. כָּל זְמַן שֶׁהַנְּשָׁמָה בְּקִרְבִּי מוֹדֶה אֲנִי לְפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, רִבּוֹן כָּל הַמַּעֲשִׂים, אֲדוֹן כָּל הַנְּשָׁמוֹת. בָּרוּךְ אַתָּה יְיָ, הַמַּחֲזִיר נְשָׁמוֹת לִפְגָרִים מֵתִים.",
    english: "My God, the soul You placed within me is pure. You created it, You formed it, You breathed it into me, and You preserve it within me. In the future You will take it from me and restore it to me in the time to come. As long as the soul is within me, I give thanks before You, Adonai my God and God of my ancestors, Master of all works, Sovereign of all souls. Blessed are You, Adonai, who restores souls to lifeless bodies."
  }
];

const welcome = document.getElementById("welcome");
const reader = document.getElementById("reader");
const prayerContent = document.getElementById("prayerContent");
const sectionLinks = document.getElementById("sectionLinks");

function openEdition(edition) {
  state.edition = edition;
  state.service = "shacharit";
  state.section = 0;
  welcome.hidden = true;
  reader.hidden = false;
  document.getElementById("editionTitle").textContent = editionInfo[edition].title;
  document.getElementById("editionSubtitle").textContent = editionInfo[edition].subtitle;
  render();
  window.scrollTo({top: 0, behavior: "smooth"});
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[ch]));
}
function renderPrayer(item) {
  return `<section class="prayer-entry">
    <h4 class="prayer-title">${escapeHTML(item.title)} <span dir="rtl" lang="he">${escapeHTML(item.heTitle)}</span></h4>
    ${item.note ? `<p class="prayer-note">${escapeHTML(item.note)}</p>` : ""}
    <div class="prayer-block"><h5>Hebrew</h5><p class="hebrew-text" dir="rtl" lang="he">${escapeHTML(item.hebrew)}</p></div>
    <div class="prayer-block"><h5>English translation</h5><p class="english-text">${escapeHTML(item.english)}</p></div>
  </section>`;
}
function render() {
  const service = services[state.service];
  document.querySelectorAll(".service-tab").forEach(btn => btn.classList.toggle("active", btn.dataset.service === state.service));
  sectionLinks.innerHTML = "";
  service.sections.forEach((name, i) => {
    const btn = document.createElement("button");
    btn.className = "section-link" + (i === state.section ? " active" : "");
    btn.textContent = name;
    btn.addEventListener("click", () => { state.section = i; render(); });
    sectionLinks.appendChild(btn);
  });
  const section = service.sections[state.section];
  let content = `<p class="eyebrow">${editionInfo[state.edition].title.toUpperCase()} EDITION · ${service.en.toUpperCase()}</p><h3>${escapeHTML(section)}</h3><p class="hebrew-label" dir="rtl" lang="he">${service.he}</p>`;
  if (state.service === "shacharit" && state.section === 0) {
    content += `<p class="section-intro">Opening prayers for the morning. The Hebrew text is presented with vowel points (ניקוד), followed by an English translation.</p>`;
    content += morningBlessings.map(renderPrayer).join("");
  } else {
    content += `<div class="content-status"><strong>This section is not published yet.</strong><p>We are adding and checking the complete prayer text for this section. We have intentionally removed the sample text rather than show something that is not a real prayer.</p></div>`;
  }
  prayerContent.innerHTML = content;
  document.documentElement.style.setProperty("--prayer-size", state.textSize + "rem");
}
document.querySelectorAll(".edition-card").forEach(btn => btn.addEventListener("click", () => openEdition(btn.dataset.edition)));
document.querySelectorAll(".service-tab").forEach(btn => btn.addEventListener("click", () => { state.service = btn.dataset.service; state.section = 0; render(); }));
document.getElementById("switchEdition").addEventListener("click", () => openEdition(state.edition === "chabad" ? "ashkenaz" : "chabad"));
document.getElementById("backHome").addEventListener("click", () => { reader.hidden = true; welcome.hidden = false; window.scrollTo({top:0,behavior:"smooth"}); });
document.getElementById("homeLink").addEventListener("click", e => { e.preventDefault(); reader.hidden = true; welcome.hidden = false; });
document.getElementById("increaseText").addEventListener("click", () => { state.textSize = Math.min(1.8, state.textSize + .1); render(); });
document.getElementById("decreaseText").addEventListener("click", () => { state.textSize = Math.max(.9, state.textSize - .1); render(); });
const about = document.getElementById("aboutDialog");
document.getElementById("aboutLink").addEventListener("click", e => { e.preventDefault(); about.showModal(); });
document.getElementById("closeAbout").addEventListener("click", () => about.close());
let installPrompt;
const installButton = document.getElementById("installButton");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPrompt = e; installButton.hidden = false; });
installButton.addEventListener("click", async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true; });
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
