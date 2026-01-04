// Get modal elements
const successModal = document.getElementById('addauctionModal2');
const placeAuctionBtn = document.getElementById('placeAuctionBtn');
const saveEditAuctionBtn = document.getElementById('saveEditAuctionBtn');
const goToAuctionBtn = document.getElementById('goToAuction');
const auctionModal = document.getElementById('auctionModal');
const editAuctionModal = document.getElementById('editauctionModal');
const cancelAddAuctionBtn = document.getElementById('cancelAddAuctionBtn');
const uploadImageBtn = document.getElementById('bidmodal');
const auctionImageInput = document.getElementById('auctionImageInput');
const auctionImagePreview = document.querySelector('.image-auction');
const carouselImages = document.querySelectorAll('.carouselimg1');

// Function to show the success modal
function showSuccessModal() {
    successModal.style.display = 'block';
    // Hide the auction form modal
    auctionModal.style.display = 'none';
}

// Function to hide the success modal
function hideSuccessModal() {
    successModal.style.display = 'none';
}

// Function to redirect to auction list
function redirectToAuctionList() {
    window.location.href = 'admin_auctionn.html';
}

// Function to show edit auction modal
function showEditAuctionModal() {
    editAuctionModal.style.display = 'block';
}

// Function to hide edit auction modal
function hideEditAuctionModal() {
    editAuctionModal.style.display = 'none';
}

// Function to format date for MySQL DATE column
function toMySQLDate(dateValue) {
    if (!dateValue) return '';
    return dateValue; // Already in YYYY-MM-DD format from <input type="date">
}

// Add Auction modal event
if (placeAuctionBtn) {
    placeAuctionBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const formData = new FormData();
        
        // Required fields from auction table
        formData.append('Auction_title', document.getElementById('auctionname').value);
        formData.append('Artist_name', document.getElementById('authorName').value);
        formData.append('Date_release', document.getElementById('dateRelease').value);
        formData.append('Description', document.getElementById('description-input').value);
        formData.append('Category_id', document.getElementById('categorySelect').value);
        formData.append('Subcategory_id', document.getElementById('subcategorySelect').value);
        formData.append('Medium_id', document.getElementById('mediumSelect').value);
        formData.append('Style_id', document.getElementById('styleSelect').value);
        formData.append('Material_id', document.getElementById('materialSelect').value);
        formData.append('Orientation_id', document.getElementById('orientationSelect').value);
        formData.append('Size_id', document.getElementById('sizeSelect').value);
        formData.append('Canvas_id', document.getElementById('canvasSelect').value);
        formData.append('Starting_bid', document.getElementById('auctionname1').value);
        formData.append('Highest_bid', document.getElementById('auctionname2').value);
        formData.append('Ship_id', document.getElementById('shippingMethodSelect').value);
        formData.append('Shipping_Fee', document.getElementById('shipauctionname').value);
        
        // DateTime fields
        const startDate = document.getElementById('Startdatetime').value;
        const endDate = document.getElementById('Enddatetime').value;
        formData.append('Startdate', startDate);
        formData.append('enddate', endDate);
        
        // Calculate time left
        const startDateTime = new Date(startDate);
        const endDateTime = new Date(endDate);
        const timeLeft = endDateTime - startDateTime;
        formData.append('Time_left', timeLeft);
        
        // Set initial current highest bid same as starting bid
        formData.append('Current_highestbid', document.getElementById('auctionname1').value);
        
        // Set auction status (default to Pending = 2)
        formData.append('AuctionStatus_id', document.getElementById('auctionStatusSelect').value || '2');

        // Append up to 3 images
        if (auctionImageInput && auctionImageInput.files) {
            const files = Array.from(auctionImageInput.files).slice(0, 3);
            files.forEach((file, idx) => {
                formData.append(`auction_image_${idx+1}`, file);
            });
        }

        // Validate required fields
        const requiredFields = [
            'Auction_title', 'Artist_name', 'Date_release', 'Description',
            'Category_id', 'Subcategory_id', 'Medium_id', 'Style_id',
            'Material_id', 'Orientation_id', 'Size_id', 'Canvas_id',
            'Starting_bid', 'Highest_bid', 'Ship_id', 'Startdate', 'enddate'
        ];

        let isValid = true;
        requiredFields.forEach(field => {
            if (!formData.get(field)) {
                isValid = false;
                alert(`Please fill in all required fields. Missing: ${field}`);
            }
        });

        // Validate dates
        if (new Date(startDate) >= new Date(endDate)) {
            isValid = false;
            alert('End date must be after start date');
        }

        // Validate bid amounts
        const startingBid = parseInt(formData.get('Starting_bid'));
        const highestBid = parseInt(formData.get('Highest_bid'));
        if (startingBid >= highestBid) {
            isValid = false;
            alert('Highest bid must be greater than starting bid');
        }

        if (!isValid) {
            return;
        }

        // Show loading state
        placeAuctionBtn.disabled = true;
        placeAuctionBtn.textContent = 'Processing...';
        
        fetch('../../../backendphp/auction-upload.php', {
            method: 'POST',
            body: formData
        })
        .then(async response => {
            const text = await response.text();
            let data;
            try {
                data = JSON.parse(text);
            } catch (e) {
                alert('Server error: ' + text);
                throw e;
            }
            return data;
        })
        .then(data => {
            if (data.status === 'success') {
                showSuccessModal();
                const mainForm = document.getElementById('auctionForm');
                if (mainForm) mainForm.reset();
                const artworkForm = document.querySelector('form.artwork-container');
                if (artworkForm) artworkForm.reset();
                placeAuctionBtn.disabled = false;
                placeAuctionBtn.textContent = 'Place Auction';
            } else {
                alert('Error: ' + data.message);
                placeAuctionBtn.disabled = false;
                placeAuctionBtn.textContent = 'Place Auction';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred while submitting the auction: ' + error);
            placeAuctionBtn.disabled = false;
            placeAuctionBtn.textContent = 'Place Auction';
        });
    });
}

// Edit Auction modal event
if (saveEditAuctionBtn) {
    saveEditAuctionBtn.addEventListener('click', function(e) {
        e.preventDefault();
        hideEditAuctionModal();
    });
}

goToAuctionBtn.addEventListener('click', function() {
    hideSuccessModal();
    redirectToAuctionList();
});

// Add click event listeners to all edit icons
document.querySelectorAll('a[href=""] img[src="../ICONS/rename.png"]').forEach(editButton => {
    editButton.parentElement.addEventListener('click', function(e) {
        e.preventDefault();
        showEditAuctionModal();
    });
});

// Add click event listeners to all close buttons
document.querySelectorAll('.close-modal').forEach(closeButton => {
    closeButton.addEventListener('click', function() {
        hideEditAuctionModal();
    });
});

// Add click event listeners to cancel button in edit modal
document.querySelector('#editauctionModal .cancelbtn').addEventListener('click', function() {
    hideEditAuctionModal();
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === successModal) {
        hideSuccessModal();
    }
    if (event.target === editAuctionModal) {
        hideEditAuctionModal();
    }
});

// View Auction modal open/close
// Open view modal on view icon click
document.querySelectorAll('a[href=""] img[src="../ICONS/view.png"]').forEach(viewBtn => {
    viewBtn.parentElement.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('viewauctionModal').style.display = 'block';
    });
});
// Close view modal
const viewModalCloseBtn = document.querySelector('#viewauctionModal .close-modal');
if (viewModalCloseBtn) {
    viewModalCloseBtn.addEventListener('click', function() {
        document.getElementById('viewauctionModal').style.display = 'none';
    });
}
// Optional: close when clicking outside modal
window.addEventListener('click', function(event) {
    const viewModal = document.getElementById('viewauctionModal');
    if (event.target === viewModal) {
        viewModal.style.display = 'none';
    }
});

// Bid increase button functionality
// Prevent form submission and increment value

// Wait for DOMContentLoaded to ensure all elements are present
window.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.bid-increase').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault(); // Prevent form submission
      // Find the input just before the button
      let input = btn.closest('div').parentElement.querySelector('input[type="number"]');
      if (input) {
        let step = parseFloat(input.step) || 1;
        let value = parseFloat(input.value) || 0;
        input.value = value + step;
      }
    });
  });
});

if (cancelAddAuctionBtn && auctionModal) {
    cancelAddAuctionBtn.addEventListener('click', function(e) {
        e.preventDefault();
        auctionModal.style.display = 'none';
    });
}

// Delete Auction Modal Functionality
const deleteAuctionModal = document.getElementById('deleteauctionModal');
const deleteAuctionModal2 = document.getElementById('deleteauctionModal2');
const deleteAuctionBtn = document.querySelector('#deleteauctionModal .placebtn');
const goToAuctionBtnDelete = document.querySelector('#deleteauctionModal2 .proceed-to-checkout');
const closeDeleteAuctionBtns = document.querySelectorAll('#deleteauctionModal .close-modal, #deleteauctionModal2 .close-modal');

// Open delete modal on delete icon click
// (Assuming delete icon is a trash icon with class .delete-auction-icon)
document.querySelectorAll('a[href=""] img[src="../ICONS/trash.png"]').forEach(trashBtn => {
    trashBtn.parentElement.addEventListener('click', function(e) {
        e.preventDefault();
        if (deleteAuctionModal) deleteAuctionModal.style.display = 'block';
    });
});
// Close delete modal on close button
closeDeleteAuctionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        if (deleteAuctionModal) deleteAuctionModal.style.display = 'none';
        if (deleteAuctionModal2) deleteAuctionModal2.style.display = 'none';
    });
});
// On Delete Auction button, show success modal
if (deleteAuctionBtn) {
    deleteAuctionBtn.addEventListener('click', function() {
        if (deleteAuctionModal) deleteAuctionModal.style.display = 'none';
        if (deleteAuctionModal2) deleteAuctionModal2.style.display = 'block';
    });
}
// On Go to Auction List, close all modals (or redirect)
if (goToAuctionBtnDelete) {
    goToAuctionBtnDelete.addEventListener('click', function() {
        if (deleteAuctionModal2) deleteAuctionModal2.style.display = 'none';
        // Optionally redirect: window.location.href = 'admin_auctionn.html';
    });
}
// Optional: close when clicking outside modal
window.addEventListener('click', function(event) {
    if (event.target === deleteAuctionModal) {
        deleteAuctionModal.style.display = 'none';
    }
    if (event.target === deleteAuctionModal2) {
        deleteAuctionModal2.style.display = 'none';
    }
});

function toMySQLDatetime(dtLocalValue) {
    // dtLocalValue: "2024-06-07T15:30"
    if (!dtLocalValue) return '';
    return dtLocalValue.replace('T', ' ') + ':00'; // "2024-06-07 15:30:00"
}

if (uploadImageBtn && auctionImageInput) {
    uploadImageBtn.addEventListener('click', function(e) {
        e.preventDefault();
        auctionImageInput.click();
    });

    auctionImageInput.addEventListener('change', function() {
        const files = Array.from(this.files).slice(0, 3); // Only up to 3 images

        // Preview first image
        if (files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                auctionImagePreview.src = e.target.result;
            };
            reader.readAsDataURL(files[0]);
        }

        // Preview next two images in carousel
        for (let i = 1; i < 3; i++) {
            if (files[i] && carouselImages[i-1]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    carouselImages[i-1].src = e.target.result;
                };
                reader.readAsDataURL(files[i]);
            } else if (carouselImages[i-1]) {
                // Clear if no image selected
                carouselImages[i-1].src = '';
            }
        }
    });
} 