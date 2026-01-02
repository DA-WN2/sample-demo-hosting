// console.log('hello');
// console.warn('Be careful');
// console.error('error');

// document.writeln("<h1>Welcome to JavaScript</h1>");
const pi = 3.14;
console.log(pi, typeof pi);

var myName = "Adil";
console.log(myName);
var myName = "Shan";
console.log(myName); //vars problem

let lastName = "Shan";
console.log(lastName);
// let lastName="C P"
// console.log(lastName); throws an error

let a = 3;
console.log((a += 2));
let time = new Date().getHours();
console.log(time);

if (time < 12) {
  console.log("Good Morning");
} else if (time >= 12 && time <= 15) {
  console.log("Good Afternoon");
} else if (time > 15 && time <= 19) {
  console.log("Good Evening");
} else {
  console.log("Good Night");
}
let sum = 0;
for (let i = 0; i <= 10; i++) {
  if (i % 2 === 0) {
    sum += i;
  }
}
console.log(`Sum is :${sum}`);

let student = {
  name: "Adil",
  age: 21,
  dept: "cse",
};
console.log(student.name, student["dept"]);

let seasons = ["winter", "summer", "rainy", "Autumn"];

for (let i = 0; i < seasons.length; i++) {
  console.log(seasons[i]);
}

// function SumOfEven(n = 10) {
//   let sum = 0;
//   for (let i = 0; i <= n; i++) {
//     if (i % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// // cSumOfEven();
// console.log(SumOfEven(20));

function vote(age) {
  if (age >= 18) {
    return `You are eligible to vote.`;
  } else {
    return `You are not eligible to vote yet. You Would have wait ${
      18 - age
    } years to vote`;
  }
}
console.log(vote(16));
console.log(vote(18));

const employees = [
  { name: "Sou", age: 21 },
  { name: "Sheena", age: 50 },
  { name: "Prakashan", age: 58 },
];

employees.forEach((val) => console.log(val)); //similiar to combination of lambda and map in python

const num = [10, 20, 30, 40, 50];

num.forEach((i) => console.log(i + 5));

//arrow fn

const add = (a, b) => a + b;

const SumOfEven = (n = 10) => {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }
  return sum;
};

console.log(SumOfEven(20));

/*
innerHtml
innerText
style
setAttribute(attribute,value)
*/
// document.querySelector('p').innerText="Hello"
document.getElementById("demo").innerHTML = "<h1>Hii</h1>";
console.log(document.getElementsByClassName("test"));

let x = document.getElementsByClassName("test");

document.getElementById("demo").innerText =
  'The first para of class "test" is :' + x[0].innerText;

document.body.style.fontSize = "25px";

document.querySelector("#output").innerText =
  "This is for testng query selector";

const button = document.querySelector("button");

button.addEventListener(
  "click",
  () => (document.getElementById("demo").innerText = new Date())
);
