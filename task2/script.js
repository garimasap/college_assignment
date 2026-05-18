

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('regForm');
  const fullnameInput = document.getElementById('fullname');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const genderRadios = document.querySelectorAll('input[name="gender"]');
  const courseSelect = document.getElementById('course');
  
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const genderError = document.getElementById('genderError');
  const courseError = document.getElementById('courseError');
  const successDiv = document.getElementById('formSuccess');
  
  function validateName() {
    const val = fullnameInput.value.trim();
    if (val === "") {
      nameError.innerText = "Full name is required.";
      return false;
    }
    nameError.innerText = "";
    return true;
  }
  
  function validateEmail() {
    const val = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (val === "") {
      emailError.innerText = "Email address is required.";
      return false;
    } else if (!emailPattern.test(val)) {
      emailError.innerText = "Invalid email format (e.g., name@domain.com).";
      return false;
    }
    emailError.innerText = "";
    return true;
  }
  
  function validatePassword() {
    const val = passwordInput.value;
    if (val === "") {
      passwordError.innerText = "Password is required.";
      return false;
    } else if (val.length < 6) {
      passwordError.innerText = "Password must be at least 6 characters.";
      return false;
    }
    passwordError.innerText = "";
    return true;
  }
  
  function validateGender() {
    let selected = false;
    for (let radio of genderRadios) {
      if (radio.checked) {
        selected = true;
        break;
      }
    }
    if (!selected) {
      genderError.innerText = "Please select a gender.";
      return false;
    }
    genderError.innerText = "";
    return true;
  }
  
  function validateCourse() {
    const val = courseSelect.value;
    if (val === "") {
      courseError.innerText = "Please select a course.";
      return false;
    }
    courseError.innerText = "";
    return true;
  }
  
  fullnameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);
  courseSelect.addEventListener('change', validateCourse);
  genderRadios.forEach(radio => {
    radio.addEventListener('change', validateGender);
  });
  
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isGenderValid = validateGender();
    const isCourseValid = validateCourse();
    
    if (isNameValid && isEmailValid && isPasswordValid && isGenderValid && isCourseValid) {
      successDiv.style.display = 'block';
      successDiv.innerText = "Registration successful! All fields are valid.";
    } else {
      successDiv.style.display = 'none';
    }
  });
});