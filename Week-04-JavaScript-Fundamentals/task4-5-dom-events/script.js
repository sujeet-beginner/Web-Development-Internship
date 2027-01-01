
// =====================================
// WEEK 4 - TASK 4: DOM MANIPULATION
// Student Information Dashboard
// =====================================


// 1. SELECTING HTML ELEMENTS

const mainHeading = document.getElementById("mainHeading");

const studentInfo = document.getElementById("studentInfo");

const changeTextBtn = document.getElementById("changeTextBtn");

const changeStyleBtn = document.getElementById("changeStyleBtn");

const studentList = document.getElementById("studentList");

const addStudentBtn = document.getElementById("addStudentBtn");

const removeStudentBtn = document.getElementById("removeStudentBtn");


// 2. CHANGING TEXT CONTENT

changeTextBtn.addEventListener("click", function() {

    mainHeading.textContent = "Welcome to My Student Dashboard";

});


// 3. CHANGING HTML CONTENT

studentInfo.innerHTML = `
    <p><strong>Name:</strong> Sujeet</p>
    <p><strong>Course:</strong> JavaScript Development</p>
    <p><strong>Age:</strong> 22</p>
`;


// 4. CHANGING CSS STYLES

changeStyleBtn.addEventListener("click", function() {

    studentInfo.style.backgroundColor = "#dcfce7";

    studentInfo.style.color = "#166534";

    studentInfo.style.border = "2px solid #16a34a";

});


// 5. ADDING NEW HTML ELEMENTS

addStudentBtn.addEventListener("click", function() {

    const newStudent = document.createElement("li");

    newStudent.textContent = "New Student";

    studentList.appendChild(newStudent);

});


// 6. REMOVING HTML ELEMENTS

removeStudentBtn.addEventListener("click", function() {

    if (studentList.lastElementChild) {

        studentList.lastElementChild.remove();

    }

});


// =====================================
// WEEK 4 - TASK 5: JAVASCRIPT EVENTS
// =====================================


// 1. CLICK EVENT

changeTextBtn.addEventListener("click", function() {
    console.log("Change Heading button was clicked!");
});


// 2. INPUT EVENT

const studentNameInput = document.getElementById("studentName");

const inputMessage = document.getElementById("inputMessage");

studentNameInput.addEventListener("input", function() {

    inputMessage.textContent = "Hello, " + studentNameInput.value;

});


// 3. CHANGE EVENT

const courseSelect = document.getElementById("courseSelect");

const courseMessage = document.getElementById("courseMessage");

courseSelect.addEventListener("change", function() {

    courseMessage.textContent = "Selected Course: " + courseSelect.value;

});


// 4. SUBMIT EVENT

const studentForm = document.getElementById("studentForm");

const emailInput = document.getElementById("emailInput");

const formMessage = document.getElementById("formMessage");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formMessage.textContent = "Student details submitted successfully!";

    console.log("Submitted Email:", emailInput.value);

});


// 5. MOUSE EVENT

const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", function() {

    mouseBox.style.backgroundColor = "#bbf7d0";

    mouseBox.textContent = "Your mouse is over the box!";

});

mouseBox.addEventListener("mouseout", function() {

    mouseBox.style.backgroundColor = "#dbeafe";

    mouseBox.textContent = "Move your mouse over this box!";

});


// 6. KEYBOARD EVENT

const keyboardMessage = document.getElementById("keyboardMessage");

document.addEventListener("keydown", function(event) {

    keyboardMessage.textContent = "You pressed: " + event.key;

});
