// const profileImg = document.getElementById('profile-img');
// const uploadInput = document.getElementById('upload-profile');

// // Load saved image from localStorage
// window.addEventListener('DOMContentLoaded', () => {
//   const savedImage = localStorage.getItem('profileImage');
//   if (savedImage) {
//     profileImg.src = savedImage;
//   }
// });

// // Handle image upload
// uploadInput.addEventListener('change', function () {
//   const file = this.files[0];
//   if (file && file.type.startsWith('image/')) {
//     const reader = new FileReader();
//     reader.onload = function (e) {
//       profileImg.src = e.target.result;
//       localStorage.setItem('profileImage', e.target.result);
//     };
//     reader.readAsDataURL(file);
//   } else {
//     alert("Please upload a valid image file.");
//   }
// });



// --------------------------------



const profileImg = document.getElementById('profile-img');
const uploadInput = document.getElementById('upload-profile');
const bioInput = document.getElementById('bio-input');
const bioDisplay = document.getElementById('bio-display');

// Load saved data from localStorage
window.addEventListener('DOMContentLoaded', () => {
  const savedData = JSON.parse(localStorage.getItem('profileData'));
  if (savedData) {
    // Load profile image
    if (savedData.profileImage) {
      profileImg.src = savedData.profileImage;
    }
    // Load bio
    if (savedData.bio) {
      bioDisplay.value = savedData.bio; // Assuming bioDisplay is a textarea
      bioInput.value = savedData.bio; // Assuming bioInput is also a textarea
    }
  }
});

// Handle image upload
uploadInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = function (e) {
      profileImg.src = e.target.result;
      // Save the profile image and bio to localStorage
      const savedData = JSON.parse(localStorage.getItem('profileData')) || {};
      savedData.profileImage = e.target.result;
      localStorage.setItem('profileData', JSON.stringify(savedData));
    };
    reader.readAsDataURL(file);
  } else {
    alert("Please upload a valid image file.");
  }
});

// Save bio to localStorage when the form is submitted or when the bio input changes
bioInput.addEventListener('input', function () {
  const savedData = JSON.parse(localStorage.getItem('profileData')) || {};
  savedData.bio = this.value; // Update the bio in the saved data
  localStorage.setItem('profileData', JSON.stringify(savedData)); // Save updated data
});

// If you have a form submission for personal info, ensure to save the bio there as well
document.getElementById('personal-info-form').addEventListener('submit', function (e) {
  e.preventDefault(); // Prevent default form submission

  const profileData = {
    username: document.getElementById('username').value,
    fname: document.getElementById('fname').value,
    lname: document.getElementById('lname').value,
    sex: document.getElementById('sex').value,
    age: document.getElementById('age').value,
    dob: document.getElementById('dob').value,
    email: document.getElementById('email').value,
    phone_number: document.getElementById('phone_number').value,
    bio: bioInput.value, // Save bio from the input
    profileImage: profileImg.src // Save the profile image
  };

  // Save to localStorage
  localStorage.setItem('profileData', JSON.stringify(profileData));

  alert("Profile updated successfully!");
});