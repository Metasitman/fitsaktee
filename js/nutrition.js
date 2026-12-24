(() => {
  const items = FITWISE_DATA.foods;
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  let category = 'all';

  const card = x => `<div class="col-sm-6 col-lg-4"><article class="card-x card-hover">
    ${FW.image(`assets/images/${x.id}.svg`, `ภาพประกอบ ${x.name}`)}
    <div class="card-pad"><span class="tag">${x.category}</span>
      <h2 class="h5 mt-2 mb-0">${x.name}</h2><p class="small text-secondary">${x.thai} · ${x.serving}</p>
      <div class="nutri mb-3"><div><b>${x.kcal}</b><small>kcal</small></div><div><b>${x.protein} g</b><small>Protein</small></div>
        <div><b>${x.carbs} g</b><small>Carbs</small></div><div><b>${x.fat} g</b><small>Fat</small></div></div>
      <p class="small mb-0">${x.note}</p></div></article></div>`;

  function render() {
    const query = search.value.trim().toLowerCase();
    const shown = items.filter(x => (category === 'all' || x.groups.includes(category)) &&
      [x.name, x.thai, x.category].join(' ').toLowerCase().includes(query));
    grid.innerHTML = shown.length ? shown.map(card).join('') : FW.emptyState();
    document.getElementById('count').textContent = `แสดง ${shown.length} จาก ${items.length} รายการ (ค่าประมาณ)`;
  }

  FW.filterButtons(document.getElementById('filters'),
    [['all', 'ทั้งหมด'], ['Protein', 'Protein'], ['Carbohydrates', 'Carbohydrates'], ['Healthy Fats', 'Healthy Fats'], ['Vegetables & Fruits', 'ผักและผลไม้'], ['Thai Dishes', 'เมนูไทย']],
    value => { category = value; render(); });
  search.addEventListener('input', render);
  render();
})();
