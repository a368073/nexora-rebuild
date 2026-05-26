function renderDashboard(){
  const todayEvs=events.filter(e=>e.date===TODAY).sort((a,b)=>a.time.localeCompare(b.time));
  const upcoming=events.filter(e=>e.date>TODAY).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));
  const exams=events.filter(e=>e.type==='Examen'&&e.date>=TODAY);
  const totalSec=pomSessions.reduce((s,ss)=>s+ss.duration,0);
  const hrs=Math.floor(totalSec/3600),mins=Math.floor((totalSec%3600)/60);

  // Stats
  document.getElementById('dash-stats').innerHTML=[
    {label:'Eventos hoy',val:todayEvs.length,sub:'programados',c:'#3b82f6',i:'📅'},
    {label:'Exámenes próximos',val:exams.length,sub:'pendientes',c:exams.length?'#f59e0b':'#10b981',i:'📝'},
    {label:'Sesiones Pomodoro',val:pomSessions.length,sub:'completadas',c:'#10b981',i:'⏱'},
    {label:'Tiempo de estudio',val:hrs?`${hrs}h ${mins}m`:`${mins}m`,sub:'hoy',c:'#8b5cf6',i:'🎯'},
  ].map(createStatCard).join('');

  // Today
  const todayHtml=todayEvs.length?todayEvs.map(ev=>`
    <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)">
      <div style="width:4px;height:48px;border-radius:4px;background:${evColor(ev.type)};flex-shrink:0"></div>
      <div style="flex:1;min-width:0">
        <p style="font-weight:600;font-size:14px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ev.title}</p>
        <p style="font-size:12px;color:var(--muted)">${evIcon(ev.type)} ${ev.time} · ${ev.type}</p>
      </div>
      ${ev.link?`<a href="${ev.link}" target="_blank" style="padding:4px 10px;background:rgba(59,130,246,.15);color:var(--blue-l);border-radius:8px;font-size:11px;font-weight:600;white-space:nowrap">Unirse</a>`:''}
    </div>
  `).join(''):`<div style="text-align:center;padding:32px 0;color:var(--dim)"><p style="font-size:24px;margin-bottom:8px">✨</p><p style="font-size:14px">Sin eventos hoy</p></div>`;
  document.getElementById('dash-today').innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <h2 style="font-weight:700;font-size:17px">Hoy</h2>
      <button onclick="goTo('agenda')" style="background:none;border:none;color:var(--blue);cursor:pointer;font-size:13px;font-weight:600">Ver agenda →</button>
    </div>${todayHtml}`;

  // Upcoming
  const upHtml=upcoming.slice(0,4).map(ev=>{
    const c=evColor(ev.type);
    const d=daysBetween(TODAY,ev.date);
    const dlabel=d===1?'Mañana':`En ${d} días`;
    return `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
      <div style="width:40px;height:40px;border-radius:10px;background:${evBg(ev.type)};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${evIcon(ev.type)}</div>
      <div style="flex:1;min-width:0">
        <p style="font-weight:600;font-size:13px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ev.title}</p>
        <p style="font-size:12px;color:var(--muted)">${ev.date.split('-').reverse().join('/')} · ${ev.time}</p>
      </div>
      ${d<=7?`<span style="font-size:11px;font-weight:600;padding:3px 8px;border-radius:6px;background:${evBg(ev.type)};color:${c};flex-shrink:0">${dlabel}</span>`:''}
    </div>`}).join('');
  document.getElementById('dash-upcoming').innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <h2 style="font-weight:700;font-size:17px">Próximos eventos</h2>
    </div>${upHtml||'<div style="text-align:center;padding:32px 0;color:var(--dim)"><p style="font-size:14px">No hay eventos próximos</p></div>'}`;
}