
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


//   document.addEventListener("DOMContentLoaded", () => {
//     const saveBtn = document.getElementById("save-profile");
//     const nameInput = document.getElementById("profile-name-input");
//     const bioInput = document.getElementById("bio-input");
  
//     // Load existing values (optional)
//     nameInput.value = localStorage.getItem("profileName") || "";
//     bioInput.value = localStorage.getItem("bio") || "";
  
//     // Save on button click
//     saveBtn.addEventListener("click", () => {
//       const name = nameInput.value.trim();
//       const bio = bioInput.value.trim();
  
//       localStorage.setItem("profileName", name);
//       localStorage.setItem("bio", bio);
  
//       alert("Profile updated successfully!");
//     });
//   });



const renameButton = document.getElementById('rename-button');
const saveButton = document.getElementById('save-button');
const form = document.getElementById('personal-info-form');
const inputs = form.querySelectorAll('.hidden-input'); // Scope inputs to the personal-info-form

// Enable editing when "Edit" (rename) is clicked
renameButton.addEventListener('click', () => {
  inputs.forEach(input => input.removeAttribute('disabled')); // Enable only personal info inputs
  saveButton.style.display = 'inline-block';
  renameButton.style.display = 'none';
});

// Save and disable fields when "Save" is clicked
form.addEventListener('submit', (e) => {
  e.preventDefault();

  inputs.forEach(input => input.setAttribute('disabled', true)); // Disable only personal info inputs
  saveButton.style.display = 'none';
  renameButton.style.display = 'inline-block';

  // Optional: Save to localStorage
  const profileData = {
    username: document.getElementById('username').value,
    fname: document.getElementById('fname').value,
    lname: document.getElementById('lname').value,
    sex: document.getElementById('sex').value,
    age: document.getElementById('age').value,
    dob: document.getElementById('dob').value,
    email: document.getElementById('email').value,
    phone_number: document.getElementById('phone_number').value,
    bio: document.getElementById('bio-input').value
  };
  localStorage.setItem('profileData', JSON.stringify(profileData));
});

// Optional: Load existing values into inputs
document.addEventListener("DOMContentLoaded", () => {
  const saveBtn = document.getElementById("save-profile");
  const nameInput = document.getElementById("profile-name-input");
  const bioInput = document.getElementById("bio-input");

  // Load existing values (optional)
  nameInput.value = localStorage.getItem("profileName") || "";
  bioInput.value = localStorage.getItem("bio") || "";

  // Save on button click
  saveBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const bio = bioInput.value.trim();

    localStorage.setItem("profileName", name);
    localStorage.setItem("bio", bio);

    alert("Profile updated successfully!");
  });
});