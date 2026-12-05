//q1

// var name=window.prompt("enter your name");
// var age=window.prompt("enter your age");
// var year = 2026-age;
// console.log("Hello "+name+ "! you are "+age+" years old and were born around "+year);

//q2
// var egp = Number(window.prompt("Enter amount in EGP"));
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");

//q3
// var num = Number(window.prompt("Enter a number"));

// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }

//q4
// var hour = Number(window.prompt("Enter hour (0-23)"));

// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else {
//   console.log("Good evening!");
// }

//q5
// var score1 = Number(window.prompt("Enter score 1"));
// var score2 = Number(window.prompt("Enter score 2"));
// var score3 = Number(window.prompt("Enter score 3"));

// var avg = (score1 + score2 + score3) / 3;
// var status = "";

// if (avg >= 50) {
//   status = "Pass";
// } else {
//   status = "Fail";
// }

// console.log("Average: " + avg.toFixed(2) + ", Status: " + status);

//q6

// var num1 = Number(window.prompt("Enter first number"));
// var num2 = Number(window.prompt("Enter second number"));
// var operator = window.prompt("Enter operator (+, -, *, /)");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num1 / num2;
//     break;
//   default:
//     result = "Invalid operator";
// }

// console.log(num1 + " " + operator + " " + num2 + " = " + result);
//
//q7
// var num = Number(window.prompt("Enter a number"));

// for (var i = 1; i <= 10; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }

//q8

// var result = "";

// for (var i = 2; i <= 10; i += 2) {
//   result = result + i ;
// }
// console.log(result);

//q9
// var factorial = 1;

// for (var i = 1; i <=5; i++) {
//   factorial = factorial * i;
// }
// console.log(factorial);

//q10

// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);

//q11
// var num1 = Number(window.prompt("Enter num1"));
// var num2 = Number(window.prompt("Enter num2"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

//q12

// var age = Number(window.prompt("Enter your age"));
// var ticketInput = window.prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(ticketInput === "yes");
// var canEnter = false;

// if (age >= 18 || hasTicket) {
//   canEnter = true;
// }

// console.log("Access granted: " + canEnter);

//q13

// var a = Number(window.prompt("Enter a"));
// var b = Number(window.prompt("Enter b"));
// var c = Number(window.prompt("Enter c"));
// var largest;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }
// console.log("Largest number is: " + largest);
//q14
// var hours = Number(window.prompt("Enter hours worked"));
// var rate = Number(window.prompt("Enter hourly rate"));

// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

//q15

// var weight = Number(window.prompt("Enter weight (kg)"));
// var height = Number(window.prompt("Enter height (m)"));

// var bmi = weight / (height * height);
// var category = "";

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + "\n" + category);

//q16

// var amount = Number(window.prompt("Enter purchase amount"));
// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

//q17

// var currentBalance = Number(window.prompt("Enter current balance"));
// var operation = Number(window.prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit)"));
// var amount = 0;

// if (operation === 2 || operation === 3) {
//   amount = Number(window.prompt("Enter amount"));
// }

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case 2:
//     currentBalance = currentBalance - amount;
//     console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//     break;
//   case 3:
//     currentBalance = currentBalance + amount;
//     console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//     break;
//   default:
//     console.log("Invalid operation");
// }

//q18
// var result="";
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     result+="FizzBuzz ";
//   } else if (i % 3 === 0) {
//     result+="Fizz ";
//   } else if (i % 5 === 0) {
//     result+="Buzz ";
//   } else {
//    result +=i+" ";
//   }
// }
// console.log(result);

//q19
// var rows = Number(window.prompt("Enter number of rows"));
// for (var i = 1; i <= rows; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line = line + "*";
//   }
//   console.log(line);
// }

//q20
// var num = window.prompt("Enter a number");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);