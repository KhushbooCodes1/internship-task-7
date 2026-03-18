const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");

const userList = document.getElementById("userList");

// Validate form
function validate() {
    let isValid = true;

    nameError.textContent = "";
    emailError.textContent = "";

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } else if (!emailInput.value.includes("@")) {
        emailError.textContent = "Invalid email";
        isValid = false;
    }

    return isValid;
}

// POST API
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const userData = {
        name: nameInput.value,
        email: emailInput.value
    };

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error("Failed to submit");
        }

        const data = await response.json();
        alert("User added successfully!");

        form.reset();
        fetchUsers();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

// GET API
async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        userList.innerHTML = "";

        users.slice(0, 5).forEach(user => {
            const li = document.createElement("li");
            li.textContent = `${user.name} - ${user.email}`;
            userList.appendChild(li);
        });

    } catch (error) {
        userList.innerHTML = "<li>Error loading users</li>";
    }
}

// Load users on page load
fetchUsers();