document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const modal = document.getElementById('contactModal');
    const form = document.getElementById('contactForm');
    const goToContactBtn = document.getElementById('goToContact');


    // Function to open the modal
    function openModal() {
        modal.style.display = 'block';
    }

    // Function to close the modal
    function closeModal() {
        modal.style.display = 'none';
    }

    // Event listener to open modal when form is submitted
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission
        openModal(); // Open the modal
    });

   
    // Event listener to close modal when clicking outside the modal content
    

    // Event listener to redirect to contact page when "Go to Contact US" is clicked
    goToContactBtn.addEventListener('click', function() {
        closeModal();
        setTimeout(function() {
            window.location.href = './contact.html'; // Redirect to contact page
        }, 300); // 300ms delay to allow modal to close smoothly
    });
});