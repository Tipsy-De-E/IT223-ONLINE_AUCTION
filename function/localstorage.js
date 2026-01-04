
// -------------------STORING DATAS INSIDE THE PERSONAL INFORMATIONS 

document.getElementById('personal-info-form').addEventListener('submit', function(e) {
    e.preventDefault();


    const data = {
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

    // Save to localStorage
    localStorage.setItem('userData', JSON.stringify(data));

    // Toggle buttons
    saveButton.style.display = 'none';
    renameButton.style.display = 'inline-block';

    // Disable inputs
    inputs.forEach(input => input.setAttribute('disabled', true));

    // Update bio display
    document.getElementById('bio-display').textContent = data.bio;
});


window.addEventListener('DOMContentLoaded', () => {
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        const data = JSON.parse(savedData);

        document.getElementById('username').value = data.username || '';
        document.getElementById('fname').value = data.fname || '';
        document.getElementById('lname').value = data.lname || '';
        document.getElementById('sex').value = data.sex || '';
        document.getElementById('age').value = data.age || '';
        document.getElementById('dob').value = data.dob || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone_number').value = data.phone_number || '';
        document.getElementById('bio-input').value = data.bio || '';
        document.getElementById('bio-display').textContent = data.bio || '';
    }

    // Disable inputs by default
    inputs.forEach(input => input.setAttribute('disabled', true));
});

// --------------------FOR STORING PICTURES 

  window.addEventListener('DOMContentLoaded', () => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      const profileImg = document.getElementById('profile-img');
      if (profileImg) profileImg.src = savedImage;
    }
  });

// --------------------------------


  window.addEventListener('DOMContentLoaded', () => {
    const savedData = localStorage.getItem('userData');
    if (savedData) {
        const data = JSON.parse(savedData);

        document.getElementById('username').value = data.username || '';
        document.getElementById('fname').value = data.fname || '';
        document.getElementById('lname').value = data.lname || '';
        document.getElementById('sex').value = data.sex || '';
        document.getElementById('age').value = data.age || '';
        document.getElementById('dob').value = data.dob || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone_number').value = data.phone_number || '';
        document.getElementById('bio-input').value = data.bio || '';
        document.getElementById('bio-display').textContent = data.bio || '';
    }

    inputs.forEach(input => input.setAttribute('disabled', true));
});
