function createStatCard({label,val,sub,c,i}){
  return `
    <div class="card stat-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <p style="font-size:12px;color:var(--muted);font-weight:500;margin-bottom:6px">
            ${label}
          </p>

          <p style="font-size:28px;font-weight:800;color:${c};line-height:1">
            ${val}
          </p>

          <p style="font-size:12px;color:var(--muted);margin-top:4px">
            ${sub}
          </p>
        </div>

        <span style="font-size:26px;opacity:.8">${i}</span>
      </div>
    </div>
  `;
}