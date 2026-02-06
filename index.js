// Student Management System

// Step 1: Create an array of student objects
let students = [
    { name: "Ali", marks: [85, 78, 90] },
    { name: "Sara", marks: [70, 65, 72] },
    { name: "Ahmed", marks: [95, 88, 92] }
];

// Function to calculate average marks
function calculateAverage(marks) {
    let total = 0;

    // Loop to add all marks
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    return total / marks.length;
}

// Function to assign grade
function assignGrade(avg) {
    if (avg >= 80) return "A";
    else if (avg >= 60) return "B";
    else if (avg >= 40) return "C";
    else return "Fail";
}

// Function to display all student results
function displayResults(studentList) {
    let topper = null;
    let highestAvg = 0;

    console.log("----- Student Results -----");

    // Loop through each student
    for (let i = 0; i < studentList.length; i++) {
        let student = studentList[i];

        // Calculate average
        let avg = calculateAverage(student.marks);

        // Get grade
        let grade = assignGrade(avg);

        // Display result
        console.log("Name:", student.name);
        console.log("Average:", avg.toFixed(2));
        console.log("Grade:", grade);
        console.log("--------------------");

        // Check for topper
        if (avg > highestAvg) {
            highestAvg = avg;
            topper = student.name;
        }
    }

    console.log("🏆 Topper Student:", topper);
}

// Call the function
displayResults(students);

