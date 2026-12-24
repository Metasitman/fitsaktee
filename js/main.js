/* Shared layout and helpers used by every page. */
const FW = (() => {
  const PAGES = [
    ['index.html', 'หน้าแรก'], ['calculator.html', 'คำนวณ'], ['cardio.html', 'Cardio'],
    ['workout.html', 'Weight Training'], ['schedule.html', 'ตารางฝึก'], ['nutrition.html', 'โภชนาการ'],
    ['knowledge.html', 'บทความ'], ['references.html', 'อ้างอิง']
  ];
  const LEVELS = { Beginner: 'tag', Intermediate: 'tag tag-mid', Advanced: 'tag tag-hard' };

  const escapeHtml = value => String(value).replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const levelTag = level => `<span class="${LEVELS[level] || 'tag'}">${level}</span>`;
  const list = items => `<ul class="mb-2">${items.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;
  const image = (src, alt, cls = 'card-img') =>
    `<img class="${cls}" src="${src}" alt="${escapeHtml(alt)}" loading="lazy" width="640" height="400">`;
  const emptyState = () => `<div class="col-12 empty-state"><i class="bi bi-search"></i>
    <h3 class="h5 mt-3">ไม่พบรายการที่ค้นหา</h3><p>ลองใช้คำอื่น หรือเลือกตัวกรอง "ทั้งหมด"</p></div>`;

  /** Renders a row of toggle buttons and calls onChange with the chosen value. */
  function filterButtons(container, options, onChange) {
    container.innerHTML = options.map(([value, label], i) =>
      `<button type="button" class="btn btn-sm ${i ? 'btn-outline-primary' : 'btn-primary'}" data-value="${value}" aria-pressed="${!i}">${label}</button>`).join('');
    container.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      container.querySelectorAll('button').forEach(b => {
        const active = b === button;
        b.className = `btn btn-sm ${active ? 'btn-primary' : 'btn-outline-primary'}`;
        b.setAttribute('aria-pressed', active);
      });
      onChange(button.dataset.value);
    });
  }

  function renderLayout() {
    const current = location.pathname.split('/').pop() || 'index.html';
    const links = PAGES.map(([href, label]) =>
      `<li class="nav-item"><a class="nav-link px-3 ${href === current ? 'active' : ''}" ${href === current ? 'aria-current="page"' : ''} href="${href}">${label}</a></li>`).join('');
    document.getElementById('site-header').innerHTML = `
      <a class="skip-link" href="#main">ข้ามไปเนื้อหา</a>
      <nav class="navbar navbar-expand-xl fixed-top"><div class="container">
        <a class="navbar-brand" href="index.html"><i class="bi bi-activity"></i> FitSakTee</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="เปิดเมนู"><span class="navbar-toggler-icon"></span></button>
        <div class="collapse navbar-collapse" id="nav"><ul class="navbar-nav ms-auto">${links}</ul></div>
      </div></nav><div style="height:64px"></div>`;
    document.getElementById('site-footer').innerHTML = `
      <footer class="site-footer"><div class="container"><div class="row g-4">
        <div class="col-md-5"><h2 class="h5 text-white"><i class="bi bi-activity"></i> FitSakTee</h2>
          <p class="small">ความรู้ด้านการออกกำลังกายและโภชนาการเพื่อการศึกษาทั่วไป ไม่ใช่คำแนะนำทางการแพทย์ ผู้มีโรคประจำตัว ตั้งครรภ์ หรือมีความต้องการทางโภชนาการเฉพาะ ควรปรึกษาผู้เชี่ยวชาญ</p></div>
        <div class="col-md-4"><h2 class="h6 text-white">เมนู</h2><div class="row row-cols-2 small">${PAGES.map(([h, l]) => `<div class="col"><a href="${h}">${l}</a></div>`).join('')}</div></div>
        <div class="col-md-3 small"><h2 class="h6 text-white">แหล่งอ้างอิง</h2><p><a href="references.html">ดูรายการอ้างอิงและเครดิตภาพ <i class="bi bi-arrow-right"></i></a></p></div>
      </div></div></footer>
      <button type="button" class="back-to-top" aria-label="กลับขึ้นด้านบน"><i class="bi bi-arrow-up"></i></button>`;
    const top = document.querySelector('.back-to-top');
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 400), { passive: true });
  }

  // Swap any image that fails to load for a local placeholder.
  document.addEventListener('error', event => {
    const img = event.target;
    if (img.tagName === 'IMG' && !img.dataset.fallback) {
      img.dataset.fallback = '1';
      img.src = 'assets/images/fallback.svg';
    }
  }, true);

  renderLayout();
  return { escapeHtml, levelTag, list, image, emptyState, filterButtons };
})();
