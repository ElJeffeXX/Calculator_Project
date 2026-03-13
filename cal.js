//global variables
let firstNum = '';
let secondNum = '';
let operator = '';
let newNum = true;

//addNumber function
function addNumber(num) {
    let display= document.getElementById('display');
    console.log(display);
    if (newNum) {
        display.value = num;
        newNum = false;
    } 
    else {
        display.value += num;
    }
}

//function to add operator
function addOperator(op) {
    let display = document.getElementById('display');
    firstNum = display.value;
    operator = op;
    newNum = true;

}

//function to calculate
function calculate() {
    let display = document.getElementById('display');
    let result;
    let num1 = Number(firstNum);
    let num2 = Number(display.value);
    if (operator === '+') {
        result = num1 + num2;
    }   else if (operator === '-') {
        result = num1 - num2;
    }   else if (operator === '*') {
        result = num1 * num2;
    }   else if (operator === '/') {
        result = num1 / num2;
    } else {
        return;
    }
    display.value = result;
    firstNum = '';
    operator = '';
    newNum = true;
}

//function to clear display
function clearDisplay() {
    document.getElementById('display').value = '';
    firstNum = '';
    operator = '';
    newNum = true;
}