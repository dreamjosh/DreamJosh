/* shared.js — Maharana Pratap BN HRMS v5
   सभी पेजों के बीच localStorage + storage event से सिंक */
const DB_KEY = 'maharana_pratap_bn_v5';
const SESSION_KEY = 'mpbn_session';

const DEFAULT_SETTINGS = {
  orgName:'Maharana Pratap BN', orgShort:'HRMS',
  deptLabel:'Office Of Commandant, Maharana Pratap BN',
  userName:'Mr. KALU RAM MEENA', userRole:'AP: Constable — OFFLINE',
  theme:'default', customTheme:null,
  syncUrl:'', syncKey:'', autoSync:false
};

const THEMES = {
  default:{header:'#34495e',sidebar:'#eef5f7',bg:'#9DC8D8',accent:'#55bab2',accentDark:'#3a9d96',border:'#79A9C1',card:'#6f8fa8',cardHover:'#5a7d99'},
  blue:   {header:'#1a3d7c',sidebar:'#eef4fb',bg:'#b9d4ee',accent:'#2e86de',accentDark:'#1f6fc0',border:'#7aa7d1',card:'#5b8fc7',cardHover:'#4778ae'},
  green:  {header:'#1e5b3a',sidebar:'#eef7f1',bg:'#bfe3cd',accent:'#2e9e5b',accentDark:'#227a45',border:'#7fbf9a',card:'#5a9e74',cardHover:'#46825e'},
  maroon: {header:'#6b1d2a',sidebar:'#fbeeee',bg:'#e8c3c8',accent:'#c0392b',accentDark:'#962d22',border:'#c98d95',card:'#b2565e',cardHover:'#96434b'},
  purple: {header:'#4b2a6b',sidebar:'#f3eef9',bg:'#d3c2e8',accent:'#8e44ad',accentDark:'#71368a',border:'#b99ad1',card:'#8a6aa8',cardHover:'#72548e'},
  orange: {header:'#8a4b12',sidebar:'#fdf3e8',bg:'#f2d3b0',accent:'#e67e22',accentDark:'#c06312',border:'#d1a679',card:'#c98b4a',cardHover:'#a87239'}
};

const ARRAY_KEYS = ['employees','deputations','attachments','leaves','nocs','transfers','stores',
  'trainings','par','sevanivriti','tyagpatra','barkhast','nilambir','apos','users',
  'coy','departments','offices','designations','logs'];

let DB = null;

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function val(id){ const el=document.getElementById(id); return el?el.value.trim():''; }
function nextId(t){ if(!DB.seq[t]) DB.seq[t]=1; return DB.seq[t]++; }
function empName(id){ const e=DB.employees.find(x=>x.id==id); return e?e.name:'-'; }

function defaultDB(){ return normalizeDB({ settings:Object.assign({},DEFAULT_SETTINGS),
  coy:[{id:1,code:'A',name:'A Coy',location:'Pratapgarh'},{id:2,code:'B',name:'B Coy',location:'Pratapgarh'},
       {id:3,code:'C',name:'C Coy',location:'Pratapgarh'},{id:4,code:'D',name:'D Coy',location:'Pratapgarh'}],
  departments:[{id:1,code:'MPBN',name:'Maharana Pratap BN'}],
  offices:[{id:1,code:'OFF1',name:'Office of Commandant, Maharana Pratap BN',district:'Pratapgarh'}],
  designations:[{id:1,code:'CON',name:'Constable',level:'L-4'}]
});}

function normalizeDB(raw){
  const d=(raw&&typeof raw==='object')?raw:{};
  ARRAY_KEYS.forEach(k=>{ if(!Array.isArray(d[k])) d[k]=[]; });
  d.settings=Object.assign({},DEFAULT_SETTINGS,d.settings||{});
  d.seq=d.seq||{};
  ARRAY_KEYS.forEach(k=>{ const max=d[k].reduce((m,r)=>Math.max(m,Number(r&&r.id)||0),0); if(!d.seq[k]||d.seq[k]<=max) d.seq[k]=max+1; });
  if(!d.coy.length) d.coy.push({id:d.seq.coy++,code:'A',name:'A Coy',location:'Pratapgarh'});
  if(!d.departments.length) d.departments.push({id:d.seq.departments++,code:'MPBN',name:'Maharana Pratap BN'});
  if(!d.offices.length) d.offices.push({id:d.seq.offices++,code:'OFF1',name:'Office of Commandant, Maharana Pratap BN',district:'Pratapgarh'});
  if(!d.designations.length) d.designations.push({id:d.seq.designations++,code:'CON',name:'Constable',level:'L-4'});
  return d;
}

function loadDB(){
  let raw=null; try{ raw=JSON.parse(localStorage.getItem(DB_KEY)||'null'); }catch(e){}
  DB = raw ? normalizeDB(raw) : defaultDB();
  syncUsers();
  return DB;
}

function saveDB(){
  DB._updatedAt=new Date().toISOString(); DB._dirty=true;
  try{ localStorage.setItem(DB_KEY, JSON.stringify(DB)); }catch(e){ alert('Storage full!'); }
  updateSyncBadge();
}
function saveDBQuiet(){ try{ localStorage.setItem(DB_KEY, JSON.stringify(DB)); }catch(e){} }

function syncUsers(){
  if(!DB.users.find(u=>u.username==='admin'))
    DB.users.push({id:nextId('users'),username:'admin',password:'admin123',role:'admin',name:'Admin',coyId:null});
  DB.coy.forEach(c=>{
    const uname='coy'+c.code;
    if(!DB.users.find(u=>u.role==='coy'&&u.coyId==c.id))
      DB.users.push({id:nextId('users'),username:uname,password:'1234',role:'coy',name:c.name+' Babu',coyId:c.id});
  });
  saveDBQuiet();
}

function currentUser(){ try{ const s=JSON.parse(localStorage.getItem(SESSION_KEY)||'null'); if(!s) return null; return DB.users.find(u=>u.id==s.userId)||null; }catch(e){ return null; } }
function isAdmin(){ const u=currentUser(); return !!(u&&u.role==='admin'); }
function myCoyId(){ const u=currentUser(); return u?u.coyId:null; }
function myCoyName(){ const cid=myCoyId(); if(!cid) return ''; const c=DB.coy.find(x=>x.id==cid); return c?c.name:''; }
function coyNameById(cid){ const c=DB.coy.find(x=>x.id==cid); return c?c.name:'-'; }

function empCoyId(e){ if(e.coyId) return e.coyId; const c=DB.coy.find(c=>c.name===e.deputationPlace); return c?c.id:null; }
function visibleEmployees(){ return isAdmin()?DB.employees:DB.employees.filter(e=>empCoyId(e)==myCoyId()); }
function isVisibleEmpId(id){ if(isAdmin()) return true; const e=DB.employees.find(x=>x.id==id); return !!(e&&empCoyId(e)==myCoyId()); }

function tableRows(table){
  const rows=DB[table]||[];
  if(isAdmin()) return rows;
  if(['leaves','nocs','transfers','stores','trainings','par','sevanivriti','tyagpatra','barkhast','nilambir','apos'].includes(table))
    return rows.filter(r=>!r.empId||isVisibleEmpId(r.empId));
  if(table==='employees') return visibleEmployees();
  return rows;
}

function themeObj(){ return DB.settings.theme==='custom'&&DB.settings.customTheme?DB.settings.customTheme:(THEMES[DB.settings.theme]||THEMES.default); }
function applyTheme(){
  const t=themeObj(), r=document.documentElement.style;
  ['header','sidebar','bg','accent','accentDark','border','card','cardHover'].forEach(k=>{
    const map={header:'--c-header',sidebar:'--c-sidebar',bg:'--c-bg',accent:'--c-accent',accentDark:'--c-accent-dark',border:'--c-border',card:'--c-card',cardHover:'--c-card-hover'};
    r.setProperty(map[k], t[k]);
  });
}

function log(action, detail){ const u=currentUser(); DB.logs.push({id:nextId('logs'),date:new Date().toLocaleString(),user:u?u.name:'System',action,detail}); saveDBQuiet(); }

function updateSyncBadge(){
  const el=document.getElementById('syncBadge'); if(!el) return;
  const on=!!(DB&&DB.settings.syncUrl&&DB.settings.autoSync&&navigator.onLine);
  el.textContent=on?'☁️ Online':'📴 Offline';
}

/* हर पेज पर पहले लोड होने वाला guard + sync */
function initPage(onChange){
  loadDB(); applyTheme();
  if(!currentUser()){ location.href='index.html'; return; }
  updateSyncBadge();
  if(typeof onChange==='function') onChange();
  window.addEventListener('storage', e=>{
    if(e.key===DB_KEY){ loadDB(); applyTheme(); if(typeof onChange==='function') onChange(); updateSyncBadge(); }
  });
  window.addEventListener('online', updateSyncBadge);
  window.addEventListener('offline', updateSyncBadge);
}

function doLogin(){
  loadDB();
  const u=(document.getElementById('loginUser').value||'').trim();
  const p=document.getElementById('loginPass').value||'';
  const user=DB.users.find(x=>String(x.username).toLowerCase()===u.toLowerCase()&&x.password===p);
  if(!user){ document.getElementById('loginMsg').textContent='गलत यूजरनेम या पासवर्ड'; return; }
  localStorage.setItem(SESSION_KEY, JSON.stringify({userId:user.id}));
  location.href='index.html';
}
function logout(){ if(confirm('लॉगआउट करें?')){ localStorage.removeItem(SESSION_KEY); location.href='index.html'; } }

/* टेबल रेंडर हेल्पर */
function renderTable(headers, rows, rowFn){
  if(!rows.length) return '<div class="empty">No data.</div>';
  return `<table class="data"><tr>${headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>
    ${rows.map(rowFn).join('')}</table>`;
}
