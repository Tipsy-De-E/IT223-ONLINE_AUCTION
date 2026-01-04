// Function to toggle the dropdown visibility for all status bars
document.querySelectorAll('.status_bar').forEach((statusBar) => {
  statusBar.addEventListener('click', function () {
    // Find the corresponding dropdown for this status bar
    const dropdown = this.parentElement.nextElementSibling;

    // Toggle the dropdown visibility
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';

    // Close other open dropdowns
    document.querySelectorAll('.status-dropdown').forEach((otherDropdown) => {
      if (otherDropdown !== dropdown) {
        otherDropdown.style.display = 'none';
      }
    });
  });
});

// Function to change the status dynamically
document.querySelectorAll('.status-dropdown ul li').forEach((dropdownItem) => {
  dropdownItem.addEventListener('click', function () {
    // Get the new status from the clicked item
    const newStatus = this.getAttribute('data-status');

    // Update the status bar text and background color
    const statusBar = this.closest('.status-container').querySelector('.status_bar');
    const statusText = statusBar.querySelector('.status-text');
    statusText.textContent = newStatus;

    // Update the background color based on the new status
    if (newStatus === 'Active') {
      statusBar.style.backgroundColor = '#69f069'; // Green for Active
    } else if (newStatus === 'Pending') {
      statusBar.style.backgroundColor = '#ffcc00'; // Yellow for Pending
    } else if (newStatus === 'Suspended') {
      statusBar.style.backgroundColor = '#ff4d4d'; // Red for Suspended
    }

    // Hide the dropdown after selection
    this.closest('.status-dropdown').style.display = 'none';
  });
});

// Close all dropdowns if clicking outside
window.addEventListener('click', function (event) {
  if (!event.target.closest('.status-container')) {
    document.querySelectorAll('.status-dropdown').forEach((dropdown) => {
      dropdown.style.display = 'none';
    });
  }
});