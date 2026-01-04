document.addEventListener("DOMContentLoaded", function() {
  const renameButton = document.getElementById("rename-button");
  const saveButton = document.getElementById("save-button");
  const personalInfoForm = document.getElementById("personal-info-form");
  const inputs = personalInfoForm.querySelectorAll(".hidden-input"); // Scoped to personal-info-form
  const bioInput = document.getElementById("bio-input");
  const bioDisplay = document.getElementById("bio-display");
  const profileImg = document.getElementById("profile-img");
  const uploadProfile = document.getElementById("upload-profile");

  // Load saved data on page load
  const savedData = JSON.parse(localStorage.getItem('profileData'));
  if (savedData) {
      document.getElementById('username').value = savedData.username || '';
      document.getElementById('fname').value = savedData.fname || '';
      document.getElementById('lname').value = savedData.lname || '';
      document.getElementById('sex').value = savedData.sex || '';
      document.getElementById('age').value = savedData.age || '';
      document.getElementById('dob').value = savedData.dob || '';
      document.getElementById('email').value = savedData.email || '';
      document.getElementById('phone_number').value = savedData.phone_number || '';
      bioDisplay.textContent = savedData.bio || '';
      profileImg.src = savedData.profileImage || './img/image1.jpg'; // Default image
  }

  // Initially disable inputs
  inputs.forEach(input => input.setAttribute('disabled', true));
  saveButton.style.display = 'none'; // Hide save button initially

  // Show input fields when rename button is clicked
  renameButton.addEventListener("click", () => {
      inputs.forEach(input => input.removeAttribute('disabled'));
      bioInput.removeAttribute('disabled');
      saveButton.style.display = 'inline-block'; // Show save button
      renameButton.style.display = 'none'; // Hide rename button
  });

  // Save profile data on form submission
  personalInfoForm.addEventListener("submit", (event) => {
      event.preventDefault(); // Prevent default form submission

      const profileData = {
          username: document.getElementById('username').value,
          fname: document.getElementById('fname').value,
          lname: document.getElementById('lname').value,
          sex: document.getElementById('sex').value,
          age: document.getElementById('age').value,
          dob: document.getElementById('dob').value,
          email: document.getElementById('email').value,
          phone_number: document.getElementById('phone_number').value,
          bio: bioInput.value,
          profileImage: profileImg.src // Save the profile image
      };

      // Save to localStorage
      localStorage.setItem('profileData', JSON.stringify(profileData));

      // Update the displayed bio
      bioDisplay.textContent = profileData.bio;

      // Disable inputs and hide save button
      inputs.forEach(input => input.setAttribute('disabled', true));
      bioInput.setAttribute('disabled', true);
      saveButton.style.display = 'none'; // Hide save button
      renameButton.style.display = 'inline-block'; // Show rename button
  });

  // Handle profile image upload
  uploadProfile.addEventListener('change', function() {
      const file = this.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = function(e) {
              profileImg.src = e.target.result; // Update profile image
              const savedData = JSON.parse(localStorage.getItem('profileData')) || {};
              savedData.profileImage = e.target.result; // Update local storage
              localStorage.setItem('profileData', JSON.stringify(savedData));
          };
          reader.readAsDataURL(file);
      }
  });
});