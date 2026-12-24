(() => {
  const STORE = 'fitwise-profile';
  const GOALS = { loss: 'ลดไขมัน', maintain: 'รักษาน้ำหนัก', gain: 'เพิ่มกล้ามเนื้อ' };
  const form = document.getElementById('calc-form');
  const results = document.getElementById('results');
  const placeholder = results.innerHTML;
  const fmt = n => Math.round(n).toLocaleString('th-TH');
  let data = null, goal = 'maintain';

  const readForm = () => Object.fromEntries(new FormData(form));

  function showErrors(errors) {
    ['sex', 'age', 'height', 'weight', 'activity'].forEach(name => {
      const field = form.elements[name];
      field.classList.toggle('is-invalid', Boolean(errors[name]));
      field.setAttribute('aria-invalid', Boolean(errors[name]));
      document.getElementById(`${name}-error`).textContent = errors[name] || '';
    });
  }

  function metric(title, value, note) {
    return `<div class="col-sm-4"><div class="card-x card-pad"><div class="small text-secondary">${title}</div>
      <div class="metric">${value}</div><div class="small">${note}</div></div></div>`;
  }

  function goalPanel() {
    const g = data.goals[goal];
    if (!g) return `<div class="note mt-3">ไม่แนะนำให้ลดแคลอรี่จากข้อมูลนี้ เพราะ BMI ต่ำกว่าเกณฑ์ หรือพลังงานที่ใช้ใกล้ค่าต่ำสุดที่ปลอดภัยแล้ว แนะนำให้ปรึกษาแพทย์หรือนักกำหนดอาหาร</div>`;
    const macro = [['Protein', g.protein, 4, '#174C3C'], ['Carbohydrate', g.carbs, 4, '#C5E86C'], ['Fat', g.fat, 9, '#A8C3A0']];
    const total = macro.reduce((sum, m) => sum + m[1] * m[2], 0);
    return `<div class="mt-3"><div class="small text-secondary">ช่วงแคลอรี่ที่แนะนำต่อวัน</div>
      <div class="metric">${fmt(g.range[0])} – ${fmt(g.range[1])} <span class="fs-6">kcal</span></div>
      <div class="macro-bar my-3" aria-hidden="true">${macro.map(m => `<span style="width:${m[1] * m[2] / total * 100}%;background:${m[3]}"></span>`).join('')}</div>
      <div class="row text-center">${macro.map(m => `<div class="col-4"><span class="d-inline-block rounded-circle me-1" style="width:10px;height:10px;background:${m[3]}"></span>${m[0]}<div class="h4 mb-0">${m[1]} g</div><small class="text-secondary">${fmt(m[1] * m[2])} kcal</small></div>`).join('')}</div></div>`;
  }

  function render() {
    results.innerHTML = `<div class="row g-3">
      ${metric('BMI', data.bmi.toFixed(1), data.category + ' (เกณฑ์สากล WHO)')}
      ${metric('BMR', fmt(data.bmr), 'kcal/วัน ขณะพัก')}
      ${metric('TDEE', fmt(data.tdee), 'kcal/วัน รวมกิจกรรม')}
      <div class="col-12"><div class="card-x card-pad"><h2 class="h5">เป้าหมายของคุณ</h2>
        <div class="filter-bar" id="goal-buttons"></div><div id="goal-panel"></div></div></div>
      <div class="col-12"><div class="note small">ตัวเลขเหล่านี้เป็น<strong>ค่าประมาณ</strong> ไม่ใช่การวินิจฉัยหรือค่าที่วัดได้จริง สำหรับคนเอเชีย ความเสี่ยงสุขภาพอาจเพิ่มตั้งแต่ BMI 23 (เสี่ยงสูงที่ 27.5) และ BMI ไม่แยกกล้ามเนื้อกับไขมัน ลองติดตามน้ำหนัก 2–3 สัปดาห์แล้วปรับแคลอรี่ตามจริง</div></div>
    </div>`;
    const order = [goal, ...Object.keys(GOALS).filter(k => k !== goal)];
    FW.filterButtons(document.getElementById('goal-buttons'), order.map(k => [k, GOALS[k]]), value => {
      goal = value;
      document.getElementById('goal-panel').innerHTML = goalPanel();
    });
    document.getElementById('goal-panel').innerHTML = goalPanel();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const input = readForm();
    const errors = FitCalc.validate(input);
    showErrors(errors);
    if (Object.keys(errors).length) {
      results.innerHTML = placeholder;
      form.querySelector('.is-invalid').focus();
      return;
    }
    data = FitCalc.calculate(input);
    render();
    try {
      if (form.elements.remember.checked) localStorage.setItem(STORE, JSON.stringify(input));
      else localStorage.removeItem(STORE);
    } catch (e) { /* storage unavailable: the calculator still works */ }
    if (window.innerWidth < 992) results.scrollIntoView({ behavior: 'smooth' });
  });

  form.addEventListener('reset', () => {
    showErrors({});
    results.innerHTML = placeholder;
    try { localStorage.removeItem(STORE); } catch (e) { /* ignore */ }
  });

  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (saved) Object.entries(saved).forEach(([k, v]) => {
      if (k === 'remember') form.elements.remember.checked = true;
      else if (form.elements[k]) form.elements[k].value = v;
    });
  } catch (e) { /* ignore corrupt or unavailable storage */ }
})();
