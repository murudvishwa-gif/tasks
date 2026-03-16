// 1
let num = Number(prompt("Enter a number"));
console.log(num + 10);

// 2
let a = Number(prompt("Enter first number"));
let b = Number(prompt("Enter second number"));
console.log(a + b);

// 3
let value = prompt("Enter any value");
console.log(Boolean(value));

// 4
let n = Number("123");
console.log(n * 5);

// 5
console.log(Number(true));
console.log(Number(false));

// 6
let str = prompt("Enter string");
console.log(Boolean(str));

// 7
let x = Number("100");
let y = Number("50");
console.log(x - y);

// 8
console.log(Number(null));
console.log(Number(undefined));
console.log(Number(""));

// 9
console.log("10" + 20); 
// Result: "1020" because string + number becomes string concatenation

// 10
let z = Number("25");
console.log(z > 20);


// 11 Age vote check
let age = Number(prompt("Enter age"));
if(age >= 18){
console.log("Eligible to vote");
}else{
console.log("Not eligible");
}

// 12 Positive or negative
let num2 = Number(prompt("Enter number"));
if(num2 >= 0){
console.log("Positive");
}else{
console.log("Negative");
}

// 13 Even or odd
let num3 = Number(prompt("Enter number"));
if(num3 % 2 === 0){
console.log("Even");
}else{
console.log("Odd");
}

// 14 Largest of 3
let n1 = Number(prompt("Enter first number"));
let n2 = Number(prompt("Enter second number"));
let n3 = Number(prompt("Enter third number"));

let largest = Math.max(n1,n2,n3);
console.log("Largest:",largest);

// 15 Temperature
let temp = Number(prompt("Enter temperature"));

if(temp > 35){
console.log("Hot day");
}else if(temp < 20){
console.log("Cold day");
}else{
console.log("Normal weather");
}

// 16 Pass or fail
let marks = Number(prompt("Enter marks"));
if(marks >= 35){
console.log("Pass");
}else{
console.log("Fail");
}

// 17 Login check
let username = prompt("Enter username");
let password = prompt("Enter password");

if(username === "admin" && password === "1234"){
console.log("Login successful");
}else{
console.log("Invalid login");
}

// 18 Leap year
let year = Number(prompt("Enter year"));

if((year%4===0 && year%100!==0) || year%400===0){
console.log("Leap year");
}else{
console.log("Not leap year");
}

// 19 Time greeting
let time = Number(prompt("Enter hour (0-24)"));

if(time < 12){
console.log("Morning");
}else if(time < 16){
console.log("Afternoon");
}else if(time < 20){
console.log("Evening");
}else{
console.log("Night");
}

// 20 Salary tax
let salary = Number(prompt("Enter salary"));

if(salary >= 50000){
console.log("Tax:", salary*0.20);
}else if(salary >= 30000){
console.log("Tax:", salary*0.10);
}else{
console.log("No tax");
}


// 21 Print 1 to 10
for(let i=1;i<=10;i++){
console.log(i);
}

// 22 Countdown
for(let i=10;i>=1;i--){
console.log(i);
}

// 23 Even numbers 1-50
for(let i=1;i<=50;i++){
if(i%2===0){
console.log(i);
}
}

// 24 Odd numbers 1-50
for(let i=1;i<=50;i++){
if(i%2!==0){
console.log(i);
}
}

// 25 Multiplication table
let table = Number(prompt("Enter number"));

for(let i=1;i<=10;i++){
console.log(table + " x " + i + " = " + table*i);
}

// 26 Sum 1-100
let sum = 0;

for(let i=1;i<=100;i++){
sum += i;
}
console.log("Sum:",sum);

// 27 Factorial
let factNum = Number(prompt("Enter number"));
let fact = 1;

for(let i=1;i<=factNum;i++){
fact *= i;
}
console.log("Factorial:",fact);

// 28 Divisible by 5 count
let count = 0;

for(let i=1;i<=100;i++){
if(i%5===0){
count++;
}
}
console.log(count);

// 29 Square 1-10
for(let i=1;i<=10;i++){
console.log(i*i);
}

// 30 Reverse number
let revNum = Number(prompt("Enter number"));
let reverse = 0;

while(revNum>0){
let digit = revNum%10;
reverse = reverse*10 + digit;
revNum = Math.floor(revNum/10);
}
console.log(reverse);


// 31 Array print
let fruits = ["apple","banana","orange"];

for(let fruit of fruits){
console.log(fruit);
}

// 32 Count elements
let arr = [1,2,3,4,5];
console.log(arr.length);

// 33 Largest in array
let numbers = [10,20,5,40,15];
console.log(Math.max(...numbers));

// 34 Sum of array
let arrSum = 0;

for(let num of numbers){
arrSum += num;
}
console.log(arrSum);

// 35 Even numbers from array
let arr2 = [2,5,8,11,20];

for(let num of arr2){
if(num%2===0){
console.log(num);
}
}


// 36 Object keys and values
let person = {
name:"John",
age:25,
city:"Chennai"
};

for(let key in person){
console.log(key, person[key]);
}

// 37 Count properties
console.log(Object.keys(person).length);

// 38 Check salary property
if("salary" in person){
console.log("Salary exists");
}else{
console.log("Salary not found");
}

// 39 Print only values
for(let key in person){
console.log(person[key]);
}

// 40 Employee object
let employee = {
name:"Rahul",
role:"Developer",
salary:50000,
department:"IT"
};

console.log(employee.name);
console.log(employee.role);
console.log(employee.salary);
console.log(employee.department);