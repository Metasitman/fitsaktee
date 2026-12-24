// Run with: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const C = require('../js/calculator-core.js');

test('male sample: 30y, 175cm, 70kg, moderate', () => {
  const r = C.calculate({ sex: 'male', age: 30, height: 175, weight: 70, activity: 'moderate' });
  assert.strictEqual(r.bmr, 1648.75);            // 700 + 1093.75 - 150 + 5
  assert.ok(Math.abs(r.tdee - 2555.5625) < 1e-6);
  assert.strictEqual(r.bmi.toFixed(1), '22.9');
  assert.deepStrictEqual(r.goals.loss.range, [2060, 2260]);
});

test('female sample: 25y, 160cm, 55kg, light', () => {
  assert.strictEqual(C.bmr('female', 55, 160, 25), 1264);
  assert.strictEqual(C.tdee(1264, 'light'), 1738);
});

test('no fat-loss target when underweight or near the safe minimum', () => {
  assert.strictEqual(C.calculate({ sex: 'female', age: 22, height: 170, weight: 48, activity: 'light' }).goals.loss, null);
  assert.strictEqual(C.calculate({ sex: 'female', age: 70, height: 150, weight: 45, activity: 'sedentary' }).goals.loss, null);
});

test('fat-loss range never goes below BMR or the minimum', () => {
  for (const sex of ['male', 'female'])
    for (const activity of Object.keys(C.ACTIVITY))
      for (let weight = 40; weight <= 200; weight += 10)
        for (let height = 140; height <= 200; height += 10) {
          const r = C.calculate({ sex, age: 40, height, weight, activity });
          if (r.goals.loss) assert.ok(r.goals.loss.range[0] >= Math.max(r.bmr, sex === 'male' ? 1500 : 1200));
        }
});

test('invalid input is rejected', () => {
  const errors = C.validate({ sex: '', age: '17', height: 'abc', weight: '-5', activity: '' });
  assert.deepStrictEqual(Object.keys(errors).sort(), ['activity', 'age', 'height', 'sex', 'weight']);
});
