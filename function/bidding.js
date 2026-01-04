// Helper to show only the selected section
function showSection(sectionId) {
  const sections = ['highest-bid-section', 'outbid-section', 'won-bid-section'];
  sections.forEach(id => {
      document.getElementById(id).style.display = (id === sectionId) ? 'block' : 'none';
  });

  // Optional: Highlight active sidebar link
  const links = ['highest-bid-link', 'outbid-link', 'won-bid-link'];
  links.forEach((linkId, idx) => {
      const link = document.getElementById(linkId);
      if (sections[idx] === sectionId) {
          link.classList.add('active');
      } else {
          link.classList.remove('active');
      }
  });
}

// Add event listeners to sidebar links
document.getElementById('highest-bid-link').addEventListener('click', function(e) {
  e.preventDefault();
  showSection('highest-bid-section');
});
document.getElementById('outbid-link').addEventListener('click', function(e) {
  e.preventDefault();
  showSection('outbid-section');
});
document.getElementById('won-bid-link').addEventListener('click', function(e) {
  e.preventDefault();
  showSection('won-bid-section');
});

// Optionally, set the default section on page load
window.onload = function() {
  showSection('highest-bid-section');
};