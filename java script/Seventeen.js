let operator = prompt("Enter an operator (+, -, *, /):");
let a = (prompt("Enter first number:"));
let b = (prompt("Enter second number:"));
a=Number(a);
b=Number(b);

switch (operator) {
    case '+':
        console.log("Result: " + (a + b));
        break;
    case '-':
        console.log("Result: " + (a - b));
        break;
    case '*':
        console.log("Result: " + (a * b));
        break;
    case '/':
        if (b !== 0) {
            console.log("Result: " + (a / b));
        } else {
            console.log("Invalid division");
        }
        break;
    default:
        console.log("Invalid operator");
}
