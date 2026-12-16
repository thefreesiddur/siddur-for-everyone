// UI for the Mincha review branch. No network calls or personal data sent off-device.
(function(root){
  "use strict";
  const KEY="abg-mincha-private-v1", C=root.SiddurCalendar, T=root.MinchaText;
  const defaults={region:"diaspora",purimCity:"unwalled",tachanun:"auto",rain:"auto",dew:"custom",expanded:true,people:[]};
  let prefs={...defaults}, date="", storageOK=true, settingsExpanded=false;
  try {
    const saved=JSON.parse(root.localStorage.getItem(KEY)||"null");
    if(saved&&typeof saved==="object"){
      for(const [key,choices] of Object.entries({region:["diaspora","israel"],purimCity:["unwalled","walled"],tachanun:["auto","say","omit"],rain:["auto","winter","summer"],dew:["custom","yes","no"]})){
        if(choices.includes(saved[key]))prefs[key]=saved[key];
      }
      if(typeof saved.expanded==="boolean")prefs.expanded=saved.expanded;
      if(Array.isArray(saved.people))prefs.people=saved.people.filter(p=>p&&typeof p.id==="string"&&typeof p.name==="string"&&typeof p.mother==="string"&&["ben","bat"].includes(p.relation)).map(p=>({...p,active:p.active!==false}));
    }
  }catch{storageOK=false}
  function save(){try{root.localStorage.setItem(KEY,JSON.stringify(prefs));storageOK=true}catch{storageOK=false}}
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ctx=edition=>C.context(date||C.localDate(),{...prefs,edition});
  function option(value,label,current){return '<option value="'+esc(value)+'"'+(value===current?' selected':'')+'>'+esc(label)+'</option>'}
  function select(key,label,choices){return '<label>'+esc(label)+'<select data-mincha-setting="'+key+'">'+choices.map(x=>option(...x,prefs[key])).join("")+'</select></label>'}
  function controls(edition) {
    const c=ctx(edition);
    return '<aside class="mincha-settings"><strong>Weekday Mincha · Review draft</strong><p class="mincha-date">'+esc(c.day+" "+c.month+" "+c.year+(c.labels.length?" · "+c.labels.join(" · "):""))+'</p><p class="mincha-summary">'+(c.winter?"Mashiv haruach":"Summer wording")+' · '+(c.rainOn===null?"Rain setting required":c.rainOn?"Rain request":"Summer blessing")+' · '+(c.omit?"Tachanun omitted":"Tachanun scheduled")+'</p><details data-calendar-details'+(settingsExpanded?' open':'')+'><summary>Prayer date and customs</summary><div class="mincha-grid"><label>Daytime service date<input type="date" data-mincha-setting="date" value="'+esc(c.iso)+'" required></label>'+
      select("region","Region",[["diaspora","Diaspora"],["israel","Israel"]])+
      select("purimCity","Purim custom",[["unwalled","14 Adar"],["walled","15 Adar (walled city)"]])+
      select("tachanun","Tachanun",[["auto","Calendar suggestion"],["say","Show Tachanun"],["omit","Omit Tachanun"]])+
      select("rain","Rain request",[["auto","Calendar"],["winter","Winter request"],["summer","Summer wording"]])+
      select("dew","Summer dew",[["custom","Edition default"],["yes","Include Morid Hatal"],["no","Omit Morid Hatal"]])+
      '</div><p class="mincha-help">Uses the daytime civil date on this device. Choose the date and region for the service you intend to pray. Local Tachanun customs may differ. No location is collected. This prototype does not calculate sunset or next-service times.</p></details>'+
      '<p class="mincha-help">Texts and calendar rules are awaiting a nusach-by-nusach review. This is not yet a complete service.</p></aside>';
  }
  const empty=["",""];
  function replaceTokens(b,c,edition){
    const chabad=edition==="chabad", A=T.additions, season=c.chol?(c.month==="Tishri"?["חַג הַסֻּכּוֹת","Sukkot"]:["חַג הַמַּצּוֹת","Pesach"]):["רֹאשׁ הַחֹדֶשׁ","Rosh Chodesh"];
    const tokens={
      remember:c.tenDays?A.remember:empty,compassion:c.tenDays?A.compassion:empty,life:c.tenDays?A.life:empty,book:c.tenDays?A.book:empty,
      power:c.winter?A.mashiv:c.dew?A.dew:empty,
      knowledge:chabad?["חָנֵּנוּ מֵאִתְּךָ חָכְמָה בִינָה וָדַעַת.","Grant us from You wisdom, understanding and knowledge."]:["חָנֵּנוּ מֵאִתְּךָ דֵּעָה בִינָה וְהַשְׂכֵּל.","Grant us from You knowledge, understanding and insight."],
      healing:chabad?["וְהַעֲלֵה אֲרוּכָה וּמַרְפֵּא לְכָל תַּחֲלוּאֵינוּ וּלְכָל מַכְאוֹבֵינוּ וּלְכָל מַכּוֹתֵינוּ, כִּי אֵל רוֹפֵא רַחֲמָן וְנֶאֱמָן אָתָּה.","Bring restoration and healing to all our illnesses, pains and wounds, for You are a compassionate and faithful healing God."]:["וְהַעֲלֵה רְפוּאָה שְׁלֵמָה לְכָל מַכּוֹתֵינוּ, כִּי אֵל מֶלֶךְ רוֹפֵא נֶאֱמָן וְרַחֲמָן אָתָּה.","Bring complete healing to all our wounds, for You are God, King, faithful and compassionate healer."],
      rain:c.rainOn===null?["[יש לבחור נוסח עונתי]","[Choose the rain setting before praying]"]:c.rainOn?A.rain:A.summer,
      yaaleh:c.rc||c.chol?A.yaaleh.map((s,i)=>s.replace("{occasion}",season[i])):empty,
      hanissim:c.kish||c.purim?A.hanissim.map((s,i)=>s+" "+(c.kish?A.chanukah:A.purim)[i]):empty,fast:empty
    };
    function fill(text,i){return text.replace(/\{(\w+)\}/g,(_,key)=>tokens[key]?tokens[key][i]:"").replace(/ {2,}/g," ").trim()}
    const result={...b,hebrew:fill(b.hebrew,0),english:fill(b.english,1)};
    if(c.tenDays&&b.id==="kedusha"){result.endingHe="הַמֶּלֶךְ הַקָּדוֹשׁ";result.endingEn="the holy King"}
    if(c.tenDays&&b.id==="justice"){result.endingHe="הַמֶּלֶךְ הַמִּשְׁפָּט";result.endingEn="the King of judgment"}
    if(chabad&&b.id==="hear"){result.hebrew=result.hebrew.replace("חוּס וְרַחֵם עָלֵינוּ","אָב הָרַחֲמָן רַחֵם עָלֵינוּ");result.english=result.english.replace("spare us and have compassion on us","Father of compassion, have compassion on us")}
    return result;
  }
  const blocks=(he,en)=>'<div class="prayer-block"><h5>Hebrew</h5><p class="hebrew-text" lang="he" dir="rtl">'+esc(he)+'</p></div><div class="prayer-block"><h5>English translation</h5><p class="english-text">'+esc(en)+'</p></div>';
  const formatName=p=>p.name+" "+(p.relation==="bat"?"בת":"בן")+" "+p.mother;
  function refuah(){
    const active=prefs.people.filter(p=>p.active);
    const names=active.map(formatName).join(", ");
    let html='<details class="mincha-refuah" data-refuah-details'+(prefs.expanded?' open':'')+'><summary>Optional prayer for healing · '+active.length+' saved '+(active.length===1?'name':'names')+'</summary>'+
      '<p class="mincha-help">Personal petition (draft). Review placement and wording with your rav. Names are stored on this device only.</p>'+
      blocks("יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתִּשְׁלַח רְפוּאָה שְׁלֵמָה לְ"+(names? " "+names:"כָל חוֹלֵי יִשְׂרָאֵל")+", בְּתוֹךְ שְׁאָר חוֹלֵי יִשְׂרָאֵל.","May it be Your will, Adonai my God and God of my ancestors, to send complete healing to "+(names||"all the sick of Israel")+", among the other sick of Israel.")+
      '<div class="refuah-manager"><h4>My Refuah List</h4>';
    for(const p of prefs.people){
      html+='<div class="refuah-person"><label><input type="checkbox" data-person-active="'+esc(p.id)+'"'+(p.active?' checked':'')+'><span dir="auto">'+esc(formatName(p))+'</span></label><button type="button" class="text-button" data-person-remove="'+esc(p.id)+'" aria-label="Remove '+esc(p.name)+'">Remove</button></div>';
    }
    html+='<form data-refuah-form><label>Hebrew name or transliteration<input name="person" maxlength="120" dir="auto" autocomplete="off" required></label><label>Relationship<select name="relation"><option value="ben">Ben · בן</option><option value="bat">Bat · בת</option></select></label><label>Mother’s Hebrew name<input name="mother" maxlength="120" dir="auto" autocomplete="off" required></label><button type="submit" class="refuah-add">Add name</button></form><p class="mincha-help" role="status">'+(storageOK?"No account or upload required. Clearing browser data removes saved names.":"Local storage is unavailable; changes may be lost when the app closes.")+'</p></div></details>';
    return html;
  }
  function amidah(c,edition){
    const pending=c.fast?'<p class="content-status">Public fast detected. Aneinu and (when applicable) Nachem require editorial review and are not inserted yet. Use a verified siddur for fast-day Mincha.</p>':"";
    return pending+'<p class="section-intro">Silent weekday Amidah — 19 blessings, shared-core review draft with selected edition variants. Repetition, Kedushah and complete nusach differences are not yet included.</p>'+
      blocks("אֲדֹנָי שְׂפָתַי תִּפְתָּח וּפִי יַגִּיד תְּהִלָּתֶךָ.","Lord, open my lips and my mouth will declare Your praise.")+
      T.blessings.map((b,i)=>{
        const x=replaceTokens(b,c,edition);
        return '<section class="prayer-entry"><h4 class="prayer-title">'+(i+1)+'. '+esc(x.title)+' <span lang="he" dir="rtl">'+esc(x.heTitle)+'</span></h4>'+blocks(x.hebrew,x.english)+(x.id==="healing"?refuah():"")+blocks("בָּרוּךְ אַתָּה יְיָ, "+x.endingHe+".","Blessed are You, Adonai, "+x.endingEn+".")+'</section>';
      }).join("")+'<section class="prayer-entry"><h4 class="prayer-title">'+esc(T.closing.title)+'</h4>'+blocks(T.closing.hebrew,T.closing.english)+'</section>';
  }
  function section(index,edition,readMode,renderPrayer,ashrei) {
    const c=ctx(edition), header=(readMode!=="continuous"||index===0)?controls(edition):"";
    if(c.blocked)return header+'<p class="content-status"><strong>Weekday Mincha not shown.</strong> '+esc(c.blockReason)+' Use a reviewed siddur for this service.</p>';
    if(index===0)return header+'<p class="section-intro">Weekday Mincha opens with Ashrei. Half Kaddish follows where applicable; see the Kaddish section. Chabad opening customs and communal sequence remain under review.</p>'+ashrei.map(renderPrayer).join("");
    if(index===1)return header+amidah(c,edition);
    if(index===2)return header+(c.omit?'<p class="content-status"><strong>Tachanun omitted</strong> for the selected calendar/custom setting. Local circumstances may differ; override under Prayer date and customs.</p>':'<p class="content-status"><strong>Tachanun is scheduled.</strong> The complete '+esc(edition==="chabad"?"Chabad":"Ashkenazi")+' text and individual versus minyan instructions are still being prepared. Please use a verified siddur for this section.</p>');
    if(index===3)return header+T.aleinu.map(renderPrayer).join("")+'<p class="section-intro">See the dedicated Kaddish section for concluding Kaddish where applicable; service order remains under review.</p>';
    return header;
  }
  function wire(container,rerender){
    container.addEventListener("change",e=>{
      const key=e.target.dataset.minchaSetting;
      if(key){if(key==="date"){try{C.civilDate(e.target.value);date=e.target.value}catch{return}}else if(Object.hasOwn(defaults,key)){prefs[key]=e.target.value;save()}rerender();return}
      if(e.target.dataset.personActive){const p=prefs.people.find(p=>p.id===e.target.dataset.personActive);if(p){p.active=e.target.checked;save();rerender()}}
    });
    container.addEventListener("click",e=>{
      const b=e.target.closest("[data-person-remove]"); if(b){prefs.people=prefs.people.filter(p=>p.id!==b.dataset.personRemove);save();rerender()}
    });
    container.addEventListener("submit",e=>{
      if(!e.target.matches("[data-refuah-form]"))return;
      e.preventDefault();const f=new FormData(e.target), name=String(f.get("person")||"").trim(),mother=String(f.get("mother")||"").trim(),relation=f.get("relation");
      if(!name||!mother||!["ben","bat"].includes(relation))return;
      prefs.people.push({id:root.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),name,mother,relation,active:true});
      prefs.expanded=true;save();rerender();
    });
    container.addEventListener("toggle",e=>{
      if(e.target.matches?.("[data-calendar-details]")&&e.target.isConnected)settingsExpanded=e.target.open;
      if(e.target.matches?.("[data-refuah-details]")&&e.target.isConnected&&prefs.expanded!==e.target.open){prefs.expanded=e.target.open;save()}
    },true);
  }
  root.SiddurMincha={section,wire,replaceTokens,controls,refuah};
})(typeof window!=="undefined"?window:globalThis);
