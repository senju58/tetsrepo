const val1input = document.getElementById("value1");
const val2input = document.getElementById("value2");
const operatorSelect = document.getElementById("choice");
const formulaarea = document.getElementById("formula");
const resultarea = document.getElementById("result");

val1input.addEventListener("input", calculate);
val2input.addEventListener("input", calculate);
operatorSelect.addEventListener("change", calculate);

function calculate() {
  console.log("calculate実行");
  const val1 = parseFloat(val1input.value);
  const val2 = parseFloat(val2input.value);
  const operator = operatorSelect.value;

  if (isNaN(val1) || isNaN(val2)) {
    formulaarea.textContent = "計算式：";
    resultarea.textContent = "両方の数値を入力してください：";
    return;
  }

  let result;
  let symbol;

  if (operator === "addition") {
    result = val1 + val2;
    symbol = "+";
  } else if (operator === "subtraction") {
    result = val1 - val2;
    symbol = "-";
  } else if (operator === "multiplication") {
    result = val1 * val2;
    symbol = "×";
  } else if (operator === "division") {
    if (val2 === 0) {
      formulaarea.textContent = "計算式：";
      resultarea.textContent = "0で割ることはできません。";
      return;
    }
    result = val1 / val2;
    symbol = "÷";
  } else {
    formulaarea.textContent = "計算式：";
    resultarea.textContent = "演算子が正しくありません。";
    return;
  }

  formulaarea.textContent = `計算式: ${val1} ${symbol} ${val2}`;
  resultarea.textContent = `計算結果: ${result}`;

  console.log(formulaarea);
  console.log(resultarea);
}
