(function(){
const DEF={"h1": "सरकारी काम के सभी ज़रूरी लिंक", "items": [{"cat": "पहचान पत्र और प्रमाण पत्र", "n": "आधार", "d": "डाउनलोड, पता अपडेट", "u": "https://myaadhaar.uidai.gov.in", "k": "aadhaar", "top": false}, {"cat": "पहचान पत्र और प्रमाण पत्र", "n": "पैन कार्ड", "d": "नया पैन, सुधार", "u": "https://www.protean-tinpan.com", "k": "pan", "top": false}, {"cat": "पहचान पत्र और प्रमाण पत्र", "n": "वोटर कार्ड", "d": "पंजीकरण, सुधार", "u": "https://voters.eci.gov.in", "k": "voter id", "top": false}, {"cat": "पहचान पत्र और प्रमाण पत्र", "n": "पासपोर्ट", "d": "आवेदन, अपॉइंटमेंट", "u": "https://www.passportindia.gov.in", "k": "passport", "top": false}, {"cat": "पहचान पत्र और प्रमाण पत्र", "n": "जन्म / मृत्यु प्रमाण पत्र", "d": "नागरिक पंजीकरण", "u": "https://dc.crsorgi.gov.in", "k": "birth death certificate", "top": false}, {"cat": "पहचान पत्र और प्रमाण पत्र", "n": "DigiLocker", "d": "दस्तावेज़ ऑनलाइन रखें", "u": "https://www.digilocker.gov.in", "k": "digilocker", "top": false}, {"cat": "योजनाएँ", "n": "myScheme", "d": "आपके लिए कौन सी योजना", "u": "https://www.myscheme.gov.in", "k": "yojana scheme", "top": false}, {"cat": "योजनाएँ", "n": "राशन कार्ड (NFSA)", "d": "खाद्य सुरक्षा", "u": "https://nfsa.gov.in", "k": "ration", "top": false}, {"cat": "योजनाएँ", "n": "PM किसान", "d": "किस्त की स्थिति", "u": "https://pmkisan.gov.in", "k": "kisan farmer", "top": false}, {"cat": "योजनाएँ", "n": "आयुष्मान कार्ड", "d": "पात्रता, कार्ड", "u": "https://beneficiary.nha.gov.in", "k": "ayushman health", "top": false}, {"cat": "योजनाएँ", "n": "PM आवास (ग्रामीण)", "d": "गाँव के लिए", "u": "https://pmayg.nic.in", "k": "awas house", "top": false}, {"cat": "योजनाएँ", "n": "PM आवास (शहरी)", "d": "शहर के लिए", "u": "https://pmaymis.gov.in", "k": "awas house", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "e-Shram", "d": "असंगठित मज़दूर पंजीकरण", "u": "https://eshram.gov.in", "k": "shram labour", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "EPFO", "d": "PF पासबुक, क्लेम", "u": "https://www.epfindia.gov.in", "k": "pf epf", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "छात्रवृत्ति", "d": "National Scholarship Portal", "u": "https://scholarships.gov.in", "k": "scholarship", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "NCS", "d": "नौकरी खोजें", "u": "https://www.ncs.gov.in", "k": "job naukri", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "SSC", "d": "भर्ती परीक्षाएँ", "u": "https://ssc.gov.in", "k": "ssc job", "top": false}, {"cat": "नौकरी और पढ़ाई", "n": "UPSC", "d": "सिविल सेवा व अन्य", "u": "https://upsc.gov.in", "k": "upsc job", "top": false}, {"cat": "गाड़ी, यात्रा और टैक्स", "n": "ड्राइविंग लाइसेंस", "d": "लर्नर, नया, नवीनीकरण", "u": "https://sarathi.parivahan.gov.in", "k": "driving licence dl", "top": false}, {"cat": "गाड़ी, यात्रा और टैक्स", "n": "वाहन सेवाएँ", "d": "RC और अन्य", "u": "https://parivahan.gov.in", "k": "vehicle rc", "top": false}, {"cat": "गाड़ी, यात्रा और टैक्स", "n": "ई-चालान", "d": "चालान देखें, भरें", "u": "https://echallan.parivahan.gov.in", "k": "challan", "top": false}, {"cat": "गाड़ी, यात्रा और टैक्स", "n": "रेल टिकट", "d": "IRCTC", "u": "https://www.irctc.co.in", "k": "train irctc", "top": false}, {"cat": "गाड़ी, यात्रा और टैक्स", "n": "इनकम टैक्स", "d": "रिटर्न, रिफंड", "u": "https://www.incometax.gov.in", "k": "income tax itr", "top": false}, {"cat": "शिकायत और सहायता", "n": "सरकारी शिकायत", "d": "CPGRAMS", "u": "https://pgportal.gov.in", "k": "complaint shikayat", "top": false}, {"cat": "शिकायत और सहायता", "n": "साइबर अपराध", "d": "ऑनलाइन ठगी की रिपोर्ट", "u": "https://cybercrime.gov.in", "k": "cyber fraud", "top": false}, {"cat": "शिकायत और सहायता", "n": "उपभोक्ता हेल्पलाइन", "d": "खरीदारी की शिकायत", "u": "https://consumerhelpline.gov.in", "k": "consumer", "top": false}, {"cat": "शिकायत और सहायता", "n": "RTI ऑनलाइन", "d": "सूचना का अधिकार", "u": "https://rtionline.gov.in", "k": "rti", "top": false}, {"cat": "शिकायत और सहायता", "n": "UMANG", "d": "कई सेवाएँ एक जगह", "u": "https://web.umang.gov.in", "k": "umang", "top": false}]};
let S;
const menu=document.querySelector('.admin-menu'), li=document.createElement('li');
li.innerHTML='<a data-page="sarkari">🏛️ Sarkari Links</a>';menu.appendChild(li);
const sec=document.createElement('section');sec.id='page-sarkari';sec.className='admin-section';
sec.innerHTML='<div class="admin-card"><h3>🏛️ Sarkari Links Page</h3><p class="hint">शीर्षक और लिंक बदलें, फिर Save दबाएँ। ⭐ वाले लिंक ऊपर बड़े बटन बनेंगे।</p><div class="setting-row"><label>पेज का शीर्षक</label><input id="skTitle"></div><div id="skRows"></div><button class="btn-add-row" id="skAdd">➕ Add Link</button> <button class="btn-save" id="skSave">💾 Save Sarkari Links</button></div>';
document.querySelector('.admin-content').appendChild(sec);
const $=id=>document.getElementById(id);
function input(x,key,ph,cls){const i=document.createElement('input');i.value=x[key]||'';i.placeholder=ph;i.className=cls;i.oninput=()=>x[key]=i.value;return i;}
function draw(){
  $('skTitle').value=S.h1;$('skRows').textContent='';
  S.items.forEach((x,n)=>{
    const r=document.createElement('div');r.className='link-row';
    const star=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!x.top;c.onchange=()=>x.top=c.checked;star.append(c,' ⭐');
    const del=document.createElement('button');del.className='btn-del';del.textContent='🗑️';del.onclick=()=>{if(confirm('Delete?')){S.items.splice(n,1);draw();}};
    r.append(input(x,'cat','श्रेणी','lbl'),input(x,'n','नाम','lbl'),input(x,'d','विवरण','lbl'),input(x,'u','URL','url'),input(x,'k','खोज के शब्द','lbl'),star,del);
    $('skRows').appendChild(r);
  });
}
li.firstChild.onclick=()=>{S=S||JSON.parse(JSON.stringify(siteData.sarkari||DEF));showPage('sarkari');$('pageTitle').textContent='🏛️ Sarkari Links';draw();};
$('skTitle').oninput=e=>S.h1=e.target.value;
$('skAdd').onclick=()=>{S.items.push({cat:'',n:'',d:'',u:'',k:'',top:false});draw();};
$('skSave').onclick=()=>{S.items=S.items.filter(x=>x.n&&x.u);S.date=new Date().toLocaleDateString('hi-IN',{day:'numeric',month:'long',year:'numeric'});saveSiteData({sarkari:S});draw();};
/* login के तुरंत बाद saved data load करें, वरना खाली editor save होकर data मिटा सकता है */
const oldShow=window.showAdmin;
window.showAdmin=async function(){oldShow();await loadSiteData();};
})();

/* AI Teacher Lessons editor */
(function(){
const DEF=[{"sub": "हिंदी", "show": "अ से अनार\nआ से आम\nइ से इमली", "text": "अ से अनार। आ से आम। इ से इमली। मेरे साथ बोलो।", "video": "hindi-1.mp4"}, {"sub": "हिंदी", "show": "क से कबूतर\nख से खरगोश\nग से गमला", "text": "क से कबूतर। ख से खरगोश। ग से गमला।", "video": "hindi-2.mp4"}, {"sub": "English", "show": "A - Apple\nB - Ball\nC - Cat", "text": "A for Apple. B for Ball. C for Cat.", "video": "english-1.mp4"}, {"sub": "English", "show": "Sun, Moon, Star", "text": "Sun means सूरज. Moon means चाँद. Star means तारा.", "video": "english-2.mp4"}, {"sub": "गणित", "show": "1 2 3 4 5\n6 7 8 9 10", "text": "गिनती बोलो। एक, दो, तीन, चार, पाँच, छह, सात, आठ, नौ, दस।", "video": "maths-1.mp4"}, {"sub": "गणित", "show": "🍎🍎 + 🍎 = 3", "text": "दो सेब और एक सेब, कुल तीन सेब। इसे जोड़ कहते हैं।", "video": "maths-2.mp4"}, {"sub": "गणित", "show": "5 - 2 = 3", "text": "पाँच में से दो निकालो तो तीन बचते हैं। इसे घटाना कहते हैं।", "video": "maths-3.mp4"}, {"sub": "पर्यावरण", "show": "🌱 पौधे को चाहिए:\nपानी, धूप, हवा", "text": "पौधे को बढ़ने के लिए पानी, धूप और हवा चाहिए।", "video": "evs-1.mp4"}, {"sub": "पर्यावरण", "show": "🧼 खाने से पहले\nहाथ धोओ", "text": "खाना खाने से पहले साबुन से हाथ धोना चाहिए।", "video": "evs-2.mp4"}];
let A;
const $=id=>document.getElementById(id), li=document.createElement('li');
li.innerHTML='<a data-page="lessons">🎓 AI Teacher Lessons</a>';document.querySelector('.admin-menu').appendChild(li);
const sec=document.createElement('section');sec.id='page-lessons';sec.className='admin-section';
sec.innerHTML='<div class="admin-card"><h3>🎓 AI Teacher Lessons</h3><p class="hint">हर पाठ में: विषय, बोर्ड पर लिखावट, टीचर क्या बोले, और वीडियो फ़ाइल का नाम (वैकल्पिक)।</p><div id="lsRows"></div><button class="btn-add-row" id="lsAdd">➕ Add Lesson</button> <button class="btn-save" id="lsSave">💾 Save Lessons</button></div>';
document.querySelector('.admin-content').appendChild(sec);
function draw(){
  $('lsRows').textContent='';
  A.forEach((x,n)=>{
    const r=document.createElement('div');r.className='link-row';
    [['sub','विषय','input'],['show','बोर्ड पर','textarea'],['text','टीचर क्या बोले','textarea'],['video','वीडियो, जैसे hindi-3.mp4','input']].forEach(([k,ph,tag])=>{
      const e=document.createElement(tag);e.value=x[k]||'';e.placeholder=ph;e.style.cssText='flex:1 1 100%;padding:8px;font:inherit';e.oninput=()=>x[k]=e.value;r.appendChild(e);});
    const del=document.createElement('button');del.className='btn-del';del.textContent='🗑️';del.onclick=()=>{if(confirm('Delete?')){A.splice(n,1);draw();}};
    r.appendChild(del);$('lsRows').appendChild(r);
  });
}
li.firstChild.onclick=()=>{A=A||JSON.parse(JSON.stringify(siteData.aiLessons||DEF));showPage('lessons');$('pageTitle').textContent='🎓 AI Teacher Lessons';draw();};
$('lsAdd').onclick=()=>{A.push({sub:'',show:'',text:'',video:''});draw();$('lsRows').lastChild.scrollIntoView();};
$('lsSave').onclick=()=>{A=A.filter(x=>x.sub.trim()&&x.text.trim());saveSiteData({aiLessons:A});draw();};
})();

/* सुरक्षित लॉगिन: Firebase Authentication */
(function(){
const err=document.getElementById('loginError');
const show=m=>{err.textContent=m;err.classList.add('show')};
window.handleLogin=e=>{e.preventDefault();show('लोड हो रहा है, दोबारा दबाएँ');};
const u=document.getElementById('loginUsername');u.type='email';u.placeholder='Email';
const hint=document.querySelector('.login-box form + p');if(hint)hint.remove();
function lock(){localStorage.removeItem('dreamjosh_admin_session');document.getElementById('adminWrapper').classList.remove('active');document.getElementById('loginScreen').style.display='flex';}
lock();
const sc=document.createElement('script');sc.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js';
sc.onload=()=>{const auth=firebase.auth();
 window.handleLogin=e=>{e.preventDefault();err.classList.remove('show');auth.signInWithEmailAndPassword(u.value.trim(),document.getElementById('loginPassword').value).catch(()=>show('❌ Email या password गलत है'));};
 window.handleLogout=()=>{if(confirm('Logout?'))auth.signOut();};
 auth.onAuthStateChanged(user=>{if(!user)return lock();localStorage.setItem('dreamjosh_admin_session',JSON.stringify({loggedIn:true,loginTime:Date.now()}));showAdmin();});};
document.head.appendChild(sc);
})();

/* पूरा AI Teacher editor: खोजें, कॉपी, ऊपर-नीचे, हटाएँ */
(function(){
const old=document.querySelector('.admin-menu a[data-page="lessons"]');
const T={
 aiLessons:['🎓 Lessons',[['sub','विषय'],['show','बोर्ड पर'],['text','टीचर क्या बोले'],['video','वीडियो फ़ाइल']]],
 aiQuiz:['📝 Quiz',[['sub','विषय (Lessons वाला ही नाम)'],['q','सवाल'],['a','सही जवाब'],['b','गलत जवाब 1'],['c','गलत जवाब 2']]],
 aiMessages:['🌟 रोज़ के संदेश',[['text','संदेश']]],
 aiRoutine:['🗣️ बातचीत के सवाल',[['q','सवाल'],['yes','हाँ पर जवाब'],['no','नहीं पर जवाब']]]};
Object.entries(T).forEach(([field,[title,cols]])=>{
 let A,find='';const page='x'+field;
 const li=document.createElement('li'),link=document.createElement('a');link.dataset.page=page;link.textContent=title;li.appendChild(link);document.querySelector('.admin-menu').appendChild(li);
 const sec=document.createElement('section');sec.id='page-'+page;sec.className='admin-section';
 sec.innerHTML='<div class="admin-card"><p class="hint">बदलाव के बाद Save दबाएँ।</p><input type="search" placeholder="खोजें" style="width:100%;padding:8px;margin-bottom:8px"><div></div><button class="btn-add-row">➕ नया</button> <button class="btn-save">💾 Save</button></div>';
 document.querySelector('.admin-content').appendChild(sec);
 const search=sec.querySelector('input'),rows=sec.querySelector('.admin-card div');
 function btn(t,f){const b=document.createElement('button');b.textContent=t;b.onclick=f;return b}
 function draw(){rows.textContent='';A.forEach((x,n)=>{if(find&&!Object.values(x).join(' ').toLowerCase().includes(find))return;
  const r=document.createElement('div');r.className='link-row';
  cols.forEach(([k,ph])=>{const e=document.createElement('textarea');e.rows=k==='text'||k==='show'?3:1;e.value=x[k]||'';e.placeholder=ph;e.title=ph;e.style.cssText='flex:1 1 100%;padding:8px;font:inherit';e.oninput=()=>x[k]=e.value;r.appendChild(e)});
  r.append(btn('⬆️',()=>{if(n){A.splice(n-1,0,A.splice(n,1)[0]);draw()}}),btn('⬇️',()=>{A.splice(n+1,0,A.splice(n,1)[0]);draw()}),btn('📋 कॉपी',()=>{A.splice(n+1,0,{...x});draw()}),btn('🗑️',()=>{if(confirm('Delete?')){A.splice(n,1);draw()}}));
  rows.appendChild(r)})}
 link.onclick=()=>{A=A||JSON.parse(JSON.stringify(siteData[field]||[]));showPage(page);document.getElementById('pageTitle').textContent=title;draw()};
 search.oninput=()=>{find=search.value.toLowerCase();draw()};
 sec.querySelector('.btn-add-row').onclick=()=>{find=search.value='';A.push(Object.fromEntries(cols.map(c=>[c[0],''])));draw();rows.lastChild.scrollIntoView()};
 sec.querySelector('.btn-save').onclick=()=>{saveSiteData({[field]:A.filter(x=>x[cols[0][0]].trim())})};
});
/* पुराना lessons editor: default पाठ नए editor में लाने के लिए रखा है */
if(old)old.textContent='🎓 Default पाठ';
})();
