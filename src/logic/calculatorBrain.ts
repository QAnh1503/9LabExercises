export interface BmiOutput {
  bmiResult: string;
  resultText: string;
  interpretation: string;
}

export function calculateBmi(heightCm: number, weightKg: number): BmiOutput {
  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);
  const bmiResult = bmi.toFixed(1);

  if (bmi >= 25) {
    return {
      bmiResult,
      resultText: 'OVERWEIGHT',
      interpretation:
        'You have a higher than normal body weight. Try to exercise more.',
    };
  }
  if (bmi >= 18.5) {
    return {
      bmiResult,
      resultText: 'NORMAL',
      interpretation: 'You have a normal body weight. Good job!',
    };
  }
  return {
    bmiResult,
    resultText: 'UNDERWEIGHT',
    interpretation:
      'You have a lower than normal body weight. You can eat a bit more.',
  };
}
