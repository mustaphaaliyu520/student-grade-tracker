// 1. Data Structure: Array to store student objects
// Load from localStorage or start with empty array
let students = JSON.parse(localStorage.getItem('students')) || [];

const nameInput = document.getElementById('studentName');
const gradeInput = document.getElementById('studentGrade');
const addBtn = document.getElementById('addBtn');
const studentList = document.getElementById('studentList');
const averageDisplay = document.getElementById('averageDisplay');

// 2. Initial render
updateUI();

// 3. Add Student Event
addBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const grade = parseFloat(gradeInput.value);

    // Validation Rules
    if (name === "") {
        alert("Please enter a student name.");
        return;
    }
    if (isNaN(grade) || grade < 0 || grade > 100) {
        alert("Please enter a valid grade between 0 and 100.");
        return;
    }

    // Create Student Object
    const newStudent = {
        id: Date.now(), // Unique ID using timestamp
        name: name,
        grade: grade
    };

    // Update Array and storage
    students.push(newStudent);
    saveAndRefresh();

    // Clear inputs
    nameInput.value = "";
    gradeInput.value = "";
});

// 4. Function to Delete Student
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    saveAndRefresh();
}

// 5. Calculate Average
function calculateAverage(){
    if (students.length === 0) return 0; 
    const total = students.reduce((sum, student) => sum + student.grade, 0);
    return (total / students.length).toFixed(2);
}

// 6. Update the DOM
function updateUI() {
    studentList.innerHTML = "";
    const average = calculateAverage();
    averageDisplay.innerText = average;

    students.forEach(student => {
        const row = document.createElement('tr');
        
        // Bonus: Highlight above average
        if (student.grade > average && students.length > 1) {
            row.style.backgroundColor = "#e2f7e9";
            row.style.fontWeight = "bold";
        }

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Remove</button></td>
        `;
        studentList.appendChild(row);
    });
}

// 7. Helper to save data and update screen
function saveAndRefresh() {
    localStorage.setItem('students', JSON.stringify(students));
    updateUI();
}