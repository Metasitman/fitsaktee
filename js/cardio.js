(() => {
  const items = FITWISE_DATA.cardio;
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  let category = 'all';

  const card = x => `<div class="col-md-6 col-xl-4"><article class="card-x card-hover">
    ${FW.image(`assets/images/${x.id}.svg`, `ภาพประกอบท่า ${x.name}`)}
    <div class="card-pad"><span class="tag">${x.category}</span>${FW.levelTag(x.level)}
      <h2 class="h4 mt-2">${x.name} <small class="text-secondary fs-6">${x.thai}</small></h2>
      <p>${x.description}</p>
      <p class="small mb-2"><i class="bi bi-clock"></i> <strong>ระยะเวลาแนะนำ:</strong> ${x.duration}</p>
      <details><summary>ประโยชน์หลัก</summary>${FW.list(x.benefits)}</details>
      <details><summary>เคล็ดลับสำหรับมือใหม่</summary>${FW.list(x.tips)}</details>
      <details><summary>ข้อควรระวัง</summary>${FW.list(x.safety)}</details>
    </div></article></div>`;

  function render() {
    const query = search.value.trim().toLowerCase();
    const shown = items.filter(x => (category === 'all' || x.category === category) &&
      [x.name, x.thai, x.description, x.level, ...x.benefits].join(' ').toLowerCase().includes(query));
    grid.innerHTML = shown.length ? shown.map(card).join('') : FW.emptyState();
    document.getElementById('count').textContent = `แสดง ${shown.length} จาก ${items.length} รายการ`;
  }

  FW.filterButtons(document.getElementById('filters'),
    [['all', 'ทั้งหมด'], ...[...new Set(items.map(x => x.category))].map(c => [c, c])],
    value => { category = value; render(); });
  search.addEventListener('input', render);
  render();
})();
