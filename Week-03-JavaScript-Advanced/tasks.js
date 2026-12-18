// Create an array of study subjects
const subjects = ["HTML", "CSS", "JavaScript", "Python"];

// Access array elements
console.log(subjects[0]);
console.log(subjects[1]);
console.log(subjects[2]);
console.log(subjects[3]);


// Modify an array element
subjects[1] = "Advanced CSS";

console.log(subjects);

// Add a new subject to the array
subjects.push("React");

console.log(subjects);

// Remove the last subject from the array
subjects.pop();

console.log(subjects);

// Display the array on the webpage
const arrayOutput = document.getElementById("arrayOutput");

arrayOutput.textContent = subjects.join(", ");

// Create a student object
const student = {
    name: "Sujeet",
    age: 21,
    course: "Web Development"
};

// Access object properties
console.log(student.name);
console.log(student.age);
console.log(student.course);

// Modify student information
student.age = 22;

console.log(student);
// Add a new property to the student object
student.city = "Pune";

console.log(student);

// Remove a property from the student object
delete student.city;

console.log(student);

// Display student information on the webpage
const objectOutput = document.getElementById("objectOutput");

objectOutput.textContent =
    "Name: " + student.name +
    ", Age: " + student.age +
    ", Course: " + student.course;


// Create an array of student objects
const students = [
    {
        name: "Rahul",
        age: 20,
        course: "HTML"
    },
    {
        name: "Priya",
        age: 22,
        course: "CSS"
    },
    {
        name: "Amit",
        age: 21,
        course: "JavaScript"
    }
];


// Access student information
console.log(students[0].name);
console.log(students[1].course);
console.log(students[2].age);


// Display all students on the webpage
const arrayObjectOutput = document.getElementById("arrayObjectOutput");

students.forEach(function(student) {
    const paragraph = document.createElement("p");

    paragraph.textContent =
        student.name + " - " +
        student.age + " years - " +
        student.course;

    arrayObjectOutput.appendChild(paragraph);
});


// Array for practicing JavaScript methods
const marks = [45, 80, 65, 90, 30, 75];


// Using forEach() to display each mark
marks.forEach(function(mark) {
    console.log(mark);
});


// Using map() to increase every mark by 5
const updatedMarks = marks.map(function(mark) {
    return mark + 5;
});

console.log(updatedMarks);


// Using filter() to find marks greater than 60
const passedMarks = marks.filter(function(mark) {
    return mark > 60;
});

console.log(passedMarks);


// Using reduce() to calculate the total marks
const totalMarks = marks.reduce(function(total, mark) {
    return total + mark;
}, 0);

console.log(totalMarks);


// Using find() to find the first mark greater than 70
const firstHighMark = marks.find(function(mark) {
    return mark > 70;
});

console.log(firstHighMark);


// Using sort() to arrange marks in ascending order
const sortedMarks = [...marks].sort(function(a, b) {
    return a - b;
});

console.log(sortedMarks);


// Display array method results on the webpage
const methodsOutput = document.getElementById("methodsOutput");

methodsOutput.innerHTML = `
    <p><strong>Original Marks:</strong> ${marks.join(", ")}</p>
    <p><strong>forEach():</strong> Displays every mark in the console.</p>
    <p><strong>map():</strong> ${updatedMarks.join(", ")}</p>
    <p><strong>filter():</strong> ${passedMarks.join(", ")}</p>
    <p><strong>reduce():</strong> Total = ${totalMarks}</p>
    <p><strong>find():</strong> ${firstHighMark}</p>
    <p><strong>sort():</strong> ${sortedMarks.join(", ")}</p>
`;
