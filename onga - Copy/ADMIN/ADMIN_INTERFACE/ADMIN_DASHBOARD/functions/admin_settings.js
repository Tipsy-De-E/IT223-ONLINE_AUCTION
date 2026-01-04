function toggleSettings(setting) {
  // Get all settings content containers
  const allSettings = document.querySelectorAll(".settings_content");

  // Loop through all settings and hide them
  allSettings.forEach((content) => {
    if (content.id === `${setting}_settings`) {
      // Toggle visibility of the clicked setting
      content.style.display = content.style.display === "block" ? "none" : "block";
    } else {
      // Hide all other settings
      content.style.display = "none";
    }
  });
}

// Prevent clicks inside the content from hiding it
document.querySelectorAll(".settings_content").forEach((content) => {
  content.addEventListener("click", (event) => {
    event.stopPropagation(); // Prevent the event from propagating to the parent
  });
});