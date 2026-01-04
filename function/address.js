document.addEventListener("DOMContentLoaded", () => {
    const addressEditButton = document.getElementById("address-edit-button");
    const saveAddressButton = document.getElementById("save-address-button");
    const addressInputs = document.querySelectorAll("#address-form .hidden-input");
    const addressForm = document.getElementById("address-form");

    // Initially hide the Save button
    saveAddressButton.style.display = "none";

    // Load saved address data from localStorage on page load
    const savedAddressData = JSON.parse(localStorage.getItem("addressData"));
    if (savedAddressData) {
        document.getElementById("address").value = savedAddressData.address || "";
        document.getElementById("city").value = savedAddressData.city || "";
        document.getElementById("state").value = savedAddressData.state || "";
        document.getElementById("country").value = savedAddressData.country || "";
        document.getElementById("zip_code").value = savedAddressData.zipCode || "";

        // Keep inputs visible but disabled
        addressInputs.forEach(input => {
            input.style.display = "block"; // Show inputs
            input.disabled = true; // Disable inputs
        });
    }

    // Handle Edit Address button click
    addressEditButton.addEventListener("click", () => {
        // Enable all address inputs
        addressInputs.forEach(input => {
            input.disabled = false; // Enable inputs
        });

        // Hide the Edit button and show the Save button
        addressEditButton.style.display = "none";
        saveAddressButton.style.display = "inline-block";
    });

    // Handle Save Address button click
    saveAddressButton.addEventListener("click", (event) => {
        event.preventDefault(); // Prevent form submission

        // Collect address data
        const addressData = {
            address: document.getElementById("address").value,
            city: document.getElementById("city").value,
            state: document.getElementById("state").value,
            country: document.getElementById("country").value,
            zipCode: document.getElementById("zip_code").value,
        };

        // Save address data to localStorage
        localStorage.setItem("addressData", JSON.stringify(addressData));

        // Perform your desired action with the address data (e.g., save to server)
        console.log("Address Data Saved:", addressData);

        // Keep inputs visible but disable them
        addressInputs.forEach(input => {
            input.disabled = true; // Disable inputs
        });

        // Hide the Save button and show the Edit button
        saveAddressButton.style.display = "none";
        addressEditButton.style.display = "inline-block";
    });
});