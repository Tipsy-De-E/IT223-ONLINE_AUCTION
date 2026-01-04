

  
// -------------------STORING DATAS INSIDE THE PERSONAL INFORMATIONS 

// document.getElementById('personal-info-form').addEventListener('submit', function(e) {
//     e.preventDefault();

//     const data = {
//         username: document.getElementById('username').value,
//         fname: document.getElementById('fname').value,
//         lname: document.getElementById('lname').value,
//         sex: document.getElementById('sex').value,
//         age: document.getElementById('age').value,
//         dob: document.getElementById('dob').value,
//         email: document.getElementById('email').value,
//         phone_number: document.getElementById('phone_number').value,
//         bio: document.getElementById('bio-input').value
//     };

//     localStorage.setItem('userData', JSON.stringify(data));

//     saveButton.style.display = 'none';
//     renameButton.style.display = 'inline-block';

//     inputs.forEach(input => input.setAttribute('disabled', true));

//     document.getElementById('bio-display').textContent = data.bio;
// });



// const renameButton = document.getElementById('rename-button');
//   const saveButton = document.getElementById('save-button');
//   const form = document.getElementById('personal-info-form');
//   const inputs = document.querySelectorAll('.hidden-input');

//   // Enable editing when "Edit" (rename) is clicked
//   renameButton.addEventListener('click', () => {
//     inputs.forEach(input => input.removeAttribute('disabled'));
//     saveButton.style.display = 'inline-block';
//     renameButton.style.display = 'none';
//   });

//   // Save and disable fields when "Save" is clicked
//   form.addEventListener('submit', (e) => {
//     e.preventDefault();

//     inputs.forEach(input => input.setAttribute('disabled', true));
//     saveButton.style.display = 'none';
//     renameButton.style.display = 'inline-block';

//     // Optional: Save to localStorage
//     const profileData = {
//       username: document.getElementById('username').value,
//       fname: document.getElementById('fname').value,
//       lname: document.getElementById('lname').value,
//       sex: document.getElementById('sex').value,
//       age: document.getElementById('age').value,
//       dob: document.getElementById('dob').value,
//       email: document.getElementById('email').value,
//       phone_number: document.getElementById('phone_number').value,
//       bio: document.getElementById('bio-input').value
//     };
//     localStorage.setItem('profileData', JSON.stringify(profileData));
//   });






//   document.addEventListener("DOMContentLoaded", function () {
//     const renameButton = document.getElementById("rename-button");
//     const saveButton = document.getElementById("save-button");
//     const nameDisplay = document.querySelector(".profile-name");
//     const nameInput = document.getElementById("name-input");

//     // Show input and Save button, hide Rename button
//     renameButton.addEventListener("click", function () {
//         nameInput.style.display = "inline-block";
//         nameDisplay.style.display = "none";
//         renameButton.style.display = "none";
//         saveButton.style.display = "inline-block";

//         nameInput.value = nameDisplay.textContent.trim();
//         nameInput.focus();
//     });

//     // Save input, show display name and Rename button
//     saveButton.addEventListener("click", function (e) {
//         e.preventDefault(); // Prevent form submit if inside a form

//         const newName = nameInput.value.trim();
//         if (newName !== "") {
//             localStorage.setItem("userName", newName); // Optional
//             nameDisplay.textContent = newName;
//         }

//         nameInput.style.display = "none";
//         nameDisplay.style.display = "inline-block";
//         saveButton.style.display = "none";
//         renameButton.style.display = "inline-block";
//     });

//     // Optional: Load name from storage on page load
//     const storedName = localStorage.getItem("userName");
//     if (storedName) {
//         nameDisplay.textContent = storedName;
//     }
// });


document.addEventListener("DOMContentLoaded", () => {
    // Bio character counter functionality
    const bioInput = document.getElementById("bio-input");
    const charCounter = document.getElementById("char-counter");
    const maxChars = 500;

    // Update the character counter on input
    bioInput.addEventListener("input", () => {
        const currentLength = bioInput.value.length;

        // Enforce the character limit
        if (currentLength > maxChars) {
            bioInput.value = bioInput.value.substring(0, maxChars);
        }

        // Update the character counter
        charCounter.textContent = `${bioInput.value.length}/${maxChars}`;
    });

    // Optional: Load bio from localStorage on page load
    const savedBio = localStorage.getItem("bio");
    if (savedBio) {
        bioInput.value = savedBio;
        charCounter.textContent = `${savedBio.length}/${maxChars}`;
    }

    // Save bio to localStorage on form submission
    const personalInfoForm = document.getElementById("personal-info-form");
    personalInfoForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent form submission
        localStorage.setItem("bio", bioInput.value);
    });
});
