let selSubjId=1;

function computeAvg(parciales){
  const done=parciales.filter(p=>p.grade!==null);
  if(!done.length) return 0;
  return done.reduce((s,p)=>s+p.grade*p.weight,0)/done.reduce((s,p)=>s+p.weight,0);
}
function computeNeeded(parciales,minPass){
  const earned=parciales.filter(p=>p.grade!==null).reduce((s,p)=>s+p.grade*p.weight/100,0);
  const remW=parciales.filter(p=>p.grade===null).reduce((s,p)=>s+p.weight,0);
  if(!remW) return null;
  return Math.max(0,(minPass-earned)*100/remW);
}
function barColor(v){return v>=90?'#10b981':v>=70?'#3b82f6':v>=60?'#f59e0b':'#ef4444'}

function renderCalculadora(){
  renderSubjectList();
  renderCalcPanel();
}
function renderSubjectList(){
  document.getElementById('subject-list').innerHTML=grades.map(g=>{
    const a=computeAvg(g.parciales);
    const c=barColor(a);
    const sel=g.id===selSubjId;
    return `<div onclick="selectSubject(${g.id})" style="padding:14px 16px;border-radius:12px;cursor:pointer;
      background:${sel?'rgba(59,130,246,.15)':'var(--card)'};border:1px solid ${sel?'rgba(59,130,246,.3)':'var(--border)'};
      transition:all .15s;margin-bottom:8px">
      <p style="font-weight:600;font-size:13px;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${g.subject}</p>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:12px;color:var(--muted)">Prom: </span>
        <span class="mono" style="font-size:15px;font-weight:700;color:${c}">${a.toFixed(1)}</span>
      </div>
    </div>`;
  }).join('');
}
function selectSubject(id){
  selSubjId=id;
  renderSubjectList();
  renderCalcPanel();
}
function renderCalcPanel(){
  const subj=grades.find(g=>g.id===selSubjId);
  if(!subj){document.getElementById('calc-panel').innerHTML='';return;}
  const avg=computeAvg(subj.parciales);
  const needed=computeNeeded(subj.parciales,subj.minPass);
  const totalW=subj.parciales.reduce((s,p)=>s+p.weight,0);
  const allDone=subj.parciales.every(p=>p.grade!==null);
  const passing=avg>=subj.minPass;
  const bc=barColor(avg);
  const progPct=Math.min(100,avg/subj.minPass*100).toFixed(0);

  const statsHtml=[
    {label:'Promedio actual',val:avg.toFixed(2),c:bc,sub:`Peso registrado: ${totalW}%`},
    {label:'Estado',val:allDone?(passing?'✓ Aprobado':'✗ Reprobado'):(needed!==null&&needed>100?'⚠ En riesgo':'📊 En curso'),c:allDone?(passing?'#10b981':'#ef4444'):(needed&&needed>100?'#f59e0b':'#3b82f6'),sub:''},
    {label:'Nota necesaria',val:needed===null?'—':(needed>100?'>100':needed.toFixed(1)),c:needed===null?'var(--muted)':needed>100?'#ef4444':needed>80?'#f59e0b':'#10b981',sub:needed===null?'Todo completado':needed>100?'Imposible con mínimo':'Para aprobar'},
  ].map(({label,val,c,sub})=>`
    <div class="card" style="padding:20px">
      <p style="font-size:12px;color:var(--muted);margin-bottom:8px;font-weight:500">${label}</p>
      <p class="mono" style="font-size:28px;font-weight:800;color:${c};line-height:1;margin-bottom:4px">${val}</p>
      ${sub?`<p style="font-size:11px;color:var(--dim)">${sub}</p>`:''}
    </div>`).join('');

  const rowsHtml=subj.parciales.map((p,i)=>{
    const gc=p.grade===null?'var(--dim)':barColor(p.grade);
    return `<tr>
      <td style="font-weight:600">${p.name}</td>
      <td style="text-align:center"><span style="padding:4px 12px;background:var(--surface);border-radius:8px;font-weight:600;font-size:13px">${p.weight}%</span></td>
      <td style="text-align:center">
        <input type="number" min="0" max="100" value="${p.grade===null?'':p.grade}" placeholder="—"
          onchange="setGrade(${subj.id},${i},this.value)"
          style="width:80px;text-align:center;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:18px;color:${gc};padding:6px;background:var(--surface)">
      </td>
      <td><button onclick="removeParcel(${subj.id},${i})" style="background:none;border:none;color:var(--dim);cursor:pointer;font-size:16px;padding:4px">✕</button></td>
    </tr>`;
  }).join('');

  document.getElementById('calc-panel').innerHTML=`
    <div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">
        <div>
          <h1 style="font-size:22px;font-weight:800;margin-bottom:4px">${subj.subject}</h1>
          <p style="color:var(--muted);font-size:13px">Calificación mínima aprobatoria: <strong>${subj.minPass}</strong></p>
        </div>
        <button class="btn btn-danger" style="font-size:12px;padding:6px 12px" onclick="removeSubject(${subj.id})">Eliminar materia</button>
      </div>

      <div class="grid-4" style="margin-bottom:20px;grid-template-columns:repeat(3,1fr)">${statsHtml}</div>

      <div class="card" style="margin-bottom:20px;padding:20px">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px">
          <span style="font-size:14px;font-weight:600">Progreso hacia el aprobatorio</span>
          <span class="mono" style="font-size:14px;font-weight:700;color:${bc}">${progPct}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progPct}%;background:${bc};box-shadow:0 0 12px ${bc}60"></div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:6px">
          <span style="font-size:11px;color:var(--dim)">Meta: ${subj.minPass} pts</span>
        </div>
      </div>

      <div class="card" style="padding:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <h3 style="font-weight:700;font-size:17px">Evaluaciones</h3>
          <div style="display:flex;gap:8px;align-items:center">
            ${totalW!==100?`<span style="font-size:12px;color:var(--amber)">⚠ Pesos suman ${totalW}%</span>`:''}
            <button class="btn btn-success" style="font-size:12px;padding:4px 12px" onclick="addParcel(${subj.id})">+ Agregar</button>
          </div>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>EVALUACIÓN</th>
              <th style="text-align:center">PESO</th>
              <th style="text-align:center">CALIFICACIÓN</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>`;
}

function setGrade(subjId,idx,val){
  const g=grades.find(g=>g.id===subjId);
  if(!g) return;
  g.parciales[idx].grade=val===''?null:Number(val);
  renderSubjectList();
  renderCalcPanel();
}
function removeParcel(subjId,idx){
  const g=grades.find(g=>g.id===subjId);
  if(!g||g.parciales.length<=1) return;
  g.parciales.splice(idx,1);
  renderCalcPanel();
}
function addParcel(subjId){
  const name=prompt('Nombre de la evaluación:');
  if(!name) return;
  const weight=parseInt(prompt('Peso % (ej: 20):')||'20');
  const g=grades.find(g=>g.id===subjId);
  if(g) g.parciales.push({name,weight,grade:null});
  renderCalcPanel();
}
function removeSubject(id){
  if(grades.length<=1){alert('Debes tener al menos una materia');return;}
  grades=grades.filter(g=>g.id!==id);
  selSubjId=grades[0].id;
  renderSubjectList();
  renderCalcPanel();
}
function showAddSubject(){
  const f=document.getElementById('add-subject-form');
  f.style.display=f.style.display==='none'?'block':'none';
}
function addSubject(){
  const name=document.getElementById('new-subj-name').value.trim();
  const min=parseInt(document.getElementById('new-subj-min').value)||60;
  if(!name) return;
  const id=Date.now();
  grades.push({id,subject:name,minPass:min,parciales:[{name:'Parcial 1',weight:50,grade:null},{name:'Final',weight:50,grade:null}]});
  selSubjId=id;
  document.getElementById('add-subject-form').style.display='none';
  document.getElementById('new-subj-name').value='';
  document.getElementById('new-subj-min').value='';
  renderSubjectList();
  renderCalcPanel();
}