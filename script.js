const form = document.getElementById("registrationForm");
const password = document.getElementById("password");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");


    ["firstName", "middleName", "lastName"].forEach(id => {
    document.getElementById(id).addEventListener("input", function() {
  // inaalis ung letter
        let clean = this.value.replace(/[^a-zA-Z\s]/g, "");
     // Proper case
        clean = clean.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
        this.value = clean;
    });
});

password.addEventListener("input", function() {
    let val = password.value;
    let strength = 0;

    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[@$!%*?&]/.test(val)) strength++;

    strengthBar.className = ""; 

    if (strength === 1) {
        strengthBar.style.width = "25%";
        strengthBar.classList.add("weak");
       
    } 
    else if (strength === 2) {
        strengthBar.style.width = "50%";
        strengthBar.classList.add("medium");
       
    } 
    else if (strength === 3) {
        strengthBar.style.width = "75%";
        strengthBar.classList.add("strong");
       
    } 
    else if (strength === 4) {
        strengthBar.style.width = "100%";
        strengthBar.classList.add("very-strong");
        
    } 
    else {
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
    }
});
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;
//inputs
    const firstName = document.getElementById("firstName");
    const middleName = document.getElementById("middleName");
    const lastName = document.getElementById("lastName");
    const course = document.getElementById("course");
    const gender = document.getElementsByName("gender");
    const terms = document.getElementById("terms");
//Regex
    const nameRegex = /^[A-Za-z]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
//Clear errors
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
//FirstName
    if (!nameRegex.test(firstName.value)) {
        showError(firstName, "Letters only");
        isValid = false;
    }
//MiddleName
    if (middleName.value && !nameRegex.test(middleName.value)) {
        showError(middleName, "Letters only");
        isValid = false;
    }
//LastName
    if (!nameRegex.test(lastName.value)) {
        showError(lastName, "Letters only");
        isValid = false;
    }
//Course
    if (course.value === "") {
        showError(course, "Select course");
        isValid = false;
    }
 //Password
    if (!passwordRegex.test(password.value)) {
        showError(password, "Weak password");
        isValid = false;
    }
 //Gender
    let selected = false;
    gender.forEach(g => {
        if (g.checked) selected = true;
    });

    if (!selected) {
        showError(gender[0], "Select gender");
        isValid = false;
    }
 //Terms
    if (!terms.checked) {
        showError(terms, "Accept terms");
        isValid = false;
    }
  //Success
    if (isValid) {
        alert("Registration Successful 😄");
        form.reset();
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
    }
});
//Error Function
function showError(input, message) {
    const formGroup = input.closest(".form-group");
    formGroup.querySelector(".error").textContent = message;
}