// Get all tab buttons and panels
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

// Add click event to tabs
tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all tabs and panels
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabPanels.forEach(panel => panel.classList.remove('active'));
    
    // Add active class to clicked tab
    button.classList.add('active');
    
    // Show corresponding panel
    const tabId = button.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
  });
});

document.addEventListener('DOMContentLoaded', function() {
  // Set the end date (January 28, 2025)
  const endDate = new Date('2025-05-26T00:00:00').getTime();
  
  // Update the countdown every second
  const countdown = setInterval(function() {
      const now = new Date().getTime();
      const distance = endDate - now;
      
      // Calculate days, hours, minutes, seconds
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      // Display the result
      document.getElementById('days').innerText = days;
      document.getElementById('hours').innerText = hours;
      document.getElementById('minutes').innerText = minutes;
      document.getElementById('seconds').innerText = seconds;
      
      // If the countdown is finished
      if (distance < 0) {
          clearInterval(countdown);
          document.getElementById('days').innerText = '00';
          document.getElementById('hours').innerText = '00';
          document.getElementById('minutes').innerText = '00';
          document.getElementById('seconds').innerText = '00';
      }
  }, 1000);
  
  // Bid increase functionality
  const bidInput = document.getElementById('bid-amount');
  const increaseButton = document.querySelector('.bid-increase');
  
  increaseButton.addEventListener('click', function() {
      let currentValue = parseInt(bidInput.value);
      bidInput.value = currentValue + 1000; // Increase by 1000 each time
  });
  
  // Bid now button functionality
  const bidNowButton = document.querySelector('.bid-now');
  
  bidNowButton.addEventListener('click', function() {
      alert('Your bid has been submitted!');
      // Here you would typically send the bid to the server
  });
});










// -------------------------------------------PROMPT ABOUT PLACING BID OR WONNING BID



// Get the modal
const modal = document.getElementById("bidModal");

// Get the button that opens the modal
const btn = document.getElementById("bidmodal");

// Get the <span> element that closes the modal
const span = document.querySelector(".cancelbid");

// Get the <span> element that closes the modal
const done = document.querySelector(".placebid");


// When the user clicks the button, open the modal
btn.onclick = function() {
  modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks on <span> (x), close the modal
done.onclick = function() {
  modal.style.display = "none";
}

// Get shipment amount input
const shipmentAmountInput = document.querySelector('.input-box input');

// Check if the checkbox is checked
const checkbox = document.getElementById('check-agree');


// -------------------------------------------PROMPT ABOUT after registration
// 
document.addEventListener('DOMContentLoaded', function() {
    // Get the modal element
    var modal = document.getElementById('regisModal');

    // Get the button that opens the modal
    var registerButton = document.querySelector('.register');

    // Get the <span> element that closes the modal
    var closeButton = document.querySelector('.close');

    // When the user clicks the button, open the modal
    registerButton.addEventListener('click', function(event) {
        event.preventDefault(); // Prevent the default link behavior
        modal.style.display = 'block';
    });

    // When the user clicks on <span> (x), close the modal
    closeButton.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // When the user clicks anywhere outside of the modal, close it
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Function to initialize carousel with custom configuration
function initializeCarousel(config) {
  // Destructure configuration options
  const {
    mainImageSelector,
    carouselContainerSelector,
    prevButtonSelector,
    nextButtonSelector,
    thumbnailSelector
  } = config;

  // Get DOM elements
  const mainImage = document.querySelector(mainImageSelector);
  const carouselContainer = document.querySelector(carouselContainerSelector);
  const prevButton = document.querySelector(prevButtonSelector);
  const nextButton = document.querySelector(nextButtonSelector);
  const thumbnails = document.querySelectorAll(thumbnailSelector);

  let currentIndex = 0;

  // Function to update main image
  function updateMainImage(index) {
    if (!mainImage || index < 0 || index >= thumbnails.length) return;

    const newSrc = thumbnails[index].querySelector('img')?.src;
    if (!newSrc) return;

    // Smooth transition
    mainImage.style.opacity = '0';
    mainImage.style.transition = 'opacity 0.5s ease-in-out';

    setTimeout(() => {
      mainImage.src = newSrc;
      mainImage.style.opacity = '1';
    }, 500);
  }

  // Function to highlight active thumbnail
  function highlightThumbnail(index) {
    thumbnails.forEach((thumbnail, i) => {
      if (i === index) {
        thumbnail.style.border = '2px solid #38C838';
      } else {
        thumbnail.style.border = 'none';
      }
    });
  }

  // Next image
  function nextImage() {
    currentIndex = (currentIndex + 1) % thumbnails.length;
    updateMainImage(currentIndex);
    highlightThumbnail(currentIndex);
  }

  // Previous image
  function prevImage() {
    currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
    updateMainImage(currentIndex);
    highlightThumbnail(currentIndex);
  }

  // Event listeners
  if (prevButton) prevButton.addEventListener('click', prevImage);
  if (nextButton) nextButton.addEventListener('click', nextImage);

  // Thumbnail click events
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
      currentIndex = index;
      updateMainImage(currentIndex);
      highlightThumbnail(currentIndex);
    });
  });

  // Initialize
  if (thumbnails.length > 0) {
    updateMainImage(currentIndex);
    highlightThumbnail(currentIndex);
  }
}