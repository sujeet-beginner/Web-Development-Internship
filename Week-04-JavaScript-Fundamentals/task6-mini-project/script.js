
// ==========================================
// WEEK 4 - TASK 6: STUDENT RECORD MANAGER
// Mini JavaScript Project
// ==========================================


// 1. STUDENT ARRAY

let students = [];


// 2. SELECTING HTML ELEMENTS

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const studentMarks = document.getElementById("studentMarks");

const studentList = document.getElementById("studentList");

const searchInput = document.getElementById("searchInput");

const formMessage = document.getElementById("formMessage");

const totalStudents = document.getElementById("totalStudents");

const averageMarks = document.getElementById("averageMarks");


// 3. FUNCTION TO DISPLAY STUDENTS

function displayStudents(studentArray) {

    // Clear the previous student list
    studentList.innerHTML = "";

    // Show a message if no students exist
    if (studentArray.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No students found.";

        studentList.appendChild(message);

    }

    // Display every student
    studentArray.forEach(function(student) {

        const studentDiv = document.createElement("div");

        studentDiv.className = "student-item";


        // Student information
        const details = document.createElement("div");

        details.className = "student-details";

        const name = document.createElement("p");

        name.textContent = "Name: " + student.name;

        const marks = document.createElement("p");

        marks.textContent = "Marks: " + student.marks;

        details.appendChild(name);

        details.appendChild(marks);


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";


        // Delete student when button is clicked
        deleteButton.addEventListener("click", function() {

            deleteStudent(student.id);

        });


        // Add information and button to the page
        studentDiv.appendChild(details);

        studentDiv.appendChild(deleteButton);

        studentList.appendChild(studentDiv);

    });

}


// 4. FUNCTION TO UPDATE STATISTICS

function updateStatistics() {

    // Display total number of students
    totalStudents.textContent = "Total Students: " + students.length;


    // Calculate average marks
    if (students.length === 0) {

        averageMarks.textContent = "Average Marks: 0";

    } else {

        let total = 0;

        students.forEach(function(student) {

            total = total + student.marks;

        });

        let average = total / students.length;

        averageMarks.textContent = "Average Marks: " + average.toFixed(2);

    }

}


// 5. FUNCTION TO ADD A STUDENT

function addStudent(name, marks) {

    const newStudent = {

        id: Date.now(),

        name: name,

        marks: marks

    };

    students.push(newStudent);

    displayStudents(students);

    updateStatistics();

}


// 6. FUNCTION TO DELETE A STUDENT

function deleteStudent(id) {

    students = students.filter(function(student) {

        return student.id !== id;

    });

    displayStudents(students);

    updateStatistics();

}


// 7. FORM SUBMIT EVENT

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();

    const marks = Number(studentMarks.value);


    // Validate student name
    if (name === "") {

        formMessage.textContent = "Please enter a student name.";

        return;

    }


    // Validate marks
    if (studentMarks.value === "" || marks < 0 || marks > 100) {

        formMessage.textContent = "Please enter marks between 0 and 100.";

        return;

    }


    // Add the student
    addStudent(name, marks);


    // Show success message
    formMessage.textContent = "Student added successfully!";


    // Clear form fields
    studentForm.reset();

});


// 8. SEARCH STUDENTS

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return student.name.toLowerCase().includes(searchText);

    });

    displayStudents(filteredStudents);

});


// 9. INITIAL DISPLAY

displayStudents(students);

updateStatistics();
