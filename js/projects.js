// Auto-generate project cards from data/projects.json
(async function(){
  const listEl = document.getElementById('projectsList');
  try{
    const res = await fetch('data/projects.json');
    const projects = await res.json();
    if(!projects || projects.length === 0){
      listEl.innerHTML = '<div class="muted">No projects yet — add items to <code>data/projects.json</code>.</div>';
      return;
    }
    listEl.innerHTML = projects.map(p => `
      <article class="project-card reveal">
        <h4>${escapeHtml(p.title)}</h4>
        <p class="muted">${escapeHtml(p.description)}</p>
        <div class="project-meta">
          ${(p.tags||[]).map(t=>`<span class="chip">${escapeHtml(t)}</span>`).join('')}
          ${p.live ? `<a class="chip" href="${p.live}" target="_blank" rel="noopener">Live</a>` : ''}
          ${p.repo ? `<a class="chip" href="${p.repo}" target="_blank" rel="noopener">Repo</a>` : ''}
        </div>
      </article>
    `).join('');
    // add reveal classes after render
    setTimeout(()=>document.querySelectorAll('.reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('show'), i*80)), 80);
  }catch(e){
    listEl.innerHTML = '<div class="muted">Could not load projects.json — check path.</div>';
    console.error(e);
  }

  function escapeHtml(str){ if(!str) return ''; return str.replace(/[&<>"']/g, s=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" }[s])); }
})();
