(() => {
  const items = FITWISE_DATA.strength;
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  let muscle = 'all', level = 'all';

  const card = x => `<div class="col-md-6 col-xl-4" id="${x.id}"><article class="card-x card-hover">
    ${FW.image(`assets/images/${x.id}.svg`, `ท่า ${x.name}: จังหวะเริ่มต้นและจังหวะออกแรง`)}
    <div class="card-pad"><span class="tag">${x.group}</span>${FW.levelTag(x.level)}
      <h2 class="h4 mt-2">${x.name}</h2>
      <p class="small mb-1"><strong>กล้ามเนื้อเป้าหมาย:</strong> ${x.target}</p>
      <p class="small mb-1"><strong>อุปกรณ์:</strong> ${x.equipment}</p>
      <p class="small"><strong>Sets × Reps:</strong> ${x.sets}</p>
      <details><summary>วิธีทำทีละขั้น</summary><ol>${x.steps.map(s => `<li>${s}</li>`).join('')}</ol></details>
      <details><summary>ข้อผิดพลาดที่พบบ่อย</summary>${FW.list(x.mistakes)}</details>
      <details><summary>ความปลอดภัยและท่าสำหรับมือใหม่</summary>${FW.list(x.safety)}</details>
    </div></article></div>`;

  function render() {
    const query = search.value.trim().toLowerCase();
    const shown = items.filter(x => (muscle === 'all' || x.group === muscle) && (level === 'all' || x.level === level) &&
      [x.name, x.target, x.equipment, x.group].join(' ').toLowerCase().includes(query));
    grid.innerHTML = shown.length ? shown.map(card).join('') : FW.emptyState();
    document.getElementById('count').textContent = `แสดง ${shown.length} จาก ${items.length} ท่า`;
  }

  const options = key => [['all', 'ทั้งหมด'], ...[...new Set(items.map(x => x[key]))].map(v => [v, v])];
  FW.filterButtons(document.getElementById('filters'), options('group'), v => { muscle = v; render(); });
  FW.filterButtons(document.getElementById('levels'), [['all', 'ทุกระดับ'], ['Beginner', 'Beginner'], ['Intermediate', 'Intermediate']], v => { level = v; render(); });
  search.addEventListener('input', render);
  render();
})();
