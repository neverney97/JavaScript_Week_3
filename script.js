// normal functions
function Emma(a,b) {
    console.log(a+b);
}

// calling normal function
Emma(10,20);

// arrow function
const Me = (name) => {
    console.log("I am " + name);
}

// calling the arrow function
Me("Emma");


// function return
const addNum = (plus) => {
    let answer = 5 + plus;
    return answer;
}

// calling the function return
console.log(addNum(743));


// Pre-built functions
// alert function
alert("This is an alert box!");

// confirm function
let result = confirm("Are you sure?");

// prompt function
let age = prompt("Please enter your age:");
console.log("Your age is: " + age);

// Objects
// Object are variables, but they contain many values.
// Objects are written as name:value pairs
let customer = {
    name: "Emma",
    age: 25,
    address: "123 Main St",
    email: "nani@emma.com"
};

// Accessing object properties
console.log(customer.name); // Output: Emma
