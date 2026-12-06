// cr: Abdul MD
// lib/webadmin-ui.js — Mobile-friendly Roman Urdu /admin Panel & /status UI
// Zero inline user-data JS interpolation (uses E() HTML escaping + data-* delegated handlers).
'use strict'

const CSS = `<style>
:root{--bg:#070c18;--card:#111a2e;--in:#0b1222;--b:#23314f;--t:#eef2ff;--m:#94a3b8;--a:#38bdf8;--a2:#6366f1;--ok:#22c55e;--bad:#ef4444;--w:#f59e0b}
:root[data-t=light]{--bg:#f1f5f9;--card:#ffffff;--in:#f8fafc;--b:#cbd5e1;--t:#0f172a;--m:#475569;--a:#0284c7;--a2:#4f46e5}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--t);font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:12px;max-width:980px;margin:auto}
h1{font-size:19px;margin:0}h3{margin:0 0 10px;font-size:15px}
.card{background:var(--card);border:1px solid var(--b);border-radius:14px;padding:14px;margin:10px 0}
.subbox{background:var(--in);border:1px solid var(--b);border-radius:10px;padding:10px;margin:8px 0}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.sp{flex:1;min-width:140px}
.m{color:var(--m);font-size:12px}
.warn-ban{background:rgba(245,158,11,.14);border:1px solid rgba(245,158,11,.45);color:#fde68a;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:13px}
:root[data-t=light] .warn-ban{color:#92400e}
button,input,select,textarea{font:inherit;border-radius:9px;border:1px solid var(--b);background:var(--in);color:var(--t);padding:8px 11px}
input,select,textarea{max-width:100%}
textarea{width:100%;min-height:84px;resize:vertical}
button{background:linear-gradient(135deg,var(--a),var(--a2));color:#fff;border:0;cursor:pointer;font-weight:600}
button:hover{opacity:.92}button:disabled{opacity:.5;cursor:not-allowed}
button.g{background:transparent;border:1px solid var(--b);color:var(--t)}
button.r{background:var(--bad);color:#fff}
button.ok{background:var(--ok);color:#041a0d}
.tabs{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;-webkit-overflow-scrolling:touch}
.tabs button{background:var(--card);border:1px solid var(--b);color:var(--m);white-space:nowrap;padding:7px 11px;font-size:13px}
.tabs button.on{background:linear-gradient(135deg,var(--a),var(--a2));color:#fff;border-color:transparent}
.badge{display:inline-block;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;background:var(--bad);color:#fff;margin-left:4px}
.pill{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(56,189,248,.16);color:var(--a)}
.pill.ok{background:rgba(34,197,94,.16);color:var(--ok)}.pill.bad{background:rgba(239,68,68,.16);color:var(--bad)}.pill.w{background:rgba(245,158,11,.16);color:var(--w)}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block;background:var(--bad);margin-right:6px}
.dot.ok{background:var(--ok)}.dot.w{background:var(--w)}
.g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px}
.k{background:var(--in);border:1px solid var(--b);border-radius:10px;padding:10px}
.k b{display:block;font-size:19px;margin-top:2px}
table{width:100%;border-collapse:collapse}
th,td{padding:8px 5px;border-bottom:1px solid var(--b);text-align:left;vertical-align:middle;word-break:break-word;font-size:13px}
th{color:var(--m);font-size:12px}
pre{white-space:pre-wrap;word-break:break-word;font-size:12px;background:var(--in);border:1px solid var(--b);padding:10px;border-radius:10px;max-height:360px;overflow:auto;margin:6px 0}
.bar{display:flex;align-items:flex-end;gap:2px;height:48px;padding-top:6px}.bar i{flex:1;background:var(--a);border-radius:2px;min-height:2px}
.msg{padding:9px 11px;border-radius:9px;font-size:13px;margin-top:8px;display:none}
.msg.ok{display:block;background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.4);color:#bbf7d0}
.msg.err{display:block;background:rgba(239,68,68,.14);border:1px solid rgba(239,68,68,.4);color:#fecaca}
:root[data-t=light] .msg.ok{color:#166534}:root[data-t=light] .msg.err{color:#991b1b}
.qr{max-width:220px;border-radius:12px;background:#fff;padding:8px;margin-top:8px}
.codebig{font-size:24px;font-weight:800;letter-spacing:3px;color:var(--a);margin:6px 0}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.68);display:none;align-items:center;justify-content:center;padding:16px;z-index:99}
.modal{background:var(--card);border:1px solid var(--b);border-radius:16px;padding:18px;width:100%;max-width:420px}
</style>`

const BASE = (title, inner, js) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
${CSS}
</head>
<body>
${inner}
<script>
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function theme(){const r=document.documentElement;const t=r.dataset.t==='light'?'dark':'light';r.dataset.t=t;try{localStorage.t=t}catch{}}
try{document.documentElement.dataset.t=localStorage.t||'dark'}catch{}
const up=s=>{s=+s||0;const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return(d?d+'d ':'')+h+'h '+m+'m'};
const dt=t=>t?new Date(t).toLocaleString():'-';
${js}
</script>
</body>
</html>`

const STATUS_HTML = () => BASE(
  'Abdul MD — Status',
  `<div class="row" style="margin-bottom:8px"><h1 class="sp" id="n">Bot Status</h1><button class="g" id="thBtn">◐</button></div>
   <div id="ban"></div>
   <div class="card" id="o">Status load ho raha hai...</div>
   <div class="card"><h3>Servers</h3><div id="s"></div></div>
   <p class="m">Har 20 second mein auto-refresh hota hai.</p>`,
  `$('#thBtn').onclick=theme;
   const D=c=>'<span class="dot '+c+'"></span>';
   async function L(){
     try{
       const j=await (await fetch('/api/public-status',{cache:'no-store'})).json();
       $('#n').textContent=(j.bot||'Abdul MD')+' — Status';
       $('#ban').innerHTML=j.maintenance?'<div class="warn-ban">🛠️ Maintenance Mode: '+E(j.maintenance)+'</div>':'';
       $('#o').innerHTML=
         D(j.main==='connected'||j.main==='open'?'ok':'w')+'Main Bot: <b>'+E(j.main)+'</b><br>'+
         D(j.publicPairing?'ok':'w')+'Public Pairing: <b>'+(j.publicPairing?'ON':'OFF')+'</b><br>'+
         (j.api?D(j.api.ok?'ok':'')+'Private API: <b>'+(j.api.ok?'Online · '+E(j.api.ms)+' ms':'Offline')+'</b><br>':'')+
         'Uptime: <b>'+up(j.uptime)+'</b> · Pairings (24h): <b>'+E(j.pairs24)+'</b>';
       $('#s').innerHTML=j.servers&&j.servers.length
         ? j.servers.map(s=>'<div>'+D(s.enabled?(s.used<s.max?'ok':'w'):'')+E(s.name)+' — '+E(s.used)+'/'+E(s.max)+'</div>').join('')
         : '<span class="m">Abhi koi server nahi bana.</span>';
     }catch{$('#o').textContent='Status load nahi ho saka.'}
   }
   L();setInterval(L,20000);`
)

const ADMIN_JS = `
let CSRF='', tab='overview', unreadCount=0, openTicketsCount=0;
let pendingBcToken='', pendingZipToken='', CL=[];

function toast(id, text, isErr){
  const el=typeof id==='string'?$(id):id;
  if(!el) return;
  el.textContent=text;
  el.className='msg '+(isErr?'err':'ok');
}

async function A(path, bodyObj, method){
  const m = method || (bodyObj!==undefined ? 'POST' : 'GET');
  const headers = {};
  if(m!=='GET' && m!=='HEAD'){
    headers['Content-Type']='application/json';
    if(CSRF) headers['x-csrf-token']=CSRF;
  }
  const r = await fetch('/admin/api/'+path, {
    method: m,
    credentials: 'same-origin',
    headers,
    body: (m!=='GET' && m!=='HEAD') ? JSON.stringify(bodyObj||{}) : undefined,
    cache: 'no-store'
  });
  const j = await r.json().catch(()=>({ok:false,error:'Server se ghalat jawab mila (HTTP '+r.status+')'}));
  if(r.status===401 && path!=='login' && path!=='me'){
    showLogin('Session expire ho gaya. Dobara login karein.');
    throw new Error('Unauthorized');
  }
  return { status: r.status, ...j };
}

// Reusable password re-prompt modal for sensitive actions (ZIP upload, .env edit, restart, rollback)
let modalResolve=null;
function askConfirmPassword(title, desc){
  return new Promise(resolve=>{
    modalResolve=resolve;
    $('#mTitle').textContent=title;
    $('#mDesc').textContent=desc;
    $('#mPw').value='';
    $('#mBg').style.display='flex';
    setTimeout(()=>$('#mPw').focus(), 40);
  });
}
function closeModal(val){
  $('#mBg').style.display='none';
  if(modalResolve){ const fn=modalResolve; modalResolve=null; fn(val); }
}
$('#mCancel').onclick=()=>closeModal(null);
$('#mOk').onclick=()=>closeModal($('#mPw').value);
$('#mPw').onkeydown=e=>{ if(e.key==='Enter') closeModal($('#mPw').value); };

function showLogin(errMsg){
  CSRF='';
  $('#app').style.display='none';
  $('#lo').style.display='none';
  $('#login').style.display='';
  $('#pw').value='';
  if(errMsg) toast('#le', errMsg, true);
}

async function doLogin(){
  const pw=$('#pw').value;
  if(!pw) return toast('#le','Password darj karein.',true);
  const j=await A('login',{password:pw},'POST');
  if(!j.ok) return toast('#le',j.error||'Login fail ho gaya.',true);
  CSRF=j.csrf||'';
  $('#pw').value='';
  $('#le').className='msg';
  showApp(j.weakPassword);
}

async function doLogout(){
  try{ await A('logout',{},'POST'); }catch{}
  showLogin('');
}

const TABS = [
  ['overview','Overview'],
  ['pairing','Pairing'],
  ['servers','Servers'],
  ['users','Users'],
  ['messaging','WA / Broadcast'],
  ['branding','Branding'],
  ['apis','APIs'],
  ['commands','Commands'],
  ['admins','Admins & Audit'],
  ['system','System'],
  ['updates','Updates'],
  ['env','.env'],
  ['alerts','Tickets & Alerts'],
  ['security','Security']
];

function renderTabs(){
  $('#tb').innerHTML = TABS.map(([id,lbl])=>{
    let extra='';
    if(id==='alerts' && (unreadCount>0 || openTicketsCount>0)){
      extra='<span class="badge">'+E(unreadCount+openTicketsCount)+'</span>';
    }
    return '<button class="'+(id===tab?'on':'')+'" data-tab="'+E(id)+'">'+E(lbl)+extra+'</button>';
  }).join('');
}

function showApp(weak){
  $('#login').style.display='none';
  $('#app').style.display='';
  $('#lo').style.display='';
  $('#weakBan').style.display=weak?'':'none';
  renderTabs();
  loadTab();
}

const K=(a,b)=>'<div class="k"><span class="m">'+E(a)+'</span><b>'+E(b)+'</b></div>';
const D=c=>'<span class="dot '+c+'"></span>';

async function loadTab(){
  $('#v').innerHTML='<div class="card"><span class="m">Data load ho raha hai...</span></div>';
  try{
    if(V[tab]) await V[tab]();
  }catch(e){
    if(e.message!=='Unauthorized') $('#v').innerHTML='<div class="card"><div class="msg err" style="display:block">Load error: '+E(e.message)+'</div></div>';
  }
}

const V = {
  async overview(){
    const o=await A('overview');
    unreadCount=o.unreadAlerts||0; openTicketsCount=o.openTickets||0;
    $('#weakBan').style.display=o.weakPassword?'':'none';
    renderTabs();
    const mx=Math.max(1,...(o.pairs?.perHour||[1]));
    $('#v').innerHTML=
      '<div class="g2">'+
        K('Main Bot', o.main+(o.mainPhone?' (+'+o.mainPhone+')':''))+
        K('Uptime', up(o.uptime))+
        K('RAM Usage', o.memMB+' MB (Free '+o.freeGB+' GB)')+
        K('Sub-Bots Online', o.active+' / '+o.capacity)+
        K('Commands Run', o.commandsRun)+
        K('Pairs 24h (OK/Fail)', (o.pairs?.ok24||0)+' / '+(o.pairs?.fail24||0))+
        K('Plugins Loaded', o.plugins)+
        K('Unread Alerts / Tickets', unreadCount+' / '+openTicketsCount)+
      '</div>'+
      '<div class="card"><h3>Pichle 24 Ghante ke Successful Pairings</h3><div class="bar">'+(o.pairs?.perHour||[]).map(n=>'<i title="'+E(n)+'" style="height:'+Math.round(n/mx*100)+'%"></i>').join('')+'</div></div>'+
      '<div class="card"><h3>Public Pairing & Maintenance Controls</h3>'+
        '<div class="row" style="margin-bottom:10px">'+
          '<span class="sp">🌐 Public Pairing Site: <b class="pill '+(o.publicPairing?'ok':'bad')+'">'+(o.publicPairing?'ON':'OFF')+'</b></span>'+
          '<button class="'+(o.publicPairing?'r':'ok')+'" data-act="tog-pubpair" data-val="'+(!o.publicPairing)+'">'+(o.publicPairing?'Public Pairing OFF Karein':'Public Pairing ON Karein')+'</button>'+
        '</div>'+
        '<div class="row">'+
          '<input id="mr" class="sp" placeholder="Maintenance reason" value="'+E(o.maint?.reason||'')+'">'+
          '<button class="'+(o.maint?.enabled?'ok':'r')+'" data-act="tog-maint" data-val="'+(!o.maint?.enabled)+'">'+(o.maint?.enabled?'Maintenance OFF':'Maintenance ON')+'</button>'+
        '</div>'+
        '<p class="m" style="margin-top:8px">Public Status Page: <a href="/status" target="_blank" style="color:var(--a)">/status</a> · Pairing Portal: <a href="/" target="_blank" style="color:var(--a)">/</a></p>'+
      '</div>';
  },

  async pairing(){
    const j=await A('pairing');
    const srvOpts=(j.servers||[]).map(s=>'<option value="'+E(s.id)+'">#'+E(s.id)+' '+E(s.name)+' ('+E(s.used)+'/'+E(s.max)+')</option>').join('');
    const listHtml=(j.list||[]).map(s=>
      '<tr><td>'+D(s.status==='connected'?'ok':'w')+'<b>+'+E(s.phone)+'</b> '+
      (s.verified?'<span class="pill ok">Verified</span>':'<span class="pill w">Pending</span>')+
      '<div class="m">'+E(s.serverName)+' · '+E(s.status)+(s.connectedAt?' · '+E(dt(s.connectedAt)):'')+
      '<br>Expiry: '+(s.expiry?E(new Date(s.expiry).toLocaleDateString()):'Never')+'</div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="sb-restart" data-phone="'+E(s.phone)+'">Restart</button>'+
        '<button class="g" data-act="sb-expiry" data-phone="'+E(s.phone)+'">Expiry</button>'+
        '<button class="g" data-act="'+(s.verified?'v-unverify':'v-verify')+'" data-phone="'+E(s.phone)+'">'+(s.verified?'Unverify':'Verify')+'</button>'+
        '<button class="r" data-act="sb-unpair" data-phone="'+E(s.phone)+'">Unpair</button>'+
      '</div></td></tr>'
    ).join('') || '<tr><td colspan="2" class="m">Abhi koi paired user session nahi hai.</td></tr>';

    const chHtml=(j.forcejoin?.channels||[]).map((c,i)=>
      '<div class="row subbox"><span class="sp">'+E(c.url||c.jid||c.code)+'</span><button class="r" data-act="fj-delch" data-idx="'+E(i)+'">Delete</button></div>'
    ).join('')||'<div class="m">Koi channel add nahi hai.</div>';
    const gcHtml=(j.forcejoin?.groups||[]).map((g,i)=>
      '<div class="row subbox"><span class="sp">'+E(g.url||g.code)+'</span><button class="r" data-act="fj-delgc" data-idx="'+E(i)+'">Delete</button></div>'
    ).join('')||'<div class="m">Koi group add nahi hai.</div>';

    $('#v').innerHTML=
      '<div class="card"><h3>🤖 Main Bot Pairing</h3>'+
        '<div class="m" style="margin-bottom:8px">Status: <b>'+E(j.main?.status||'unknown')+'</b>'+(j.main?.phone?' · +'+E(j.main.phone):'')+'</div>'+
        '<div class="row">'+
          '<input id="mpPhone" class="sp" placeholder="Owner WhatsApp Number (923XXXXXXXXX)">'+
          '<button data-act="main-pair" data-mode="code">Code Pair</button>'+
          '<button class="g" data-act="main-pair" data-mode="qr">QR Pair</button>'+
        '</div><div id="mpOut"></div>'+
      '</div>'+
      '<div class="card"><h3>📱 User Pairing (Code & QR)</h3>'+
        '<div class="row">'+
          '<input id="upPhone" class="sp" placeholder="User Number (923XXXXXXXXX)">'+
          '<select id="upSrv"><option value="0">Auto Server</option>'+srvOpts+'</select>'+
          '<button data-act="user-pair" data-mode="code">Code</button>'+
          '<button class="g" data-act="user-pair" data-mode="qr">QR</button>'+
        '</div><div id="upOut"></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🔗 Linked Sub-Bots ('+(j.list||[]).length+')</h3><button class="g" data-act="sb-restart-all">Restart All</button></div>'+
        '<table>'+listHtml+'</table>'+
      '</div>'+
      '<div class="card"><h3>🔐 Number Verification Gate</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<span class="sp">Status: <b class="pill '+(j.verify?.enabled?'ok':'w')+'">'+(j.verify?.enabled?'ON':'OFF')+'</b> · Verified: '+E(j.verify?.verifiedCount||0)+' · Pending: '+E(j.verify?.pendingCount||0)+'</span>'+
          '<button class="g" data-act="v-toggle" data-val="'+(!j.verify?.enabled)+'">'+(j.verify?.enabled?'Gate OFF Karein':'Gate ON Karein')+'</button>'+
        '</div>'+
        '<div class="row">'+
          '<input id="vPhone" class="sp" placeholder="Number (923XXXXXXXXX)">'+
          '<button class="ok" data-act="v-verify-input">Verify</button>'+
          '<button class="r" data-act="v-unverify-input">Unverify</button>'+
        '</div><div id="vMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📢 Auto-Follow Channels & Auto-Join Groups (Default ON)</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<span class="sp">Auto-Join Status: <b class="pill '+(j.forcejoin?.enabled?'ok':'bad')+'">'+(j.forcejoin?.enabled?'ON':'OFF')+'</b></span>'+
          '<button class="g" data-act="fj-toggle" data-val="'+(!j.forcejoin?.enabled)+'">'+(j.forcejoin?.enabled?'OFF Karein':'ON Karein')+'</button>'+
        '</div>'+
        '<div class="row" style="margin-bottom:8px"><input id="fjCh" class="sp" placeholder="Channel URL / code / JID"><button data-act="fj-addch">Add Channel</button></div>'+chHtml+
        '<div class="row" style="margin:10px 0 8px"><input id="fjGc" class="sp" placeholder="WhatsApp Group Invite URL"><button data-act="fj-addgc">Add Group</button></div>'+gcHtml+
        '<div id="fjMsg" class="msg"></div>'+
      '</div>';
  },

  async servers(){
    const j=await A('servers');
    const rows=(j.servers||[]).map(s=>
      '<tr><td>'+D(s.enabled?(s.used<s.max?'ok':'w'):'')+'<b>#'+E(s.id)+' '+E(s.name)+'</b><div class="m">Region: '+E(s.region||'Global')+' · Slots: <b>'+E(s.used)+'/'+E(s.max)+'</b></div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="srv-edit" data-id="'+E(s.id)+'" data-name="'+E(s.name)+'" data-slots="'+E(s.max)+'" data-region="'+E(s.region||'Global')+'">Edit</button>'+
        '<button class="g" data-act="srv-toggle" data-id="'+E(s.id)+'" data-val="'+(!s.enabled)+'">'+(s.enabled?'OFF':'ON')+'</button>'+
        '<button class="g" data-act="srv-health" data-id="'+E(s.id)+'">Reset Health</button>'+
        '<button class="r" data-act="srv-del" data-id="'+E(s.id)+'">Delete</button>'+
      '</div></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi server nahi mila.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>➕ Naya Server Banayein (0–50 Slots)</h3>'+
        '<div class="row">'+
          '<input id="sn" class="sp" placeholder="Server Name (e.g. Abdul PK-1)">'+
          '<input id="ss" type="number" min="0" max="50" value="50" style="width:90px" placeholder="Slots">'+
          '<input id="sr" style="width:130px" value="Global" placeholder="Region">'+
          '<button data-act="srv-add">Add Server</button>'+
        '</div><div id="srvMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>🖥️ Pairing Servers ('+(j.servers||[]).length+' · Total Capacity: '+E(j.capacity||0)+')</h3><table>'+rows+'</table></div>';
  },

  async users(){
    const j=await A('users');
    const banRows=(j.bans||[]).map(b=>
      '<tr><td><b>+'+E(b.id)+'</b><div class="m">Reason: '+E(b.reason||'-')+'</div></td><td><button class="g" data-act="u-unban" data-phone="'+E(b.id)+'">Unban</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi banned user nahi hai.</td></tr>';

    const premRows=(j.premiums||[]).map(x=>
      '<tr><td><b>+'+E(x.id)+'</b><div class="m">Baqi: '+E(x.left)+'</div></td><td><button class="r" data-act="u-rmprem" data-phone="'+E(x.id)+'">Remove</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi active premium user nahi hai.</td></tr>';

    const promoRows=(j.promos||[]).map(c=>
      '<tr><td><b>'+E(c.code)+'</b><div class="m">'+E(c.days)+' din · Uses: '+E((c.usedBy||[]).length)+'/'+E(c.maxUses)+'</div></td><td><button class="r" data-act="promo-del" data-code="'+E(c.code)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi promo code nahi bana.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>🔍 User Search & Dossier (Total DB Users: '+E(j.totalUsers||0)+')</h3>'+
        '<div class="row"><input id="uq" class="sp" placeholder="WhatsApp Number (923XXXXXXXXX)"><button data-act="u-search">Search</button></div>'+
        '<div id="uDossier"></div>'+
      '</div>'+
      '<div class="card"><h3>⚡ Quick User Actions (Ban / Premium / Limit)</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="uaPh" class="sp" placeholder="Phone (923XXXXXXXXX)">'+
          '<input id="uaVal" style="width:160px" placeholder="Days / Limit / Reason">'+
        '</div>'+
        '<div class="row">'+
          '<button class="r" data-act="ua-ban">WA Ban</button>'+
          '<button class="g" data-act="ua-unban">WA Unban</button>'+
          '<button class="ok" data-act="ua-prem">Add Premium (Days)</button>'+
          '<button class="g" data-act="ua-rmprem">Remove Premium</button>'+
          '<button class="g" data-act="ua-limit">Set Limit</button>'+
          '<button class="g" data-act="u-premsweep">Sweep Expired</button>'+
        '</div><div id="uMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>🎁 Promo Codes</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="pcCode" class="sp" placeholder="Custom Code (optional)">'+
          '<input id="pcDays" type="number" min="1" max="3650" value="7" style="width:90px" placeholder="Days">'+
          '<input id="pcMax" type="number" min="1" max="1000" value="1" style="width:90px" placeholder="Max Uses">'+
          '<button data-act="promo-add">Create</button>'+
        '</div><table>'+promoRows+'</table>'+
      '</div>'+
      '<div class="card"><h3>💎 Active Premium Users ('+(j.premiums||[]).length+')</h3><table>'+premRows+'</table></div>'+
      '<div class="card"><h3>🔨 WhatsApp Banned Users ('+(j.bans||[]).length+')</h3><table>'+banRows+'</table></div>';
  },

  async messaging(){
    pendingBcToken='';
    $('#v').innerHTML=
      '<div class="card"><h3>✉️ Single WhatsApp Message (Rate limit: 10/min)</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="waTo" class="sp" placeholder="Number (923XXXXXXXXX)"></div>'+
        '<textarea id="waTxt" placeholder="WhatsApp message likhein..."></textarea>'+
        '<div class="row" style="margin-top:8px"><button data-act="wa-send">Send Message</button></div>'+
        '<div id="waMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>📢 Sub-Bots Broadcast (Confirm Step + 60s Rate Limit)</h3>'+
        '<p class="m">Pehle Preview par click karein, recipients count check karein, phir Confirm & Send dabayein.</p>'+
        '<textarea id="bcTxt" placeholder="Announcement text jo sab connected sub-bots ko jayega..."></textarea>'+
        '<div class="row" style="margin-top:8px"><button data-act="bc-preview">Step 1: Preview Broadcast</button></div>'+
        '<div id="bcBox"></div><div id="bcMsg" class="msg"></div>'+
      '</div>';
  },

  async branding(){
    const j=await A('branding');
    const b=j.branding||{};
    $('#v').innerHTML=
      '<div class="card"><h3>🎨 Bot Branding</h3>'+
        '<div class="subbox"><label class="m">Bot Name</label><input id="brBot" style="width:100%" value="'+E(b.botname||'')+'"></div>'+
        '<div class="subbox"><label class="m">Owner Name</label><input id="brOwn" style="width:100%" value="'+E(b.ownername||'')+'"></div>'+
        '<div class="subbox"><label class="m">Bio / Description</label><input id="brBio" style="width:100%" value="'+E(b.bio||'')+'"></div>'+
        '<div class="subbox"><label class="m">Footer</label><input id="brFoot" style="width:100%" value="'+E(b.footer||'')+'"></div>'+
        '<div class="subbox"><label class="m">Promo Line</label><input id="brPromo" style="width:100%" value="'+E(b.menuPromo||'')+'"></div>'+
        '<button data-act="br-save">Save Branding</button><div id="brMsg" class="msg"></div>'+
      '</div>';
  },

  async apis(){
    const j=await A('api');
    const epRows=(j.endpoints||[]).map(e=>
      '<tr><td><b>.'+E(e.name)+'</b> <span class="pill '+(e.public?'ok':'w')+'">'+(e.public?'Public':'Owner')+'</span><div class="m">'+E(e.host)+(e.hasKey?' · Key saved':'')+'</div></td>'+
      '<td><div class="row">'+
        '<button class="g" data-act="api-test" data-name="'+E(e.name)+'">Test</button>'+
        '<button class="g" data-act="api-pub" data-name="'+E(e.name)+'" data-val="'+(!e.public)+'">'+(e.public?'Make Private':'Make Public')+'</button>'+
        '<button class="r" data-act="api-del" data-name="'+E(e.name)+'">Delete</button>'+
      '</div></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi custom URL command add nahi hai.</td></tr>';

    const keyRows=(j.keys||[]).map(x=>
      '<tr><td><b>'+E(x.name)+'</b> <span class="m">'+E(x.masked)+'</span></td><td><button class="r" data-act="api-del" data-name="'+E(x.name)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Koi custom API key saved nahi hai.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><h3>'+D(j.ok?'ok':'')+'Private ABDUL X TECH API</h3>'+
        (!j.configured
          ? '<p class="m">Railway Variables mein <b>ABDUL_API_URL</b> aur <b>ABDUL_API_KEY</b> set karein.</p>'
          : '<div class="m">'+E(j.url)+' · '+E(j.ms)+' ms'+(j.error?' · '+E(j.error):'')+'</div>'+
            (j.ok?'<div class="g2" style="margin-top:8px">'+K('Tools',j.total)+K('Ready',j.ready)+K('Need Key',j.needKey)+K('Bot Cmds',j.addedCommands)+'</div>':'')+
            '<div style="margin-top:8px"><button class="g" data-act="api-recheck">Re-check API Now</button></div>')+
      '</div>'+
      '<div class="card"><h3>➕ URL se WhatsApp Command Banayein</h3>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="epName" style="width:150px" placeholder="Command (e.g. joke2)">'+
          '<input id="epUrl" class="sp" placeholder="https://api.example.com/run?q={q}">'+
        '</div>'+
        '<div class="row">'+
          '<input id="epKey" class="sp" placeholder="Optional API Key (header/token)">'+
          '<label class="m"><input id="epPub" type="checkbox" checked> Public</label>'+
          '<button data-act="api-addep">Save Command</button>'+
        '</div><div id="apiMsg" class="msg"></div><pre id="apiOut" style="display:none"></pre>'+
      '</div>'+
      '<div class="card"><h3>🔑 Custom API Key Add Karein</h3>'+
        '<div class="row">'+
          '<input id="akName" style="width:200px" placeholder="KEY_NAME (e.g. GROQ_API_KEY)">'+
          '<input id="akVal" type="password" class="sp" placeholder="Secret Key Value">'+
          '<button data-act="api-addkey">Save Key</button>'+
        '</div>'+
      '</div>'+
      '<div class="card"><h3>⚡ Custom URL Commands ('+(j.endpoints||[]).length+')</h3><table>'+epRows+'</table></div>'+
      '<div class="card"><h3>🗝️ Saved API Keys ('+(j.keys||[]).length+')</h3><table>'+keyRows+'</table></div>';
  },

  async commands(){
    const j=await A('commands');
    CL=j.list||[];
    const cats=[...new Set(CL.map(c=>c.category))].sort();
    const offSet=new Set(j.offCat||[]);
    $('#v').innerHTML=
      '<div class="card"><h3>🧩 Commands Control ('+E(CL.length)+')</h3>'+
        '<div class="row"><input id="cq" class="sp" placeholder="Command ya category search karein..."></div>'+
        '<div class="row" style="margin-top:8px">'+cats.map(c=>'<button class="'+(offSet.has(c)?'r':'g')+'" data-act="cmd-cat" data-cat="'+E(c)+'" data-off="'+(!offSet.has(c))+'">'+E(c)+'</button>').join('')+'</div>'+
        '<p class="m">Red = poori category non-owners ke liye OFF hai.</p>'+
      '</div>'+
      '<div class="card" id="cl"></div>'+
      '<div class="card"><h3>Recent Command Errors</h3>'+((j.errs||[]).map(e=>'<div class="m">'+E(new Date(e.t).toLocaleTimeString())+' <b>.'+E(e.cmd)+'</b> '+E(e.msg)+'</div>').join('')||'<span class="m">Koi error nahi hai.</span>')+'</div>';
    renderCmdList();
    $('#cq').oninput=renderCmdList;
  },

  async admins(){
    const j=await A('admins');
    const fixed=new Set(j.fixed||[]);
    const admRows=(j.all||[]).map(id=>
      '<tr><td><b>+'+E(id)+'</b> '+(fixed.has(id)?'<span class="pill ok">Primary Owner</span>':'<span class="pill">Admin</span>')+'</td>'+
      '<td>'+(fixed.has(id)?'<span class="m">Locked</span>':'<button class="r" data-act="adm-del" data-phone="'+E(id)+'">Remove</button>')+'</td></tr>'
    ).join('');
    const audRows=(j.audit||[]).map(a=>
      '<tr><td class="m">'+E(dt(a.t))+'</td><td><span class="pill '+(a.ok?'ok':'bad')+'">'+E(a.action)+'</span></td><td>'+E(a.detail)+'</td><td class="m">'+E(a.ip)+'</td></tr>'
    ).join('')||'<tr><td colspan="4" class="m">Abhi koi audit record nahi hai.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>👑 WhatsApp Admins / Owners</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="admPh" class="sp" placeholder="Number (923XXXXXXXXX)"><button data-act="adm-add">Add Admin</button></div>'+
        '<div id="admMsg" class="msg"></div><table>'+admRows+'</table>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🧾 Audit Log (Latest 200)</h3>'+
        '<a href="/admin/api/export?type=audit&fmt=csv" class="pill">Export CSV</a> <a href="/admin/api/export?type=audit&fmt=txt" class="pill">Export TXT</a></div>'+
        '<table><tr><th>Time</th><th>Action</th><th>Detail</th><th>IP</th></tr>'+audRows+'</table>'+
      '</div>';
  },

  async system(){
    const [an, lg] = await Promise.all([A('analytics'), A('logs')]);
    const topRows=(an.topCommands||[]).map((c,i)=>
      '<tr><td>#'+(i+1)+'</td><td><b>.'+E(c.cmd)+'</b></td><td>'+E(c.count)+'</td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Abhi koi command stats nahi hain.</td></tr>';
    $('#v').innerHTML=
      '<div class="g2">'+
        K('Node.js', an.node||'-')+K('Uptime', up(an.uptime))+
        K('RAM / Heap', an.memMB+' / '+an.heapMB+' MB')+K('DB Users / Banned', (an.totalUsers||0)+' / '+(an.bannedUsers||0))+
      '</div>'+
      '<div class="card"><h3>📦 Backup, Exports & Restart</h3>'+
        '<div class="row">'+
          '<a href="/admin/api/backup"><button class="ok" type="button">Download Backup JSON</button></a>'+
          '<a href="/admin/api/export?type=pairs&fmt=csv"><button class="g" type="button">Pairs CSV</button></a>'+
          '<a href="/admin/api/export?type=pairs&fmt=txt"><button class="g" type="button">Pairs TXT</button></a>'+
          '<a href="/admin/api/export?type=users&fmt=csv"><button class="g" type="button">Users CSV</button></a>'+
          '<a href="/admin/api/export?type=logs&fmt=txt"><button class="g" type="button">Logs TXT</button></a>'+
          '<button class="r" data-act="sys-restart">Restart Bot (Password Required)</button>'+
        '</div><div id="sysMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">📜 Live & Error Logs</h3>'+
        '<button class="g" data-act="logs-load" data-err="0">All Logs</button>'+
        '<button class="g" data-act="logs-load" data-err="1">Errors Only</button>'+
        '<button class="r" data-act="logs-clear">Clear</button></div>'+
        '<pre id="logPre">'+((lg.lines||[]).map(l=>E(l.t+' ['+l.level+'] '+l.line)).join('\\n')||'Koi log line nahi hai.')+'</pre>'+
      '</div>'+
      '<div class="card"><h3>📊 Top Commands Analytics</h3><table><tr><th>#</th><th>Command</th><th>Uses</th></tr>'+topRows+'</table></div>';
  },

  async updates(){
    pendingZipToken='';
    const j=await A('updates');
    const hRows=(j.history||[]).map(h=>
      '<tr><td><b>'+E(h.id||'-')+'</b><div class="m">'+E(dt(h.at))+' · Status: '+E(h.status||'-')+'</div></td>'+
      '<td class="m">'+E(h.notes||'(No notes)')+'<br>Added: '+E((h.added||[]).length)+' · Changed: '+E((h.changed||[]).length)+'</td></tr>'
    ).join('')||'<tr><td colspan="2" class="m">Abhi koi update install nahi hui.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>📦 ZIP Update Upload (Password Re-Prompt Required)</h3>'+
        '<p class="m">Max 15 MB ZIP. Pehle preview check hoga, phir password confirm kar ke install karein.</p>'+
        '<div class="row" style="margin-bottom:8px"><input id="zipFile" type="file" accept=".zip" class="sp"></div>'+
        '<div class="row" style="margin-bottom:8px"><input id="zipNotes" class="sp" placeholder="Update notes (optional)"><button data-act="zip-prep">Preview ZIP</button></div>'+
        '<div id="zipPrev"></div><div id="zipMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🕒 Update History & Rollback</h3>'+
        '<button class="r" data-act="zip-rollback">Rollback Last Update</button></div>'+
        '<table>'+hRows+'</table>'+
      '</div>';
  },

  async env(){
    const j=await A('env');
    const rows=(j.vars||[]).map(v=>
      '<tr><td><b>'+E(v.name)+'</b></td><td class="m"><code>'+E(v.shown)+'</code></td><td><button class="r" data-act="env-del" data-name="'+E(v.name)+'">Delete</button></td></tr>'
    ).join('')||'<tr><td colspan="3" class="m">Koi custom .env variable saved nahi hai.</td></tr>';
    $('#v').innerHTML=
      '<div class="card"><h3>🔐 .env Variables (Secrets Masked · Password Required)</h3>'+
        '<p class="m">Secret values kabhi poori show nahi hotin. Add/Edit/Delete ke liye admin password dubara manga jayega.</p>'+
        '<div class="row" style="margin-bottom:8px">'+
          '<input id="evName" style="width:200px" placeholder="VAR_NAME">'+
          '<input id="evVal" type="password" class="sp" placeholder="Value">'+
          '<button data-act="env-add">Save Variable</button>'+
        '</div>'+
        '<textarea id="evRaw" placeholder="Ya multiple lines paste karein:&#10;KEY1=value1&#10;KEY2=value2"></textarea>'+
        '<div class="row" style="margin-top:8px"><button class="g" data-act="env-paste">Save Pasted Lines</button></div>'+
        '<div id="envMsg" class="msg"></div>'+
      '</div>'+
      '<div class="card"><h3>Saved .env Overrides ('+(j.vars||[]).length+')</h3><table><tr><th>Name</th><th>Masked Value</th><th>Action</th></tr>'+rows+'</table></div>';
  },

  async alerts(){
    const j=await A('alerts');
    const cfg=j.alertCfg||{};
    const tks=(j.tickets||[]).map(t=>
      '<div class="subbox">'+
        '<div class="row"><b class="sp">🎫 '+E(t.id)+' — '+E(t.subject)+'</b><span class="pill '+(t.status==='open'?'w':'ok')+'">'+E(t.status)+'</span></div>'+
        '<div class="m">'+E(dt(t.t))+(t.phone?' · +'+E(t.phone):'')+'</div>'+
        '<div style="margin:6px 0">'+E(t.message)+'</div>'+
        ((t.replies||[]).map(r=>'<div class="m">↳ '+E(dt(r.t))+': '+E(r.text)+(r.waSent?' (WA Sent)':'')+'</div>').join(''))+
        '<div class="row" style="margin-top:8px">'+
          '<button class="g" data-act="tk-reply" data-id="'+E(t.id)+'" data-phone="'+E(t.phone||'')+'">Reply</button>'+
          '<button class="g" data-act="tk-status" data-id="'+E(t.id)+'" data-val="'+(t.status==='open'?'resolved':'open')+'">'+(t.status==='open'?'Resolve':'Reopen')+'</button>'+
          '<button class="r" data-act="tk-del" data-id="'+E(t.id)+'">Delete</button>'+
        '</div>'+
      '</div>'
    ).join('')||'<div class="m">Koi support ticket nahi hai.</div>';

    const alRows=(j.alerts||[]).map(a=>
      '<tr><td><span class="pill '+(a.read?'':'ok')+'">'+E(a.kind)+'</span> <b>'+E(a.title)+'</b><div class="m">'+E(a.message)+' · '+E(dt(a.t))+'</div></td></tr>'
    ).join('')||'<tr><td class="m">Koi alert nahi hai.</td></tr>';

    $('#v').innerHTML=
      '<div class="card"><div class="row" style="margin-bottom:8px"><h3 class="sp" style="margin:0">🔔 Alerts & Pair Notifications</h3>'+
        '<button class="g" data-act="al-read">Mark All Read</button><button class="r" data-act="al-clear">Clear</button></div>'+
        '<div class="row" style="margin-bottom:10px">'+
          ['newPair','verified','disconnect','tickets'].map(k=>'<label class="m"><input type="checkbox" data-act="al-cfg" data-key="'+E(k)+'" '+(cfg[k]?'checked':'')+'> '+E(k)+'</label>').join(' ')+
        '</div><table>'+alRows+'</table>'+
      '</div>'+
      '<div class="card"><h3>🎫 Support Tickets</h3>'+
        '<div class="row" style="margin-bottom:8px"><input id="tkPh" style="width:170px" placeholder="Phone (optional)"><input id="tkSub" class="sp" placeholder="Ticket Subject"></div>'+
        '<textarea id="tkBody" placeholder="Ticket details likhein..."></textarea>'+
        '<div class="row" style="margin:8px 0"><button data-act="tk-add">Create Ticket</button></div>'+
        '<div id="alMsg" class="msg"></div>'+tks+
      '</div>';
  },

  async security(){
    $('#v').innerHTML=
      '<div class="card"><h3>🛡️ Admin Password & Session Security</h3>'+
        '<p class="m">Strong password rule: kam az kam 10 characters, uppercase + lowercase + number ya symbol. Password change hone par sab sessions expire ho jate hain.</p>'+
        '<div class="row" style="margin-top:10px">'+
          '<input id="p1" type="password" class="sp" placeholder="Mojooda Password">'+
          '<input id="p2" type="password" class="sp" placeholder="Naya Mazboot Password (10+)">'+
          '<button data-act="pw-change">Save Password</button>'+
        '</div><div id="pm" class="msg"></div>'+
        '<div class="subbox m" style="margin-top:12px">'+
          '• Session Lifetime: 2 Hours (HttpOnly, SameSite=Strict cookie)<br>'+
          '• Brute-force Lockout: 5 ghalat attempts par 15-minute IP lock<br>'+
          '• CSRF Protection: Per-session token + Same-Origin validation<br>'+
          '• Re-Authentication + Audit Log: ZIP Upload, .env Edit, Bot Restart, Rollback'+
        '</div>'+
      '</div>';
  }
};

function renderCmdList(){
  const q=($('#cq')?.value||'').toLowerCase();
  const list=CL.filter(c=>!q||c.name.includes(q)||c.category.includes(q)).slice(0,100);
  $('#cl').innerHTML='<table>'+list.map(c=>
    '<tr><td><b>.'+E(c.name)+'</b> <span class="m">'+E(c.category)+' · '+E(c.uses)+' uses<br>'+E(c.desc)+'</span></td>'+
    '<td><input type="checkbox" data-act="cmd-tog" data-name="'+E(c.name)+'" '+(c.off?'':'checked')+'></td></tr>'
  ).join('')+'</table><p class="m">Top 100 show ho rahe hain. Tick = enabled.</p>';
}

// Delegated event handling (eliminates inline JS injection risks)
$('#tb').addEventListener('click', e=>{
  const b=e.target.closest('button[data-tab]');
  if(!b) return;
  tab=b.dataset.tab;
  renderTabs();
  loadTab();
});

$('#v').addEventListener('change', async e=>{
  const el=e.target;
  const act=el.dataset?.act;
  if(act==='cmd-tog'){
    await A('commands/toggle',{name:el.dataset.name, off:!el.checked});
  }else if(act==='al-cfg'){
    await A('alerts/action',{action:'toggle_cfg', key:el.dataset.key, enabled:el.checked});
  }
});

$('#v').addEventListener('click', async e=>{
  const b=e.target.closest('[data-act]');
  if(!b || b.tagName==='INPUT') return;
  const act=b.dataset.act;
  try{
    if(act==='tog-pubpair'){
      await A('public-pairing',{enabled:b.dataset.val==='true'});
      return V.overview();
    }
    if(act==='tog-maint'){
      await A('maint',{enabled:b.dataset.val==='true', reason:$('#mr')?.value||''});
      return V.overview();
    }
    if(act==='main-pair'){
      const mode=b.dataset.mode;
      $('#mpOut').innerHTML='<div class="m">Request bhej rahe hain...</div>';
      const j=await A('pairing/main',{phone:$('#mpPhone').value, mode});
      if(!j.ok) return $('#mpOut').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Fail')+'</div>';
      $('#mpOut').innerHTML='<div class="subbox">'+(j.code?'<div class="codebig">'+E(j.code)+'</div>':'')+(j.qrDataUrl?'<img class="qr" src="'+E(j.qrDataUrl)+'" alt="QR">':'')+'<div class="m">'+(j.alreadyLinked?'Main bot pehle se connected hai!':'WhatsApp Linked Devices mein connect karein.')+'</div></div>';
    }
    if(act==='user-pair'){
      const mode=b.dataset.mode;
      $('#upOut').innerHTML='<div class="m">Pairing start ho rahi hai...</div>';
      const j=await A('pairing/user',{phone:$('#upPhone').value, serverId:$('#upSrv').value, mode});
      if(!j.ok) return $('#upOut').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Fail')+'</div>';
      $('#upOut').innerHTML='<div class="subbox">'+(j.code?'<div class="codebig">'+E(j.code)+'</div>':'')+(j.qrDataUrl?'<img class="qr" src="'+E(j.qrDataUrl)+'" alt="QR">':'')+'<div class="m">Server: '+E(j.serverName||j.serverId||'-')+'</div></div>';
    }
    if(act==='sb-restart'){
      const j=await A('subbots/action',{phone:b.dataset.phone, action:'restart'});
      alert(j.ok?'Sub-bot restart ho raha hai.':'Restart fail.');
      return V.pairing();
    }
    if(act==='sb-restart-all'){
      if(!confirm('Sab sub-bots restart karein?')) return;
      const j=await A('subbots/action',{action:'restart_all'});
      alert('Restarted: '+(j.count||0));
      return V.pairing();
    }
    if(act==='sb-unpair'){
      if(!confirm('+'+b.dataset.phone+' ko unpair karein?')) return;
      await A('subbots/action',{phone:b.dataset.phone, action:'unpair'});
      return V.pairing();
    }
    if(act==='sb-expiry'){
      const d=prompt('Kitne din baad expire ho? (0 = kabhi nahi):','30');
      if(d===null) return;
      await A('subbots/action',{phone:b.dataset.phone, action:'expiry', days:d});
      return V.pairing();
    }
    if(act==='v-toggle'){
      await A('verify',{action:'toggle', enabled:b.dataset.val==='true'});
      return V.pairing();
    }
    if(act==='v-verify' || act==='v-unverify'){
      await A('verify',{action:act==='v-verify'?'verify':'unverify', phone:b.dataset.phone});
      return V.pairing();
    }
    if(act==='v-verify-input' || act==='v-unverify-input'){
      const j=await A('verify',{action:act==='v-verify-input'?'verify':'unverify', phone:$('#vPhone').value});
      toast('#vMsg', j.ok?'Updated!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.pairing();
    }
    if(act==='fj-toggle'){ await A('forcejoin',{action:'toggle', enabled:b.dataset.val==='true'}); return V.pairing(); }
    if(act==='fj-addch'){ const j=await A('forcejoin',{action:'add_channel', url:$('#fjCh').value}); toast('#fjMsg',j.ok?'Channel add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.pairing(); }
    if(act==='fj-delch'){ await A('forcejoin',{action:'del_channel', index:Number(b.dataset.idx)}); return V.pairing(); }
    if(act==='fj-addgc'){ const j=await A('forcejoin',{action:'add_group', url:$('#fjGc').value}); toast('#fjMsg',j.ok?'Group add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.pairing(); }
    if(act==='fj-delgc'){ await A('forcejoin',{action:'del_group', index:Number(b.dataset.idx)}); return V.pairing(); }

    if(act==='srv-add'){
      const j=await A('servers',{action:'add', name:$('#sn').value, maxSlots:$('#ss').value, region:$('#sr').value});
      toast('#srvMsg', j.ok?'Server add ho gaya!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.servers();
    }
    if(act==='srv-edit'){
      const name=prompt('Server Name:', b.dataset.name); if(name===null) return;
      const slots=prompt('Max Slots (0-50):', b.dataset.slots); if(slots===null) return;
      const region=prompt('Region:', b.dataset.region); if(region===null) return;
      await A('servers',{action:'edit', id:Number(b.dataset.id), name, maxSlots:slots, region});
      return V.servers();
    }
    if(act==='srv-toggle'){ await A('servers',{action:'edit', id:Number(b.dataset.id), enabled:b.dataset.val==='true'}); return V.servers(); }
    if(act==='srv-health'){ await A('servers',{action:'reset_health', id:Number(b.dataset.id)}); return V.servers(); }
    if(act==='srv-del'){ if(!confirm('Server #'+b.dataset.id+' delete karein?')) return; await A('servers',{action:'delete', id:Number(b.dataset.id)}); return V.servers(); }

    if(act==='u-search'){
      const j=await A('users/search?q='+encodeURIComponent($('#uq').value));
      if(!j.ok) return $('#uDossier').innerHTML='<div class="msg err" style="display:block">'+E(j.error||'Not found')+'</div>';
      const u=j.user;
      $('#uDossier').innerHTML='<div class="subbox">'+
        '<b>+'+E(u.phone)+'</b> '+(u.banned?'<span class="pill bad">Banned</span>':'<span class="pill ok">Active</span>')+' '+
        (u.verified?'<span class="pill ok">Verified</span>':'<span class="pill w">Unverified</span>')+
        '<div class="m" style="margin-top:6px">Premium: <b>'+E(u.premium||'Free')+'</b> · Limit: <b>'+E(u.limit)+'</b> · Level: <b>'+E(u.level)+'</b> · Commands: <b>'+E(u.commandsUsed)+'</b><br>'+
        'Session: <b>'+(u.session?E(u.session.serverName+' ('+u.session.status+')'):'Not paired')+'</b> · Ref: '+E(u.refCode)+' ('+E(u.refValid)+' valid)</div></div>';
    }
    if(act==='ua-ban'){ const j=await A('users/action',{action:'ban', phone:$('#uaPh').value, reason:$('#uaVal').value}); toast('#uMsg',j.ok?'User ban ho gaya.':'Fail: '+(j.error||''),!j.ok); if(j.ok) V.users(); }
    if(act==='ua-unban' || act==='u-unban'){ const j=await A('users/action',{action:'unban', phone:b.dataset.phone||$('#uaPh').value}); toast('#uMsg',j.ok?'User unban ho gaya.':'Fail',!j.ok); if(j.ok) V.users(); }
    if(act==='ua-prem'){ const j=await A('users/action',{action:'prem_add', phone:$('#uaPh').value, days:$('#uaVal').value||30}); toast('#uMsg',j.ok?'Premium add ho gaya.':'Fail: '+(j.error||''),!j.ok); if(j.ok) V.users(); }
    if(act==='ua-rmprem' || act==='u-rmprem'){ const j=await A('users/action',{action:'prem_remove', phone:b.dataset.phone||$('#uaPh').value}); toast('#uMsg',j.ok?'Premium remove ho gaya.':'Fail',!j.ok); if(j.ok) V.users(); }
    if(act==='ua-limit'){ const j=await A('users/action',{action:'set_limit', phone:$('#uaPh').value, limit:$('#uaVal').value}); toast('#uMsg',j.ok?'Limit update ho gayi.':'Fail: '+(j.error||''),!j.ok); }
    if(act==='u-premsweep'){ const j=await A('users/action',{action:'prem_sweep'}); toast('#uMsg','Expired removed: '+(j.removed||0),false); V.users(); }
    if(act==='promo-add'){ const j=await A('users/action',{action:'promo_create', code:$('#pcCode').value, days:$('#pcDays').value, maxUses:$('#pcMax').value}); toast('#uMsg',j.ok?'Code ban gaya: '+j.entry.code:(j.error||'Fail'),!j.ok); if(j.ok) V.users(); }
    if(act==='promo-del'){ await A('users/action',{action:'promo_delete', code:b.dataset.code}); return V.users(); }

    if(act==='wa-send'){
      const j=await A('messaging/send',{phone:$('#waTo').value, text:$('#waTxt').value});
      toast('#waMsg', j.ok?'Message bhej diya gaya (+'+j.phone+')!':(j.error||'Fail'), !j.ok);
    }
    if(act==='bc-preview'){
      const j=await A('messaging/broadcast/preview',{text:$('#bcTxt').value});
      if(!j.ok) return toast('#bcMsg', j.error||'Fail', true);
      pendingBcToken=j.token;
      $('#bcBox').innerHTML='<div class="subbox"><b>Confirm Broadcast ('+E(j.recipients)+' connected sub-bots):</b><pre>'+E(j.preview)+'</pre>'+
        '<div class="row"><button class="r" data-act="bc-confirm">Step 2: Confirm & Send</button><button class="g" data-act="bc-cancel">Cancel</button></div></div>';
    }
    if(act==='bc-cancel'){ pendingBcToken=''; $('#bcBox').innerHTML=''; }
    if(act==='bc-confirm'){
      const j=await A('messaging/broadcast/confirm',{token:pendingBcToken});
      pendingBcToken=''; $('#bcBox').innerHTML='';
      toast('#bcMsg', j.ok?'Broadcast complete: '+j.sent+'/'+j.total+' sub-bots ko gaya!':(j.error||'Fail'), !j.ok);
    }

    if(act==='br-save'){
      const j=await A('branding',{botname:$('#brBot').value, ownername:$('#brOwn').value, bio:$('#brBio').value, footer:$('#brFoot').value, menuPromo:$('#brPromo').value});
      toast('#brMsg', j.ok?'Branding save ho gayi!':(j.error||'Fail'), !j.ok);
    }

    if(act==='api-recheck'){ await A('api?force=1'); return V.apis(); }
    if(act==='api-addep'){
      const j=await A('apis/action',{action:'add_endpoint', name:$('#epName').value, url:$('#epUrl').value, key:$('#epKey').value, public:$('#epPub').checked});
      toast('#apiMsg', j.ok?'Command .'+j.name+' ban gayi!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.apis();
    }
    if(act==='api-addkey'){
      const j=await A('apis/action',{action:'add_key', name:$('#akName').value, value:$('#akVal').value});
      toast('#apiMsg', j.ok?'Key '+j.name+' save ho gayi!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.apis();
    }
    if(act==='api-pub'){ await A('apis/action',{action:'toggle_public', name:b.dataset.name, public:b.dataset.val==='true'}); return V.apis(); }
    if(act==='api-del'){ if(!confirm(b.dataset.name+' delete karein?')) return; await A('apis/action',{action:'delete', name:b.dataset.name}); return V.apis(); }
    if(act==='api-test'){
      const q=prompt('Test query (optional):','hello'); if(q===null) return;
      const j=await A('apis/action',{action:'test', name:b.dataset.name, query:q});
      const pre=$('#apiOut'); pre.style.display=''; pre.textContent=j.ok?(j.preview||'OK'):('Error: '+(j.error||'Fail'));
    }

    if(act==='cmd-cat'){ await A('commands/toggle',{category:b.dataset.cat, off:b.dataset.off==='true'}); return V.commands(); }

    if(act==='adm-add'){ const j=await A('admins/action',{action:'add', phone:$('#admPh').value}); toast('#admMsg',j.ok?'Admin add ho gaya!':(j.error||'Fail'),!j.ok); if(j.ok) V.admins(); }
    if(act==='adm-del'){ if(!confirm('Admin +'+b.dataset.phone+' remove karein?')) return; await A('admins/action',{action:'remove', phone:b.dataset.phone}); return V.admins(); }

    if(act==='logs-load'){ const j=await A('logs?err='+b.dataset.err); $('#logPre').textContent=(j.lines||[]).map(l=>l.t+' ['+l.level+'] '+l.line).join('\\n')||'Koi log nahi mila.'; }
    if(act==='logs-clear'){ await A('logs/clear',{},'POST'); $('#logPre').textContent='Logs clear ho gaye.'; }
    if(act==='sys-restart'){
      const pw=await askConfirmPassword('Bot Restart Confirm Karein','Restart karne ke liye apna Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('system/restart',{confirmPassword:pw});
      toast('#sysMsg', j.ok?(j.message||'Restarting...'):(j.error||'Fail'), !j.ok);
    }

    if(act==='zip-prep'){
      const f=$('#zipFile').files[0];
      if(!f) return toast('#zipMsg','Pehle ZIP file select karein.',true);
      if(f.size>15*1024*1024) return toast('#zipMsg','ZIP file 15 MB se bari hai.',true);
      const b64=await new Promise((res,rej)=>{ const rd=new FileReader(); rd.onload=()=>res(String(rd.result||'')); rd.onerror=rej; rd.readAsDataURL(f); });
      const j=await A('updates/prepare',{zipBase64:b64, notes:$('#zipNotes').value});
      if(!j.ok) return toast('#zipMsg', j.error||'ZIP check fail', true);
      pendingZipToken=j.token;
      $('#zipPrev').innerHTML='<div class="subbox"><b>ZIP Ready ('+E(j.totalFiles)+' files)</b><div class="m">Added: '+E((j.added||[]).length)+' · Changed: '+E((j.changed||[]).length)+' · Skipped: '+E((j.skipped||[]).length)+'</div>'+
        '<button class="r" style="margin-top:8px" data-act="zip-apply">Install Update (Password Required)</button></div>';
    }
    if(act==='zip-apply'){
      const pw=await askConfirmPassword('Update Install Confirm Karein','ZIP update apply karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('updates/apply',{token:pendingZipToken, confirmPassword:pw});
      toast('#zipMsg', j.ok?(j.message||'Installed!'):(j.error||'Fail'), !j.ok);
      if(j.ok){ pendingZipToken=''; $('#zipPrev').innerHTML=''; }
    }
    if(act==='zip-rollback'){
      const pw=await askConfirmPassword('Rollback Confirm Karein','Pichli update rollback karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('updates/rollback',{confirmPassword:pw});
      toast('#zipMsg', j.ok?(j.message||'Rolled back!'):(j.error||'Fail'), !j.ok);
    }

    if(act==='env-add' || act==='env-paste'){
      const payload = act==='env-add' ? {name:$('#evName').value, value:$('#evVal').value} : {rawText:$('#evRaw').value};
      const pw=await askConfirmPassword('.env Edit Confirm Karein','.env change karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('env/set',{...payload, confirmPassword:pw});
      toast('#envMsg', j.ok?'Saved: '+(j.updated||[]).join(', '):(j.error||'Fail'), !j.ok);
      if(j.ok) V.env();
    }
    if(act==='env-del'){
      const pw=await askConfirmPassword('.env Delete Confirm Karein', b.dataset.name+' delete karne ke liye Admin Password dobara darj karein.');
      if(!pw) return;
      const j=await A('env/delete',{name:b.dataset.name, confirmPassword:pw});
      toast('#envMsg', j.ok?'Variable delete ho gaya.':'Fail: '+(j.error||''), !j.ok);
      if(j.ok) V.env();
    }

    if(act==='al-read'){ await A('alerts/action',{action:'mark_read'}); unreadCount=0; renderTabs(); return V.alerts(); }
    if(act==='al-clear'){ if(!confirm('Sab alerts clear karein?')) return; await A('alerts/action',{action:'clear_alerts'}); unreadCount=0; renderTabs(); return V.alerts(); }
    if(act==='tk-add'){
      const j=await A('alerts/action',{action:'ticket_create', phone:$('#tkPh').value, subject:$('#tkSub').value, message:$('#tkBody').value});
      toast('#alMsg', j.ok?'Ticket create ho gaya!':(j.error||'Fail'), !j.ok);
      if(j.ok) V.alerts();
    }
    if(act==='tk-reply'){
      const txt=prompt('Ticket '+b.dataset.id+' ka jawab likhein:'); if(!txt) return;
      const sendWa=b.dataset.phone ? confirm('Kya ye reply user ke WhatsApp (+'+b.dataset.phone+') par bhi bhejein?') : false;
      const j=await A('alerts/action',{action:'ticket_reply', id:b.dataset.id, text:txt, sendWa});
      toast('#alMsg', j.ok?(j.waSent?'Reply save aur WhatsApp par bhej diya!':'Reply save ho gaya.'):(j.error||'Fail'), !j.ok);
      if(j.ok) V.alerts();
    }
    if(act==='tk-status'){ await A('alerts/action',{action:'ticket_status', id:b.dataset.id, status:b.dataset.val}); return V.alerts(); }
    if(act==='tk-del'){ if(!confirm('Ticket '+b.dataset.id+' delete karein?')) return; await A('alerts/action',{action:'ticket_delete', id:b.dataset.id}); return V.alerts(); }

    if(act==='pw-change'){
      const j=await A('password',{current:$('#p1').value, next:$('#p2').value});
      toast('#pm', j.ok?'Password tabdeel ho gaya! Dobara login karein.':(j.error||'Fail'), !j.ok);
      if(j.ok) setTimeout(()=>showLogin('Naye password se login karein.'), 1200);
    }
  }catch(err){
    if(err.message!=='Unauthorized') alert('Error: '+err.message);
  }
});

$('#thBtn').onclick=theme;
$('#lo').onclick=doLogout;
$('#goBtn').onclick=doLogin;
$('#pw').onkeydown=e=>{ if(e.key==='Enter') doLogin(); };

// Restore active HttpOnly cookie session automatically if present
A('me').then(j=>{ if(j.ok){ CSRF=j.csrf||''; showApp(j.weakPassword); } }).catch(()=>{});
`

const ADMIN_HTML = () => BASE(
  'Abdul MD — Admin Panel',
  `<div class="row" style="margin-bottom:8px">
     <h1 class="sp">⚙️ Abdul MD Admin Panel</h1>
     <button class="g" id="thBtn">◐</button>
     <button class="g" id="lo" style="display:none">Logout</button>
   </div>
   <div id="weakBan" class="warn-ban" style="display:none">
     ⚠️ Security Alert: Mojooda admin password kamzor hai. <b>Security</b> tab mein ja kar kam az kam 10 characters ka mazboot password set karein.
   </div>
   <div class="card" id="login">
     <h3>🔒 Admin Login</h3>
     <p class="m" style="margin-bottom:10px">Owner password darj karein. 5 ghalat koshishon par IP 15 minute ke liye lock ho jayegi.</p>
     <div class="row">
       <input id="pw" type="password" class="sp" autocomplete="current-password" placeholder="Owner Password">
       <button id="goBtn">Unlock Panel</button>
     </div>
     <div id="le" class="msg"></div>
   </div>
   <div id="app" style="display:none">
     <div class="tabs" id="tb"></div>
     <div id="v"></div>
   </div>
   <div id="mBg" class="modal-bg">
     <div class="modal">
       <h3 id="mTitle">Confirm Password</h3>
       <p id="mDesc" class="m"></p>
       <input id="mPw" type="password" style="width:100%;margin:10px 0" placeholder="Admin Password dubara darj karein">
       <div class="row">
         <button id="mOk" class="r sp">Confirm</button>
         <button id="mCancel" class="g">Cancel</button>
       </div>
     </div>
   </div>`,
  ADMIN_JS
)

module.exports = { ADMIN_HTML, STATUS_HTML }
