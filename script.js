let DATA={};let LANG="mr";
const $=s=>document.querySelector(s);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=(o,mr,en)=>LANG==="mr"?(o?.[mr]||o?.[en]||""):(o?.[en]||o?.[mr]||"");
function setText(id,t){const e=document.getElementById(id);if(e)e.textContent=t||""}
function empty(msg){return `<div class="empty">${safe(msg)}</div>`}
function card(title,desc,meta="",photo="",link=""){return `<article class="card"><div class="card-img">${photo?`<img src="${safe(photo)}" alt="${safe(title)}" loading="lazy">`:"⌂"}</div><div class="card-content">${meta?`<div class="meta">${safe(meta)}</div>`:""}<h3>${safe(title)}</h3><p>${safe(desc||"")}</p>${link?`<a class="more" href="${safe(link)}" target="_blank" rel="noopener">${LANG==="mr"?"अधिक माहिती ↗":"More information ↗"}</a>`:""}</div></article>`}
function render(){
 const v=DATA.village||{},h=DATA.hero||{};
 setText("gpName",val(v,"name_mr","name_en"));setText("locationLine",`${val(v,"taluka_mr","taluka_en")}, ${val(v,"district_mr","district_en")}`);
 setText("department",`${val(v,"state_mr","state_en")} • ${val(v,"department_mr","department_en")}`);
 setText("govline",`${val(v,"state_mr","state_en")} • ${val(v,"department_mr","department_en")}`);
 setText("welcome",val(h,"welcome_mr","welcome_en"));setText("intro",val(h,"intro_mr","intro_en"));
 setText("tickerText",val(h,"announcement_mr","announcement_en"));setText("footerName",val(v,"name_mr","name_en"));
 setText("footerTagline",val(v,"tagline_mr","tagline_en"));setText("footerAddress",val(v,"office_address_mr","office_address_en"));
 setText("footerPhone",v.phone?`${LANG==="mr"?"दूरध्वनी":"Phone"}: ${v.phone}`:"");setText("footerEmail",v.email?`Email: ${v.email}`:"");
 setText("footerHours",val(v,"office_hours_mr","office_hours_en"));setText("aboutIntro",LANG==="mr"?"गावाचा इतिहास, ग्रामपंचायत रचना, पदाधिकारी व जबाबदाऱ्या यांची माहिती येथे अद्ययावत केली जाईल.":"Village history, Panchayat structure, elected representatives and responsibilities will be updated here.");
 setText("financeIntro",val(DATA.finance,"intro_mr","intro_en"));setText("grievanceIntro",val(DATA.grievance,"intro_mr","intro_en"));
 $("#grievanceLink").href=DATA.grievance?.portal_link||"#contact";
 $("#facts").innerHTML=(DATA.villageFacts||[]).map(f=>`<div class="fact"><span>${safe(val(f,"label_mr","label_en"))}</span><b>${safe(f.value||"—")}</b></div>`).join("");
 const works=DATA.developmentWorks||[];$("#worksGrid").innerHTML=works.length?works.map(x=>card(val(x,"title_mr","title_en"),val(x,"details_mr","details_en"),[x.location,x.year,x.status].filter(Boolean).join(" • "),x.photo,x.link)).join(""):empty(LANG==="mr"?"विकासकामांची माहिती Admin Panel मधून जोडली जाईल.":"Development works will appear here after being added in the Admin Panel.");
 const init=DATA.initiatives||[];$("#initiativesGrid").innerHTML=init.length?init.map(x=>card(val(x,"title_mr","title_en"),val(x,"details_mr","details_en"),[x.location,x.date].filter(Boolean).join(" • "),x.photo)).join(""):empty(LANG==="mr"?"नवीन उपक्रमांचे फोटो व माहिती Admin Panel मधून जोडली जाईल.":"New initiatives and photos will appear here after being added in the Admin Panel.");
 $("#schemesGrid").innerHTML=(DATA.schemes||[]).map(x=>card(val(x,"name_mr","name_en"),val(x,"details_mr","details_en"),"", "",x.link)).join("");
 const notices=(DATA.notices||[]).slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
 $("#noticesList").innerHTML=notices.map(n=>{const d=n.date?new Date(n.date+"T00:00:00"):null;return `<article class="notice-item"><div class="notice-date"><b>${d?d.getDate():"—"}</b><span>${d?d.toLocaleDateString(LANG==="mr"?"mr-IN":"en-US",{month:"short"}):""}</span></div><div class="notice-text"><h3>${safe(val(n,"title_mr","title_en"))}${n.pinned?" 📌":""}</h3><p>${safe(val(n,"body_mr","body_en"))}</p></div>${n.attachment?`<a href="${safe(n.attachment)}" target="_blank" rel="noopener">PDF ↗</a>`:""}</article>`}).join("")||empty(LANG==="mr"?"सध्या सूचना उपलब्ध नाहीत.":"No notices yet.");
 $("#servicesGrid").innerHTML=(DATA.citizenServices||[]).map(x=>`<article class="service"><h3>${safe(val(x,"name_mr","name_en"))}</h3><p>${safe(val(x,"details_mr","details_en"))}</p>${x.link?`<a href="${safe(x.link)}" target="_blank" rel="noopener">${LANG==="mr"?"सेवा उघडा ↗":"Open service ↗"}</a>`:""}</article>`).join("");
 $("#cultureGrid").innerHTML=(DATA.villageCulture||[]).map(x=>card(val(x,"name_mr","name_en"),val(x,"details_mr","details_en"))).join("");
 const mini=(arr)=>arr.map(x=>`<div class="mini-card"><b>${safe(val(x,"name_mr","name_en"))}</b><p>${safe(val(x,"details_mr","details_en"))}</p></div>`).join("")||empty("");
 $("#infraGrid").innerHTML=mini(DATA.infrastructure||[]);$("#environmentGrid").innerHTML=mini(DATA.environment||[]);
 $("#employmentGrid").innerHTML=mini(DATA.employment||[]);$("#educationGrid").innerHTML=mini(DATA.education||[]);
 document.documentElement.lang=LANG;
 document.querySelectorAll("[data-mr][data-en]").forEach(el=>el.textContent=LANG==="mr"?el.dataset.mr:el.dataset.en);
 $("#langToggle").textContent=LANG==="mr"?"English":"मराठी";
 setText("heroPill",LANG==="mr"?"आपले अधिकृत ग्रामपंचायत संकेतस्थळ":"Official Gram Panchayat Website");
 setText("serviceBtn",LANG==="mr"?"नागरिक सेवा पहा →":"Citizen Services →");setText("workBtn",LANG==="mr"?"विकासकामे ↗":"Development Works ↗");
 setText("noticeLabel",LANG==="mr"?"ताजी सूचना":"LATEST");setText("allNotices",LANG==="mr"?"सर्व सूचना →":"All notices →");
}
async function load(){try{const r=await fetch("data/site.json",{cache:"no-store"});if(!r.ok)throw new Error("site data not found");DATA=await r.json();render()}catch(e){console.error(e);$("#intro").textContent="वेबसाइटची माहिती लोड झाली नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा."}}
$("#langToggle").addEventListener("click",()=>{LANG=LANG==="mr"?"en":"mr";render()});
$("#menuToggle").addEventListener("click",()=>$("#navLinks").classList.toggle("open"));
document.querySelectorAll(".navlinks a").forEach(a=>a.addEventListener("click",()=>$("#navLinks").classList.remove("open")));
$("#searchForm").addEventListener("submit",e=>{e.preventDefault();const q=$("#searchInput").value.trim().toLocaleLowerCase();if(!q){$("#searchResults").textContent=LANG==="mr"?"शोधण्यासाठी शब्द लिहा.":"Enter a search term.";return}const text=document.body.innerText.toLocaleLowerCase();$("#searchResults").textContent=text.includes(q)?(LANG==="mr"?"हा शब्द संकेतस्थळावर आढळतो. संबंधित विभाग पाहा.":"This term appears on the portal. Please review the relevant section."):(LANG==="mr"?"माहिती आढळली नाही.":"No matching information found.")});
$("#year").textContent=new Date().getFullYear();$("#dateToday").textContent=new Date().toLocaleDateString("mr-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
load();