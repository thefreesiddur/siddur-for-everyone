// Offline daytime Hebrew calendar for the weekday Mincha review build.
// Uses the device's civil date; the selected date is always the daylight service date.
(function (root) {
  "use strict";
  const fmt = new Intl.DateTimeFormat("en-US-u-ca-hebrew", {timeZone:"UTC",year:"numeric",month:"long",day:"numeric"});
  function localDate(now = new Date()) {
    return [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
  }
  function civilDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error("Invalid civil date");
    const date = new Date(iso+"T12:00:00Z");
    if (!Number.isFinite(+date) || date.toISOString().slice(0,10)!==iso) throw new Error("Invalid civil date");
    return date;
  }
  function hebrew(date) {
    const p = Object.fromEntries(fmt.formatToParts(date).map(x=>[x.type,x.value]));
    return {day:Number(p.day),month:({Heshvan:"Cheshvan",Tishrei:"Tishri",Tamuz:"Tammuz"}[p.month]||p.month),year:Number(p.year)};
  }
  function shift(date,n) { return new Date(+date+n*86400000); }
  function isLeap(y) { return y%4===0 && (y%100!==0 || y%400===0); }
  function isPurimMonth(m) { return m==="Adar" || m==="Adar II"; }
  function context(iso, {region="diaspora",purimCity="unwalled",edition="ashkenaz",tachanun="auto",rain="auto",dew="custom"}={}) {
    const d=civilDate(iso), h=hebrew(d), t=hebrew(shift(d,1));
    const {day,month,year}=h, weekday=d.getUTCDay();
    const kish=Array.from({length:8},(_,i)=>hebrew(shift(d,-i))).some(x=>x.month==="Kislev"&&x.day===25);
    const rc=(day===1&&month!=="Tishri")||day===30;
    const purim=isPurimMonth(month)&&day===(purimCity==="walled"?15:14);
    const triplePurim=isPurimMonth(month)&&purimCity==="walled"&&[14,15,16].includes(day)&&((weekday-day+15+14)%7===6);
    const rh=month==="Tishri"&&day<=2;
    const yk=month==="Tishri"&&day===10;
    const holiday=(month==="Tishri"&&([15,22].includes(day)||(region==="diaspora"&&[16,23].includes(day))))||
      (month==="Nisan"&&([15,21].includes(day)||(region==="diaspora"&&[16,22].includes(day))))||
      (month==="Sivan"&&(day===6||(region==="diaspora"&&day===7)));
    const chol=(month==="Tishri"&&day>=(region==="diaspora"?17:16)&&day<=21)||
      (month==="Nisan"&&day>=(region==="diaspora"?17:16)&&day<=20);
    const winter=(month==="Tishri"&&day>=22)||["Cheshvan","Kislev","Tevet","Shevat","Adar","Adar I","Adar II"].includes(month)||(month==="Nisan"&&day<15);
    const spring=["Tevet","Shevat","Adar","Adar I","Adar II"].includes(month)||(month==="Nisan"&&day<15);
    const gYear=d.getUTCFullYear(), gMonth=d.getUTCMonth()+1, gDay=d.getUTCDate();
    const rainSupported=region==="israel"||(gYear>=2000&&gYear<=2099);
    const rainDefault=region==="israel"?(spring||(month==="Cheshvan"&&day>=7)||month==="Kislev"):
      (winter&&(gMonth<=6||(gMonth===12&&gDay>=(isLeap(gYear+1)?6:5))));
    const rainOn=rain==="winter"?true:rain==="summer"?false:rainSupported?rainDefault:null;
    const tenDays=month==="Tishri"&&day<=10;
    const labels=[];
    if(rc)labels.push("Rosh Chodesh");
    if(kish)labels.push("Chanukah");
    if(purim)labels.push("Purim");
    if(chol)labels.push("Chol HaMoed");
    if(tenDays)labels.push("Ten Days of Repentance");
    if(rh)labels.push("Rosh Hashanah");
    if(yk)labels.push("Yom Kippur");
    const fast=(month==="Tevet"&&day===10)||
      (month==="Tishri"&&(day===3&&weekday!==6||day===4&&weekday===0))||
      (month==="Tammuz"&&(day===17&&weekday!==6||day===18&&weekday===0))||
      (month==="Av"&&(day===9&&weekday!==6||day===10&&weekday===0))||
      (isPurimMonth(month)&&(day===13&&weekday!==6||day===11&&weekday===4));
    if(fast)labels.push("Public fast");
    const tomorrowRC=t.day===1&&t.month!=="Tishri"||t.day===30;
    const commonOmit=weekday===5||rc||tomorrowRC||kish||(month==="Kislev"&&day===24)||
      month==="Nisan"||chol||(month==="Tishri"&&day>=9)||(month==="Shevat"&&[14,15].includes(day))||
      (isPurimMonth(month)&&day>=13&&day<=15)||(month==="Adar I"&&[14,15].includes(day))||
      (month==="Iyar"&&[14,17,18].includes(day))||
      (month==="Sivan"&&day<=7)||(month==="Av"&&([8,9,14,15].includes(day)||(day===10&&weekday===0)))||
      (month==="Elul"&&day===29);
    const chabadOmit=edition==="chabad"&&((month==="Cheshvan"&&day<=2)||(month==="Kislev"&&[9,10,18,19,20].includes(day))||
      (month==="Sivan"&&day<=12)||(month==="Tammuz"&&[11,12,13].includes(day)));
    const omit=tachanun==="omit"||tachanun==="auto"&&(commonOmit||chabadOmit);
    return {iso,day,month,year,weekday,labels,rc,kish,purim,chol,tenDays,winter,
      rainOn,rainSupported,dew:dew==="yes"||dew==="custom"&&edition==="chabad",
      omit,fast,blocked:weekday===6||rh||yk||holiday||triplePurim,
      blockReason:triplePurim?"Purim Meshulash requires a separate reviewed service.":weekday===6?"Shabbat Mincha requires a different Amidah.":"Festival Mincha requires a different Amidah."};
  }
  const api={localDate,civilDate,context};
  root.SiddurCalendar=api;
  if(typeof module!=="undefined") module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
