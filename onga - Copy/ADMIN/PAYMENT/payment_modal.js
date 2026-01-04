// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const viewPaymentModal = document.getElementById('viewpaymentModal');
    // Select <a> tags that have an <img alt="View">
    const viewButtons = document.querySelectorAll('a[href="#"]');
    const closeModalButton = document.querySelector('.close-modal');

    // Function to open modal
    function openViewPaymentModal() {
        viewPaymentModal.style.display = 'block';
    }

    // Function to close modal
    function closeViewPaymentModal() {
        viewPaymentModal.style.display = 'none';
    }

    // Add click event listeners to all view buttons that have an <img alt="View">
    viewButtons.forEach(button => {
        const img = button.querySelector('img[alt="View"]');
        if (img) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                openViewPaymentModal();
            });
        }
    });

    // Add click event listener to close button
    closeModalButton.addEventListener('click', closeViewPaymentModal);

    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === viewPaymentModal) {
            closeViewPaymentModal();
        }
    });

    // Delete user modal logic
    const deleteUserModal = document.getElementById('deleteuserModal');
    const deleteUserModal2 = document.getElementById('deleteuserModal2');
    const deleteIcons = document.querySelectorAll('a[href="#"] img[alt="Delete"]');
    const cancelBtn = document.querySelector('#deleteuserModal .cancelbtn');
    const deleteBtn = document.querySelector('#deleteuserModal .placebtn');
    const goToUserListBtn = document.querySelector('#deleteuserModal2 .placebtn');

    // Open delete modal on trash icon click
    deleteIcons.forEach(icon => {
        icon.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            deleteUserModal.style.display = 'block';
        });
    });

    // Close delete modal on cancel
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            deleteUserModal.style.display = 'none';
        });
    }

    // Show feedback modal on delete
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            deleteUserModal.style.display = 'none';
            deleteUserModal2.style.display = 'block';
        });
    }

    // Optionally, close feedback modal on Go To User List (or add your own logic)
    if (goToUserListBtn) {
        goToUserListBtn.addEventListener('click', function() {
            deleteUserModal2.style.display = 'none';
        });
    }

    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === deleteUserModal) {
            deleteUserModal.style.display = 'none';
        }
        if (e.target === deleteUserModal2) {
            deleteUserModal2.style.display = 'none';
        }
    });

    // Refund payment modal logic
    const refundPaymentModal = document.getElementById('refundpaymentModal');
    const refundIcons = document.querySelectorAll('a[href="#"] img[alt="Pay"]');
    const closeRefundBtn = document.querySelector('#refundpaymentModal .close-modal');

    // Open refund modal on refund icon click
    refundIcons.forEach(icon => {
        icon.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            refundPaymentModal.style.display = 'block';
        });
    });

    // Close refund modal on close button
    if (closeRefundBtn) {
        closeRefundBtn.addEventListener('click', function() {
            refundPaymentModal.style.display = 'none';
        });
    }

    // Close refund modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === refundPaymentModal) {
            refundPaymentModal.style.display = 'none';
        }
    });

    // Refund feedback modal logic
    const placeRefundBtn = document.getElementById('saveEditAuctionBtn');
    const refundPaymentModal2 = document.getElementById('refundpaymentmodal2');
    const goToPaymentListBtn = document.getElementById('goToPaymentListBtn');

    if (placeRefundBtn && refundPaymentModal2 && refundPaymentModal) {
        placeRefundBtn.addEventListener('click', function() {
            refundPaymentModal.style.display = 'none';
            refundPaymentModal2.style.display = 'block';
        });
    }

    if (goToPaymentListBtn && refundPaymentModal2) {
        goToPaymentListBtn.addEventListener('click', function() {
            refundPaymentModal2.style.display = 'none';
        });
    }

    // Close refund feedback modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === refundPaymentModal2) {
            refundPaymentModal2.style.display = 'none';
        }
    });
}); 