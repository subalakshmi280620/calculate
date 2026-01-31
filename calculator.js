function calc() {
  let h = height.value / 100;
  let w = weight.value;
  let bmi = (w / (h * h)).toFixed(2);
  let msg = bmi < 18 ? "Underweight" :
            bmi < 25 ? "Normal" : "Overweight";
  result.innerText = `BMI: ${bmi} (${msg})`;
}

function reset() {
  height.value = weight.value = result.innerText = "";
}
