document.addEventListener('DOMContentLoaded', function() {
    // Modal logic...
    var modal = document.getElementById('regisModal');
    var registerButton = document.querySelector('.register');
    var closeButton = document.querySelector('.close');

    if (closeButton) {
        closeButton.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Form submission logic
    var registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var form = e.target;
            var formData = new FormData(form);

            fetch(form.action, {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(data => {
                data = data.trim();
                if (data === 'success') {
                    document.getElementById('regisModal').style.display = 'block';
                } else if (data === 'Email already exists') {
                    alert('Email already exists');
                } else {
                    alert('Registration failed! ' + data);
                }
            });
        });
    }
});

// This function will toggle password visibility
function togglePasswordVisibility(inputId, iconId) {
  const passwordInput = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

// Function to validate the birthday (if needed in the future)
function validateBirthday(birthdateStr) {
  const birthdayInput = document.getElementById('birthday');
  const birthdate = new Date(birthdateStr);
  const today = new Date();
  
  // Calculate age
  let age = today.getFullYear() - birthdate.getFullYear();
  const monthDiff = today.getMonth() - birthdate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdate.getDate())) {
    age--;
  }
  
  // Check if age is valid (for example, at least 13 years old)
  if (age < 13) {
    birthdayInput.setCustomValidity("You must be at least 13 years old to register.");
  } else if (age > 120) {
    birthdayInput.setCustomValidity("Please enter a valid birth date.");
  } else {
    birthdayInput.setCustomValidity("");
  }
  
  // Format the selected date in a readable format (optional)
  if (birthdateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = birthdate.toLocaleDateString('en-US', options);
    console.log("Selected birthday: " + formattedDate);
  }
}