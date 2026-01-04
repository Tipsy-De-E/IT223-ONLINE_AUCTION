// Get modal elements
const viewUserModal = document.getElementById('viewuserModal');
const suspendUserModal = document.getElementById('suspenduserModal');
const suspendUserModal2 = document.getElementById('suspenduserModal2');
const deleteUserModal = document.getElementById('deleteuserModal');
const deleteUserModal2 = document.getElementById('deleteuserModal2');

// Get close buttons
const closeButtons = document.querySelectorAll('.close-modal');

// Get action buttons
const viewButtons = document.querySelectorAll('a[href="#"] img[alt="View"]');
const suspendButtons = document.querySelectorAll('a[href="#"] img[alt="Suspend"]');
const deleteButtons = document.querySelectorAll('a[href="#"] img[alt="Delete"]');

// Get confirm buttons
const confirmSuspendButton = suspendUserModal.querySelector('.placebtn');
const goToListButton = suspendUserModal2.querySelector('.placebtn');
const confirmDeleteButton = deleteUserModal.querySelector('.placebtn');
const goToListButtonDelete = deleteUserModal2.querySelector('.placebtn');
const cancelDeleteButton = deleteUserModal.querySelector('.cancelbtn');

// Get buttons
const suspendBtn = document.querySelector('.suspendplacebtn');

// Function to show a modal
function showModal(modal) {
    modal.style.display = 'block';
}

// Function to hide a modal
function hideModal(modal) {
    modal.style.display = 'none';
}

// Add click event listeners to view buttons
viewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(viewUserModal);
    });
});

// Add click event listeners to suspend buttons
suspendButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(suspendUserModal);
    });
});

// Add click event listeners to delete buttons
deleteButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(deleteUserModal);
    });
});

// Add click event listeners to close buttons
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal, .viewuseradmin');
        hideModal(modal);
    });
});

// Event listener for suspend button in view user modal
suspendBtn.addEventListener('click', () => {
    hideModal(viewUserModal);
    showModal(suspendUserModal);
});

// Event listener for confirm button in suspend confirmation modal
confirmSuspendButton.addEventListener('click', () => {
    hideModal(suspendUserModal);
    showModal(suspendUserModal2);
});

// Event listener for "Go To User List" button in success modal
goToListButton.addEventListener('click', () => {
    hideModal(suspendUserModal2);
    // You can add additional logic here if needed, like refreshing the user list
});

// Handle confirm delete button click
confirmDeleteButton.addEventListener('click', () => {
    hideModal(deleteUserModal);
    showModal(deleteUserModal2);
});

// Handle go to list button click for delete success modal
goToListButtonDelete.addEventListener('click', () => {
    hideModal(deleteUserModal2);
});

// Handle cancel delete button click
cancelDeleteButton.addEventListener('click', () => {
    hideModal(deleteUserModal);
});

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === viewUserModal) {
        hideModal(viewUserModal);
    }
    if (event.target === suspendUserModal) {
        hideModal(suspendUserModal);
    }
    if (event.target === suspendUserModal2) {
        hideModal(suspendUserModal2);
    }
    if (event.target === deleteUserModal) {
        hideModal(deleteUserModal);
    }
    if (event.target === deleteUserModal2) {
        hideModal(deleteUserModal2);
    }
});

// Minimal Reactivate User Modal Logic (for future backend integration)
// const reactivateUserModal = document.getElementById('reactivateuserModal');
// const reactivateUserModal2 = document.getElementById('reactivateuserModal2');
// const confirmReactivateBtn = reactivateUserModal?.querySelector('.placebtn');
// const goToListReactivateBtn = reactivateUserModal2?.querySelector('.placebtn');

// // Example usage: Show reactivate modal (call this when needed)
// function showReactivateModal() {
//   reactivateUserModal.style.display = 'block';
// }

// // Confirm reactivation
// confirmReactivateBtn?.addEventListener('click', () => {
//   reactivateUserModal.style.display = 'none';
//   reactivateUserModal2.style.display = 'block';
//   // TODO: Add backend call to reactivate user here
// });

// // Go to user list after reactivation
// goToListReactivateBtn?.addEventListener('click', () => {
//   reactivateUserModal2.style.display = 'none';
//   // TODO: Add logic to refresh user list or redirect
// }); 