(() => {
  const programs = FITWISE_DATA.programs;
  const days = document.getElementById('days');

  function render(key) {
    const program = programs[key];
    document.getElementById('summary').textContent = program.summary;
    days.innerHTML = program.days.map(([day, sessionKey]) => {
      const s = FITWISE_DATA.sessions[sessionKey];
      const rows = s.exercises.map(([name, sets, rest]) =>
        `<tr><th scope="row" class="fw-medium">${name}</th><td>${sets}</td><td>${rest}</td></tr>`).join('');
      return `<div class="col-lg-6"><article class="card-x card-pad">
        <div class="eyebrow">${day}</div><h2 class="h4">${s.focus}</h2>
        ${rows ? `<div class="table-responsive"><table class="table table-sm small align-middle">
          <thead><tr><th>ท่า / กิจกรรม</th><th>Sets × Reps</th><th>พัก</th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
        <p class="small mb-0"><i class="bi bi-info-circle"></i> ${s.notes}</p></article></div>`;
    }).join('');
  }

  const hash = location.hash.slice(1);
  const first = programs[hash] ? hash : 'beginner';
  const order = [first, ...Object.keys(programs).filter(k => k !== first)];
  FW.filterButtons(document.getElementById('levels'), order.map(k => [k, programs[k].name]), render);
  render(first);
})();
