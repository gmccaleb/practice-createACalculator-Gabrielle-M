// Scenario: You are building a calculator for an online math game. The
// calculator must include functionality to perform the following:
// ● Absolute Value Calculation: Given any number, return its absolute
// value.
function calculateAbsValue(num){
    return Math.abs(num);
}

// ● Power Calculation: Calculate and return the value of a base raised to a specific power.
function calculatePower(baseNum, power){
    return Math.pow(baseNum, power);
}
// ● Square Root Finder: Calculate the square root of a number.
function calculateSquareRoot(num){
    return Math.sqrt(num);
}
// ● Maximum and Minimum Finder: From a given set of numbers, determine the largest and smallest values.
function findMax(numbers){
    // Chose array for reusability
    return Math.max(...numbers);   
}
function findMin(numbers){
    return Math.min(...numbers);
}



// ● Random Number Generator: Generate a random integer within a specified range.
function createRandomNum(max, min){
    return Math.abs(Math.floor(Math.random() * (max - min) + min));
}


// ● Custom Rounding: Round a number to a specified number of decimal places.
function roundNumber(num, precision){
    let floor = Math.floor(num); // 5
    let base = calculatePower(10, precision); // 10^2 = 100
    let change = num - floor; // 5.954 - 5 = .954
    let decimal = Math.round((change * base )) / base ; // round(.954*100) = round(95.4) s/b 95, then 95/100 = .95
    return floor + decimal;
}


// Step-by-Step Tasks:
// 1. Write a function for each operation listed above using the Math
// module.
// 2. Test each function with sample inputs to ensure it works as intended.
// 3. Combine the individual functions into a single "calculator" program
// where the user can select an operation and input the required values.
// 4. Test the calculator by performing the following:
// ● Find the absolute value of -45.67.
console.log(`The absolute value of -45.67 is ${calculateAbsValue(-45.67)}`);
// ● Raise 5 to the power of 3.
console.log(`5 to the power of 3 is ${calculatePower(5, 3)}`);
// ● Calculate the square root of 144.
console.log(`The square root of 144 is ${calculateSquareRoot(144)}`);
// ● Determine the largest and smallest values from [3, 78, -12, 0.5, 27].
console.log(`The max value is ${findMax([3, 78, -12, 0.5, 27])} and the min value is ${findMin([3, 78, -12, 0.5, 27])}`);
// ● Generate a random number between 1 and 5
console.log(`Random number between 1 and 5 is ${createRandomNum(5, 1)}`);




let input = require('readline-sync');


function getChoice(){
    // This function can be expanded to include user input and selection of operations
    
    let choice = input.questionInt(`Choose an operation by entering the corresponding number:
    1. Absolute Value Calculation
    2. Power Calculation
    3. Square Root Finder
    4. Maximum and Minimum Finder
    5. Random Number Generator
    6. Custom Rounding
    7. Exit
    `);
    
    return choice;
}



function calculator(){
let running = true;
    while (running){
    let option = getChoice();
    
    
    if (option === 1) {
        let num = input.questionInt("Enter a number to find its absolute value: ");
        console.log(`The absolute value of ${num} is ${calculateAbsValue(num)}`);
    }
    else if (option === 2) {
        let baseNum = input.questionInt("Enter the base number: ");
        let power = input.questionInt("Enter the power: ");
        console.log(`${baseNum} to the power of ${power} is ${calculatePower(baseNum, power)}`);
    }
    else if (option === 3) {
        let num = input.questionInt("Enter a number to find its square root: ");
        console.log(`The square root of ${num} is ${calculateSquareRoot(num)}`);
    }
    else if (option === 4) {
        let choiceNumbers = input.question("Enter a set of numbers separated by space: ");
        let numbers = choiceNumbers.split(' ');
        console.log(`The max value is ${findMax(numbers)} and the min value is ${findMin(numbers)}`);
        
 }
    else if (option === 5) {
        let max = input.questionInt("Enter the maximum value for the random number: ");
        let min = input.questionInt("Enter the minimum value for the random number: ");
        console.log(`Random number between ${min} and ${max} is ${createRandomNum(max, min)}`);
    }
    else if (option === 6) {
        let num = input.questionFloat("Enter a number to round: ");
        let precision = input.questionInt("Enter the number of decimal places to round to: ");
        console.log(`The number ${num} rounded to ${precision} decimal places is ${roundNumber(num, precision)}`);
    }
    else if (option === 7) {
        console.log("\nExiting the calculator. Goodbye!");
        running = false;
    }
    else {
        console.log("Invalid option. Please try again.");
    
    
}
        
}
}

calculator();

// This code was completed by Eric and Gabrielle on 8/13/2025