
// =====================================
// WEEK 4 - TASK 1: JAVASCRIPT FUNCTIONS
// Student Marks Calculator
// =====================================


// 1. FUNCTION DECLARATION
// This function calculates total marks.

function calculateTotal(mark1, mark2, mark3) {
    let total = mark1 + mark2 + mark3;

    return total;
}


// 2. FUNCTION WITH PARAMETERS
// This function calculates average marks.

function calculateAverage(total, subjects) {
    let average = total / subjects;

    return average;
}


// 3. FUNCTION WITH RETURN VALUE
// This function determines the student's grade.

function calculateGrade(average) {

    if (average >= 90) {
        return "A+";
    }
    else if (average >= 80) {
        return "A";
    }
    else if (average >= 70) {
        return "B";
    }
    else if (average >= 60) {
        return "C";
    }
    else if (average >= 40) {
        return "D";
    }
    else {
        return "Fail";
    }
}


// 4. ARROW FUNCTION
// This function checks whether the student passed.

const checkResult = (average) => {
    return average >= 40 ? "Passed" : "Failed";
};


// 5. USING MULTIPLE FUNCTIONS

// Student marks
let studentName = "Sujeet";

let subject1 = 85;
let subject2 = 90;
let subject3 = 78;

// Calling functions and passing arguments
let totalMarks = calculateTotal(subject1, subject2, subject3);

let averageMarks = calculateAverage(totalMarks, 3);

let grade = calculateGrade(averageMarks);

let result = checkResult(averageMarks);


// 6. DISPLAYING THE RESULTS

console.log("===== STUDENT REPORT =====");

console.log("Student Name:", studentName);

console.log("Subject 1:", subject1);
console.log("Subject 2:", subject2);
console.log("Subject 3:", subject3);

console.log("Total Marks:", totalMarks);

console.log("Average Marks:", averageMarks.toFixed(2));

console.log("Grade:", grade);

console.log("Result:", result);
