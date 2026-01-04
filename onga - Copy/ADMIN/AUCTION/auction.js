// auction.js

// Ensure the DOM is fully loaded before trying to access elements
document.addEventListener('DOMContentLoaded', function() {
  // Get the modal element
  const modal = document.getElementById('auctionModal');

  // Get the button that opens the modal
  const openModalBtn = document.getElementById('openModalBtn');

  // Get the <span> element inside the modal that closes it
  const closeBtn = document.querySelector('.close-modal');

  // Open modal when clicking the Add Auction button
  openModalBtn.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'block';
  });

  // Close modal when clicking the close button
  closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Increment logic for bid-increase buttons
  function setupBidIncrement(buttonSelector, inputSelector) {
    const button = document.querySelector(buttonSelector);
    const input = document.querySelector(inputSelector);
    if (button && input) {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        let step = parseInt(input.step) || 1;
        let max = input.max ? parseInt(input.max) : Infinity;
        let value = parseInt(input.value) || 0;
        let newValue = value + step;
        if (newValue > max) newValue = max;
        input.value = newValue;
      });
    }
  }

  setupBidIncrement('.bid-input1 .bid-increase', '#auctionname1');
  setupBidIncrement('.bid-input2 .bid-increase', '#auctionname2');
  setupBidIncrement('.bid-input3 .bid-increase', '#shipauctionname');
});

