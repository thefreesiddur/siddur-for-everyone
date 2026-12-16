const assert=require("node:assert/strict");
global.localStorage={value:null,getItem(){return this.value},setItem(k,v){this.value=v}};
const C=require("./mincha-calendar.js");const T=require("./mincha-text.js");require("./mincha.js");
const M=global.SiddurMincha;
function date(year,month,day){for(let t=Date.UTC(year,0,1,12);t<Date.UTC(year+1,0,1,12);t+=86400000){const iso=new Date(t).toISOString().slice(0,10),c=C.context(iso);if(c.month===month&&c.day===day)return iso}throw Error("date not found: "+month+" "+day)}
assert.equal(T.blessings.length,19);
const normal=C.context("2026-12-16");assert.equal(normal.rainOn,true);assert.equal(normal.kish,false);
const chanukah=C.context("2026-12-07");assert.equal(chanukah.kish,true);assert.equal(chanukah.omit,true);
assert.equal(C.context("2026-12-12").kish,true);assert.equal(C.context("2026-12-13").kish,false);
assert.equal(C.context("2026-12-04").rainOn,false);assert.equal(C.context("2026-12-05").rainOn,true);
assert.equal(C.context("2027-12-05").rainOn,false);assert.equal(C.context("2027-12-06").rainOn,true);
assert.equal(C.context("2026-12-19").blocked,true);
const rc=C.context(date(2027,"Shevat",1));assert.equal(rc.rc,true);assert.equal(rc.omit,true);
const chol=C.context(date(2027,"Nisan",16),{region:"israel"});assert.equal(chol.chol,true);
assert.equal(C.context(date(2027,"Nisan",16),{region:"diaspora"}).blocked,true);
assert.equal(C.context(date(2027,"Adar II",14)).purim,true);
assert.equal(C.context(date(2027,"Adar I",14)).purim,false);
assert.equal(C.context(date(2027,"Adar II",15),{purimCity:"walled"}).purim,true);
assert.equal(C.context(date(2027,"Tishri",6)).tenDays,true);
assert.equal(C.context(date(2026,"Cheshvan",7),{region:"israel"}).rainOn,true);
assert.equal(C.context(date(2026,"Cheshvan",6),{region:"israel"}).rainOn,false);
assert.equal(C.context("2026-12-07",{tachanun:"say"}).omit,false);
assert.equal(C.context("2026-12-16",{rain:"summer"}).rainOn,false);
const get=id=>T.blessings.find(b=>b.id===id);
for(const edition of ["chabad","ashkenaz"]){for(const c of [normal,chanukah,rc,chol,C.context(date(2027,"Tishri",6)),C.context(date(2027,"Adar II",14))]){
  for(const b of T.blessings){const r=M.replaceTokens(b,c,edition);assert(!/\{\w+\}/.test(r.hebrew+r.english));assert(r.hebrew&&r.endingHe)}
}}
assert(M.replaceTokens(get("thanks"),chanukah,"ashkenaz").hebrew.includes("מַתִּתְיָהוּ"));
assert(!M.replaceTokens(get("thanks"),normal,"ashkenaz").hebrew.includes("מַתִּתְיָהוּ"));
assert(M.replaceTokens(get("service"),rc,"ashkenaz").hebrew.includes("יַעֲלֶה"));
assert(M.refuah().includes("My Refuah List"));
const listeners={};M.wire({addEventListener:(type,fn)=>{listeners[type]=fn}},()=>{});
global.FormData=class { constructor(form){this.form=form}get(x){return this.form[x]} };
listeners.submit({target:{matches:()=>true,person:"<test>",mother:"Example",relation:"ben"},preventDefault(){}});
assert.equal(JSON.parse(localStorage.value).people.length,1);
assert(M.refuah().includes("&lt;test&gt;"));assert(!M.refuah().includes("<test>"));
let person=JSON.parse(localStorage.value).people[0];
listeners.change({target:{dataset:{personActive:person.id},checked:false}});
assert.equal(JSON.parse(localStorage.value).people[0].active,false);
listeners.click({target:{closest:()=>({dataset:{personRemove:person.id}})}});
assert.equal(JSON.parse(localStorage.value).people.length,0);
console.log("Mincha calendar, seasonal text, private list and escaping tests passed.");
