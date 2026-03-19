//create calculation history array to store all calculations details
let calculationsHistory = [];

//function to add calculations to history as they go
function addHistory(num1, num2, sign, result) {
  let calculationObj = {
    firstNum: num1,
    secondNum: num2,
    operator: sign,
    result: result,
  };

  calculationsHistory.push(calculationObj); //use push method to add items in history array
  console.log("saving....");
}

//arithemtic operators functions

//addition
function add(x, y) {
  let result = x + y;
  addHistory(x, y, "+", result);
  return result;
}

//subtraction
function minus(x, y) {
  let result = x - y;
  addHistory(x, y, "-", result);
  return result;
}

//multiplication
function multiply(x, y) {
  let result = x * y;
  addHistory(x, y, "*", result);
  return result;
}

// division
function divide(x, y) {
  if (y === 0) {
    console.log("Cannot divide by 0");
  }
  let result = x / y;
  addHistory(x, y, "/", result);
  return result;
}

console.log(add(5, 3));
console.log(multiply(7, 8));

//fuction to show all calculations history
function showHistory() {
  if (calculationsHistory === 0) {
    console.log("No calculations yet!");
  } else {
    console.log("History: ");
    //loop through calculationsHistory array
    for (let i = 0; i < calculationsHistory.length; i++) {
      let calcValue = calculationsHistory[i];
      console.log(
        `${calcValue.firstNum} ${calcValue.operator} ${calcValue.secondNum} = ${calcValue.result}`,
      );
    }
  }
}

console.log(divide(7, 0));
console.log(divide(7, 2));
console.log(showHistory());
