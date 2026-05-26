function updateNotifBadge(){
  const count=events.filter(e=>{const d=daysBetween(TODAY,e.date);return d>=0&&d<=7&&e.type==='Examen';}).length;
  const b=document.getElementById('notif-badge');
  b.textContent=count||'';b.style.display=count?'':'none';
}
function renderNotificaciones(){
  const upcoming=events.filter(e=>e.date>=TODAY).sort((a,b)=>a.date.localeCompare(b.date));
  const exams=upcoming.filter(e=>e.type==='Examen');
  const rest=upcoming.filter(e=>e.type!=='Examen');
  document.getElementById('notif-summary').textContent=`${upcoming.length} evento${upcoming.length!==1?'s':''} próximo${upcoming.length!==1?'s':''}`;
  renderNotifGroup('notif-exams','Exámenes próximos','📝',exams);
  renderNotifGroup('notif-rest','Otros eventos','📌',rest);
}
function renderNotifGroup(elId,title,icon,items){
  function urg(ev){
    const d=daysBetween(TODAY,ev.date);
    if(d===0) return {label:'¡HOY!',c:'#ef4444',cls:'urg-now'};
    if(d===1) return {label:'MAÑANA',c:'#f59e0b',cls:'urg-tmrw'};
    if(d<=7)  return {label:`${d} días`,c:'#3b82f6',cls:'urg-soon'};
    return       {label:`${d} días`,c:'#8898b8',cls:'urg-far'};
  }
  const itemsHtml=items.map(ev=>{
    const u=urg(ev);
    return `<div class="ev-card ${u.cls}" style="border:1px solid transparent">
      <div style="display:flex;gap:14px">
        <div style="font-size:22px;flex-shrink:0">${evIcon(ev.type)}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px">
            <p style="font-weight:700;font-size:14px">${ev.title}</p>
            <span style="background:${u.c}25;color:${u.c};border-radius:99px;font-size:11px;font-weight:700;padding:3px 10px;flex-shrink:0;margin-left:8px">${u.label}</span>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <span style="font-size:12px;color:var(--muted)">📅 ${ev.date.split('-').reverse().join('/')}</span>
            <span style="font-size:12px;color:var(--muted)">🕐 ${ev.time}</span>
            <span style="font-size:12px;padding:1px 8px;border-radius:99px;background:${evBg(ev.type)};color:${evColor(ev.type)}">${ev.type}</span>
          </div>
          ${ev.notes?`<p style="font-size:12px;color:var(--muted);margin-top:6px">${ev.notes}</p>`:''}
          ${ev.link?`<a href="${ev.link}" target="_blank" style="display:inline-flex;align-items:center;gap:4px;margin-top:8px;font-size:12px;color:var(--blue);font-weight:600">🔗 Unirse →</a>`:''}
        </div>
      </div>
    </div>`;
  }).join('');
  document.getElementById(elId).innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">
      <span style="font-size:20px">${icon}</span>
      <h3 style="font-weight:700;font-size:17px">${title}</h3>
      <span style="background:rgba(59,130,246,.15);color:var(--blue-l);border-radius:99px;font-size:11px;font-weight:700;padding:2px 8px">${items.length}</span>
    </div>
    ${itemsHtml||`<div style="text-align:center;padding:24px 0;color:var(--dim)"><p style="font-size:14px">Sin alertas pendientes ✓</p></div>`}`;
}