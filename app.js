const state = { edition: "chabad", service: "shacharit", section: 0, textSize: 1.18 };
const services = {
  shacharit: {
    en: "Shacharit", he: "שחרית",
    sections: ["Morning blessings", "Pesukei Dezimra", "Shema and its blessings", "Amidah", "Tachanun and closing prayers"]
  },
  mincha: {
    en: "Mincha", he: "מנחה",
    sections: ["Opening verses", "Ashrei", "Amidah", "Tachanun and closing prayers"]
  },
  maariv: {
    en: "Maariv", he: "מעריב",
    sections: ["Shema and its blessings", "Amidah", "Aleinu"]
  }
};
const editionInfo = {
  chabad: { title: "Chabad", subtitle: "נוסח חב״ד" },
  ashkenaz: { title: "Ashkenazi", subtitle: "נוסח אשכנז" }
};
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
  const hebrewService = service.he;
  prayerContent.innerHTML = `
    <p class="eyebrow">${editionInfo[state.edition].title.toUpperCase()} EDITION · ${service.en.toUpperCase()}</p>
    <h3>${section}</h3>
    <p class="hebrew-label" dir="rtl" lang="he">${hebrewService}</p>
    <div class="prayer-block">
      <h4>Hebrew</h4>
      <p class="hebrew-placeholder" dir="rtl" lang="he">תפילה זו תופיע כאן בעברית עם ניקוד מלא.</p>
      <p class="english-placeholder">The Hebrew prayer text, with vowels, will appear here together with its English translation.</p>
    </div>
    <div class="prayer-block">
      <h4>English translation</h4>
      <p class="english-placeholder">This section is being prepared with an original English translation and will be reviewed for accuracy before publication.</p>
    </div>`;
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
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
