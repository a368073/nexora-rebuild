let calY=2026,calM=4,selDay=25;

function renderCalendar(){
  document.getElementById('cal-title').textContent=`${MONTHS[calM]} ${calY}`;
  const firstDOW=new Date(calY,calM,1).getDay();
  const daysInM=new Date(calY,calM+1,0).getDate();
  let html='';
  for(let i=0;i<firstDOW;i++) html+='<div></div>';
  for(let d=1;d<=daysInM;d++){
    const ds=mkDate(calY,calM,d);
    const evs=events.filter(e=>e.date===ds);
    const isToday=ds===TODAY;
    const isSel=d===selDay;
    const dots=evs.slice(0,3).map(ev=>`<div class="ev-dot" style="background:${evColor(ev.type)}"></div>`).join('');
    const extra=evs.length>3?`<span style="font-size:9px;color:var(--muted)">+${evs.length-3}</span>`:'';
    html+=`<div class="cal-cell${isToday?' today':''}${isSel?' selected':''}" onclick="selectDay(${d})">
      <span class="cal-num">${d}</span>
      ${dots}${extra}
    </div>`;
  }
  document.getElementById('cal-cells').innerHTML=html;
  renderDayPanel();
}

function selectDay(d){
  selDay=d;
  renderCalendar();
}
function prevMonth(){
  if(calM===0){calY--;calM=11;}else calM--;
  selDay=1;
  renderCalendar();
}
function nextMonth(){
  if(calM===11){calY++;calM=0;}else calM++;
  selDay=1;
  renderCalendar();
}

function renderDayPanel(){
  const ds=mkDate(calY,calM,selDay);
  const dayEvs=events.filter(e=>e.date===ds).sort((a,b)=>a.time.localeCompare(b.time));
  document.getElementById('day-title').textContent=`${selDay} de ${MONTHS[calM]}`;
  document.getElementById('day-count').textContent=`${dayEvs.length} evento${dayEvs.length!==1?'s':''}`;
  if(!dayEvs.length){
    document.getElementById('day-events').innerHTML=`<div style="text-align:center;padding:40px 0;color:var(--dim)"><p style="font-size:26px;margin-bottom:8px">📭</p><p style="font-size:14px">Sin eventos</p><p style="font-size:12px;margin-top:4px">Haz clic en + para agregar</p></div>`;
    return;
  }
  document.getElementById('day-events').innerHTML=dayEvs.map(ev=>`
    <div class="ev-card" style="background:${evBg(ev.type)};border-color:${evColor(ev.type)}30">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
        <div style="flex:1;min-width:0">
          <p style="font-weight:700;font-size:14px;margin-bottom:6px">${ev.title}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <span class="ev-tag" style="background:${evColor(ev.type)}25;color:${evColor(ev.type)}">${evIcon(ev.type)} ${ev.type}</span>
            <span class="ev-tag" style="background:rgba(255,255,255,.05);color:var(--muted)">🕐 ${ev.time}</span>
          </div>
        </div>
        <div style="display:flex;gap:4px;margin-left:8px;flex-shrink:0">
          <button onclick="editEvent(${ev.id})" style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:15px;padding:4px">✎</button>
          <button onclick="deleteEvent(${ev.id})" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:15px;padding:4px">✕</button>
        </div>
      </div>
      ${ev.notes?`<p style="font-size:12px;color:var(--muted);padding:6px 8px;background:rgba(0,0,0,.2);border-radius:6px">${ev.notes}</p>`:''}
      ${ev.link?`<a href="${ev.link}" target="_blank" style="display:inline-flex;align-items:center;gap:4px;margin-top:8px;font-size:12px;color:var(--blue);font-weight:600">🔗 Unirse a reunión →</a>`:''}
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════════════════
// EVENT CRUD
// ═══════════════════════════════════════════════════════════
let editingEventId=null;

function openNewEvent(){
  editingEventId=null;
  document.getElementById('modal-title').textContent='Nuevo evento';
  document.getElementById('modal-del-btn').style.display='none';
  document.getElementById('ev-title').value='';
  document.getElementById('ev-type').value='Clase';
  document.getElementById('ev-date').value=mkDate(calY,calM,selDay);
  document.getElementById('ev-time').value='09:00';
  document.getElementById('ev-link').value='';
  document.getElementById('ev-notes').value='';
  document.getElementById('event-modal').style.display='flex';
}
function editEvent(id){
  const ev=events.find(e=>e.id===id);
  if(!ev) return;
  editingEventId=id;
  document.getElementById('modal-title').textContent='Editar evento';
  document.getElementById('modal-del-btn').style.display='';
  document.getElementById('ev-title').value=ev.title;
  document.getElementById('ev-type').value=ev.type;
  document.getElementById('ev-date').value=ev.date;
  document.getElementById('ev-time').value=ev.time;
  document.getElementById('ev-link').value=ev.link||'';
  document.getElementById('ev-notes').value=ev.notes||'';
  document.getElementById('event-modal').style.display='flex';
}
function saveEvent(){
  const title=document.getElementById('ev-title').value.trim();
  const date=document.getElementById('ev-date').value;
  if(!title||!date) return;
  const ev={
    id:editingEventId||Date.now(),
    title,
    type:document.getElementById('ev-type').value,
    date,time:document.getElementById('ev-time').value,
    link:document.getElementById('ev-link').value,
    notes:document.getElementById('ev-notes').value
  };
  if(editingEventId) events=events.map(e=>e.id===editingEventId?ev:e);
  else events.push(ev);
  closeEventModal();
  renderCalendar();
  if(document.getElementById('page-dashboard').classList.contains('active')) renderDashboard();
  updateNotifBadge();
}
function deleteEvent(id){
  events=events.filter(e=>e.id!==id);
  renderDayPanel();
  renderCalendar();
  updateNotifBadge();
}
function deleteCurrentEvent(){
  if(editingEventId) deleteEvent(editingEventId);
  closeEventModal();
}
function closeEventModal(){
  document.getElementById('event-modal').style.display='none';
}