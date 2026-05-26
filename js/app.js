// ═══════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════
function goTo(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  document.getElementById('page-'+page).classList.add('active');
  document.getElementById('page-'+page).style.animation='none';
  void document.getElementById('page-'+page).offsetWidth;
  document.getElementById('page-'+page).style.animation='fadeUp .3s ease';
  if(page==='dashboard') renderDashboard();
  if(page==='agenda') renderCalendar();
  if(page==='calculadora') renderCalculadora();
  if(page==='notificaciones') renderNotificaciones();
  updateNotifBadge();
}

// ═══════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════
const pad=n=>String(n).padStart(2,'0');
const mkDate=(y,m,d)=>`${y}-${pad(m+1)}-${pad(d)}`;
const daysBetween=(a,b)=>Math.ceil((new Date(b)-new Date(a))/(1000*60*60*24));
function evColor(type){return (EV_TYPES[type]||EV_TYPES.Otro).c}
function evBg(type){return (EV_TYPES[type]||EV_TYPES.Otro).bg}
function evIcon(type){return (EV_TYPES[type]||EV_TYPES.Otro).i}

// ═══════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════
function initApp(){
  renderDashboard();
  updateNotifBadge();
  updatePomDisplay();
  if('Notification' in window&&Notification.permission==='default') Notification.requestPermission();
}