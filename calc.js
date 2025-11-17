const display = document.getElementById('display');
let currentNumber = "";
let firstNumber = null;
let operator = null;
let secondNumber = null;

//handling button events
const buttons = document.querySelectorAll(".btn");
buttons.forEach((button => {
    button.addEventListener("click", () => {
        currentNumber += button.textContent;
        display.textContent = currentNumber;

    });
}));

//clear function
const clear = document.querySelector(".clearbtn");
clear.addEventListener("click", () => {
    currentNumber = "" ;
    display.textContent = 0;

})

//delete function
const del = document.querySelector(".deletebtn");
del.addEventListener("click", () => {
    currentNumber = currentNumber.slice(0, -1);
    display.textContent = currentNumber ;
    if(display.textContent === ""){
        display.textContent = 0;
    };
});

//operation functions

function addition(firstNumber, secondNumber){
    return firstNumber + secondNumber;
}

function subtraction(firstNumber, secondNumber){
    return firstNumber - secondNumber;
}

function multiplication(firstNumber, secondNumber){
    return firstNumber * secondNumber;
}

function division(firstNumber, secondNumber){
    return firstNumber / secondNumber;
}

function remainder(firstNumber, secondNumber){
    return firstNumber % secondNumber;
}

//calculate function

function calculate(firstNumber, operator, secondNumber){
    switch(operator){
        case "+" :
            return addition(firstNumber,secondNumber);
        case "-":
            return subtraction(firstNumber, secondNumber);
        case "*":
            return multiplication(firstNumber, secondNumber);
        case "/":
            if(secondNumber === 0) return "Error";
            return division(firstNumber,secondNumber);
        case "%":
            return remainder(firstNumber,secondNumber);
        default:
            return "Unknown operator";

    }
}

//operators
const operators = document.querySelectorAll(".operator");
operators.forEach((operatorBtn => {
    operatorBtn.addEventListener("click", () => {
        firstNumber = Number(currentNumber);
        operator = operatorBtn.textContent;
        currentNumber = "";
        display.textContent = operator;
    });
}));

// equalBtn

const results = document.querySelector(".equalTobtn");
results.addEventListener("click", () => {
    secondNumber = Number(currentNumber);
    const result = calculate(firstNumber, operator, secondNumber);
    display.textContent = result;
    currentNumber = result.toString();
});





