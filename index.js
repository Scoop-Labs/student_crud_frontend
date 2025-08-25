// Function to fetch and render students
async function getStudents() {
  try {
    // 1. Fetch students data from backend
    const response = await fetch("http://localhost:3000/students");

    // 2. Convert response into JSON
    const students = await response.json();

    // 3. Get table body element
    const list = document.getElementById("students-list");

    // 4. Clear old rows
    list.innerHTML = "";

    // 5. Loop through students and directly add <tr>
    students.forEach((student) => {
      list.innerHTML += `<tr>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td class="actions">
                <a href="editStudent.html?id=${student._id}&name=${student.name}&age=${student.age}" class="editBtn">Edit</a>
                <button class="deleteBtn" onclick="deleteStudent('${student._id}')">Delete</button>
                </td>
            </tr>
            `;
    });
  } catch (error) {
    console.error("Error fetching students:", error);
  }
}

getStudents();

// Function to delete a student by ID
const deleteStudent = async (id) => {
  try {
    // 1. Send DELETE request to backend for specific student
    const response = await fetch(`http://localhost:3000/delete/${id}`, {
      method: "DELETE",
    });

    // 2. Get backend response
    const data = await response.json();
    console.log(data);

    getStudents();
  } catch (error) {
    console.error("Error deleting student:", error);
  }
};

// Function that runs when the form is submitted
const createStudent = async (event) => {
  event.preventDefault(); // Stop the page from refreshing on form submit

  //  STEP 1: Get all form input values
  // FormData will collect inputs like: name="John", age="20"
  const formData = new FormData(event.target);

  /*
       Example of what FormData contains:
        formData entries = [
          ["name", "John"],
          ["age", "20"]
        ]

       FormData is not a plain object, so it's a bit hard to use directly.
      We use Object.fromEntries(formData) to convert it into a normal object.
    */

  //  STEP 2: Convert FormData to a plain JavaScript object
  const formDataToObject = Object.fromEntries(formData);

  /*
      After conversion, it becomes:
      {
        name: "John",
        age: "20"
      }

       Now we can access values easily like:
         formDataToObject.name
         formDataToObject.age
    */

  //  STEP 3: Extract name and age
  const name = formDataToObject.name.trim(); // remove extra spaces
  const age = formDataToObject.age;

  //  STEP 4: Validate the name (minimum 3 characters)
  if (name.length < 3) {
    alert("Name must be at least 3 characters long");
    return; // Stop if invalid
  }

  //  STEP 5: Validate the age (must be number ≥ 18)
  if (isNaN(age) || Number(age) < 18) {
    alert("Age must be a number and at least 18");
    return; // Stop if invalid
  }

  //  STEP 6: Send the data to the backend using POST request
  try {
    const response = await fetch("http://localhost:3000/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age }), // send name & age as JSON
    });

    //  STEP 7: Get the response data from the server
    const data = await response.json();
    console.log("Server response:", data);

    //  STEP 8: Navigate back to home page (student list)
    window.location.href = "index.html";
  } catch (error) {
    alert("Failed to create Student");
    console.error("Error creating student:", error);
  }
};

// Fill form from URL
const params = new URLSearchParams(window.location.search);
document.getElementById("name").value = params.get("name") || "";
document.getElementById("age").value = params.get("age") || "";
const studentId = params.get("id");

async function updateStudent(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters long");
    return;
  }
  if (isNaN(age) || Number(age) < 18) {
    alert("Age must be at least 18");
    return;
  }

  // Send PUT request to backend
  await fetch(`http://localhost:3000/update/${studentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, age }),
  });

  // Go back to list page
  window.location.href = "index.html";
}
