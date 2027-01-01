
// =====================================
// WEEK 4 - TASK 2: JAVASCRIPT ARRAYS
// Student Management System
// =====================================


// 1. CREATING AN ARRAY

let students = ["Rahul", "Priya", "Amit", "Sujeet"];

console.log("Original Students:", students);


// 2. ACCESSING ARRAY ELEMENTS

console.log("First Student:", students[0]);

console.log("Second Student:", students[1]);


// 3. ADDING ELEMENTS

// Add a student at the end
students.push("Neha");

console.log("After Adding:", students);


// Add a student at the beginning
students.unshift("Karan");

console.log("After Adding at Beginning:", students);


// 4. REMOVING ELEMENTS

// Remove the last student
students.pop();

console.log("After Removing Last Student:", students);


// Remove the first student
students.shift();

console.log("After Removing First Student:", students);


// 5. UPDATING AN ELEMENT

students[1] = "Anjali";

console.log("After Updating:", students);


// 6. ITERATING THROUGH AN ARRAY

console.log("Student List:");

students.forEach(function(student) {
    console.log(student);
});


// 7. BASIC ARRAY METHODS

// Find the number of students
console.log("Total Students:", students.length);


// Check whether a student exists
console.log("Is Rahul Present?", students.includes("Rahul"));


// Find the position of a student
console.log("Position of Amit:", students.indexOf("Amit"));


// Create a sorted copy of the array
let sortedStudents = [...students].sort();

console.log("Sorted Students:", sortedStudents);


// Convert array into a string
console.log("Student Names:", students.join(", "));


// 8. USING FILTER METHOD

let filteredStudents = students.filter(function(student) {
    return student.length > 4;
});

console.log("Names with More Than 4 Letters:", filteredStudents);
