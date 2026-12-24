/* Pure calculation functions (no DOM), so they can be tested with Node. */
const FitCalc = (() => {
  const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725, extra: 1.9 };
  const LIMITS = { age: [18, 80], height: [120, 230], weight: [30, 250] };
  const MIN_KCAL = { male: 1500, female: 1200 };
  const PROTEIN_PER_KG = { loss: 1.8, maintain: 1.4, gain: 1.6 };
  const FAT_SHARE = 0.25;

  const round10 = n => Math.round(n / 10) * 10;
  const bmi = (weight, height) => weight / (height / 100) ** 2;
  // Mifflin-St Jeor: 10W + 6.25H - 5A, then +5 (male) or -161 (female)
  const bmr = (sex, weight, height, age) => 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161);
  const tdee = (bmrValue, activity) => bmrValue * ACTIVITY[activity];

  function bmiCategory(value) {
    if (value < 18.5) return 'น้ำหนักน้อย';
    if (value < 25) return 'ปกติ';
    if (value < 30) return 'น้ำหนักเกิน';
    return 'โรคอ้วน';
  }

  /** Returns a map of field name to error message; empty when input is valid. */
  function validate(input) {
    const errors = {};
    if (!['male', 'female'].includes(input.sex)) errors.sex = 'กรุณาเลือกเพศตามสรีระ';
    if (!ACTIVITY[input.activity]) errors.activity = 'กรุณาเลือกระดับกิจกรรม';
    Object.entries(LIMITS).forEach(([key, [min, max]]) => {
      const value = Number(input[key]);
      if (input[key] === '' || !Number.isFinite(value) || value < min || value > max)
        errors[key] = `กรุณากรอกตัวเลขระหว่าง ${min} ถึง ${max}`;
    });
    if (!errors.age && !Number.isInteger(Number(input.age))) errors.age = 'กรุณากรอกอายุเป็นจำนวนเต็ม';
    return errors;
  }

  /**
   * Daily calorie range per goal, or null when the goal is not advisable.
   * Fat loss is a moderate 300-500 kcal deficit that never goes below BMR
   * or the sex-specific minimum, and is not offered to underweight users.
   */
  function goalRange(goal, sex, bmrValue, tdeeValue, bmiValue) {
    if (goal === 'maintain') return [round10(tdeeValue - 100), round10(tdeeValue + 100)];
    if (goal === 'gain') return [round10(tdeeValue + 200), round10(tdeeValue + 350)];
    if (bmiValue < 18.5) return null;
    const floor = Math.ceil(Math.max(bmrValue, MIN_KCAL[sex]) / 10) * 10;
    const low = Math.max(round10(tdeeValue - 500), floor);
    const high = round10(tdeeValue - 300);
    return high >= low ? [low, high] : null;
  }

  /** Grams of protein, fat and carbohydrate for a calorie target. */
  function macros(goal, kcal, weight, height) {
    // Above BMI 30, base protein on the weight at BMI 25 to avoid inflated targets.
    const reference = bmi(weight, height) >= 30 ? 25 * (height / 100) ** 2 : weight;
    const protein = Math.round(reference * PROTEIN_PER_KG[goal]);
    const fat = Math.round(kcal * FAT_SHARE / 9);
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    return { protein, fat, carbs };
  }

  function calculate(input) {
    const weight = Number(input.weight), height = Number(input.height), age = Number(input.age);
    const bmiValue = bmi(weight, height);
    const bmrValue = bmr(input.sex, weight, height, age);
    const tdeeValue = tdee(bmrValue, input.activity);
    const goals = {};
    ['loss', 'maintain', 'gain'].forEach(goal => {
      const range = goalRange(goal, input.sex, bmrValue, tdeeValue, bmiValue);
      goals[goal] = range && { range, ...macros(goal, (range[0] + range[1]) / 2, weight, height) };
    });
    return { bmi: bmiValue, category: bmiCategory(bmiValue), bmr: bmrValue, tdee: tdeeValue, goals };
  }

  return { ACTIVITY, LIMITS, bmi, bmr, tdee, bmiCategory, validate, goalRange, macros, calculate };
})();
if (typeof module !== 'undefined') module.exports = FitCalc;
