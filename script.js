// Task 1: Employee Salary Dashboard
let employees = [
    {
        id: 101,
        name: "Naveen",
        salary: 45000
    },
    {
        id: 102,
        name: "Rahul",
        salary: 55000
    },
    {
        id: 103,
        name: "Priya",
        salary: 120000
    },
    {
        id: 104,
        name: "Karthik",
        salary: 70000
    }
];
let employeeNames = employees.map(employee => employee.name);
console.log("Employee Names:");
console.log(employeeNames);

let highSalary = employees.filter(employee => employee.salary > 50000);
console.log("\nEmployees with Salary > 50000");
console.log(highSalary);

let firstHighSalary = employees.find(employee => employee.salary > 100000);
console.log("\nFirst Employee Salary > 100000");
console.log(firstHighSalary);

let totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);

console.log("\nTotal Salary Expense :", totalSalary);


// Task 2: E-Commerce Cart Management
let cart1 = [
    "Laptop",
    "Mouse"
];

let cart2 = [
    "Keyboard",
    "Monitor"
];

let finalCart = [...cart1, ...cart2];

console.log("Merged Cart");
console.log(finalCart);

let updatedCart = [...finalCart, "Webcam"];

console.log("\nUpdated Cart");
console.log(updatedCart);

function checkout(...products) {

    console.log("\nProducts Purchased");
    console.log(products);

    console.log("Total Products :", products.length);
}

checkout("Laptop", "Mouse", "Keyboard", "Monitor", "Webcam");

// Task 3: Student Report Card
let student = {

    name: "Rahul",

    department: "MERN",

    marks: [95, 90, 88, 92, 85]

};

let { name, department, marks } = student;

let [subject1, subject2, subject3] = marks;

let total = marks.reduce((sum, mark) => sum + mark, 0);

let average = total / marks.length;

console.log("Student Name :", name);

console.log("Department :", department);

console.log("First Subject :", subject1);

console.log("Second Subject :", subject2);

console.log("Third Subject :", subject3);

console.log("Total Marks :", total);

console.log("Average Marks :", average);

// Task 4: Product Search System
let search = "   Laptop Bag   ";

console.log("Original :", search);

let cleanSearch = search.trim();

console.log("Trim :", cleanSearch);

let lower = cleanSearch.toLowerCase();

console.log("Lowercase :", lower);

if (lower.includes("laptop")) {

    console.log("Product Found");

} else {

    console.log("Product Not Found");

}

let highlight = cleanSearch.replace("Laptop", "**Laptop**");

console.log(highlight);

// Task 5: Movie Collection Manager
let movies = [

    "Leo",
    "GOAT",
    "Retro"
];

movies.push("Coolie");

movies.push("Dragon");

console.log("After Push");

console.log(movies);

movies.pop();

console.log("\nAfter Pop");

console.log(movies);

movies.shift();

console.log("\nAfter Shift");

console.log(movies);

movies.unshift("Thug Life");

console.log("\nAfter Unshift");

console.log(movies);

movies.splice(2, 1, "Jailer");

console.log("\nAfter Splice");

console.log(movies);

let ratings = [

    4.2,

    4.9,

    3.8,

    5.0,

    4.5

];

ratings.sort((a, b) => b - a);

console.log("\nRatings Descending");

console.log(ratings);

if (movies.includes("Jailer")) {

    console.log("\nMovie Available");

} else {

    console.log("\nMovie Not Available");

}