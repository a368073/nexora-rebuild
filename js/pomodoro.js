const POM_MODES={work:{label:'Trabajo',dur:25*60,c:'#3b82f6'},short:{label:'Descanso Corto',dur:5*60,c:'#10b981'},long:{label:'Descanso Largo',dur:15*60,c:'#8b5cf6'}};
let pomMode='work',pomLeft=25*60,pomRunning=false,pomInterval=null,pomCount=0;

function setMode(m){
  clearInterval(pomInterval);pomRunning=false;
  pomMode=m;pomLeft=POM_MODES[m].dur;
  const c=POM_MODES[m].c;
  ['work','short','long'].forEach(k=>{
    const b=document.getElementById('mode-'+k);
    b.style.background=k===m?c:'transparent';
    b.style.color=k===m?'#fff':'var(--muted)';
  });
  document.getElementById('pom-arc').style.stroke=c;
  document.getElementById('pom-btn').style.background=c;
  document.getElementById('pom-btn').style.borderColor=c;
  document.getElementById('pom-btn').style.boxShadow=`0 0 32px ${c}50`;
  document.getElementById('pom-mode-label').textContent=POM_MODES[m].label;
  document.getElementById('pom-pulse').style.background=c;
  updatePomDisplay();
}
function updatePomDisplay(){
  const m=String(Math.floor(pomLeft/60)).padStart(2,'0');
  const s=String(pomLeft%60).padStart(2,'0');
  document.getElementById('pom-time').textContent=`${m}:${s}`;
  const circ=2*Math.PI*110;
  const prog=1-pomLeft/POM_MODES[pomMode].dur;
  document.getElementById('pom-arc').style.strokeDashoffset=circ*prog;
}
function pomToggle(){
  pomRunning=!pomRunning;
  document.getElementById('pom-btn').textContent=pomRunning?'⏸':'▶';
  document.getElementById('pom-pulse').style.display=pomRunning?'block':'none';
  if(pomRunning){
    pomInterval=setInterval(()=>{
      pomLeft--;
      updatePomDisplay();
      if(pomLeft<=0){
        clearInterval(pomInterval);pomRunning=false;
        document.getElementById('pom-btn').textContent='▶';
        document.getElementById('pom-pulse').style.display='none';
        if(pomMode==='work'){
          pomCount++;
          const task=document.getElementById('pom-task').value||'Sin título';
          const now=new Date();
          const at=now.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});
          pomSessions.push({task,duration:POM_MODES.work.dur,at});
          updatePomStats();
          renderPomLog();
        }
        document.getElementById('pom-count').textContent=`${pomCount}🍅`;
        if('Notification' in window&&Notification.permission==='granted'){
          new Notification('Nexora Pomodoro',{body:pomMode==='work'?'¡Sesión completada! Toma un descanso.':'¡Descanso terminado! A trabajar.'});
        }
      }
    },1000);
  } else {
    clearInterval(pomInterval);
  }
}
function pomReset(){
  clearInterval(pomInterval);pomRunning=false;pomLeft=POM_MODES[pomMode].dur;
  document.getElementById('pom-btn').textContent='▶';
  document.getElementById('pom-pulse').style.display='none';
  updatePomDisplay();
}
function updatePomStats(){
  document.getElementById('stat-sessions').textContent=pomSessions.length;
  document.getElementById('stat-pomodoros').textContent=pomCount;
  const totalMin=Math.floor(pomSessions.reduce((s,ss)=>s+ss.duration,0)/60);
  document.getElementById('stat-minutes').textContent=totalMin;
}
function renderPomLog(){
  if(!pomSessions.length) return;
  const c=POM_MODES[pomMode].c;
  document.getElementById('pom-log').innerHTML=[...pomSessions].reverse().map(s=>`
    <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)">
      <div style="width:36px;height:36px;border-radius:10px;background:rgba(59,130,246,.12);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">🍅</div>
      <div style="flex:1;min-width:0">
        <p style="font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.task}</p>
        <p style="font-size:12px;color:var(--muted)">${Math.floor(s.duration/60)} min · ${s.at}</p>
      </div>
      <span style="font-size:11px;padding:3px 8px;border-radius:99px;background:rgba(16,185,129,.12);color:#10b981;font-weight:600">✓</span>
    </div>
  `).join('');
}