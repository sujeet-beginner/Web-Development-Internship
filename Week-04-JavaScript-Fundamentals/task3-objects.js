
// =====================================
// WEEK 4 - TASK 3: JAVASCRIPT OBJECTS
// Student, Course and Product Management
// =====================================


// 1. CREATING A STUDENT OBJECT

let student = {
    name: "Sujeet",
    age: 21,
    course: "Web Development",
    marks: 85
};

console.log("===== STUDENT OBJECT =====");

// Accessing object properties
console.log("Student Name:", student.name);
console.log("Student Age:", student.age);
console.log("Course:", student.course);
console.log("Marks:", student.marks);


// Updating an existing property
student.age = 22;

console.log("Updated Age:", student.age);


// Adding a new property
student.city = "Pune";

console.log("Added City:", student.city);


// Removing a property
delete student.marks;

console.log("After Removing Marks:", student);


// 2. CREATING A COURSE OBJECT

let course = {
    courseName: "JavaScript",
    duration: "3 Months",
    level: "Beginner"
};

console.log("\n===== COURSE OBJECT =====");

// Accessing properties
console.log("Course Name:", course.courseName);
console.log("Duration:", course.duration);

// Updating a property
course.level = "Intermediate";

// Adding a property
course.instructor = "Mr. Sharma";

// Removing a property
delete course.duration;

console.log("Updated Course Object:", course);


// 3. CREATING A PRODUCT OBJECT

let product = {
    productName: "Laptop",
    price: 50000,
    brand: "HP"
};

console.log("\n===== PRODUCT OBJECT =====");

// Accessing properties
console.log("Product:", product.productName);
console.log("Price:", product.price);

// Updating a property
product.price = 55000;

// Adding a property
product.stock = 10;

// Removing a property
delete product.brand;

console.log("Updated Product Object:", product);


// 4. ACCESSING OBJECT VALUES USING KEYS

console.log("\n===== OBJECT KEYS AND VALUES =====");

console.log("Student Properties:", Object.keys(student));

console.log("Student Values:", Object.values(student));
