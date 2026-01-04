// Sample Auction Data
const auctionData = [
  {
    auctionID: "1",
    auctionTitle: "Colorpool",
    date: "05/12/2025",
    currentBid: "Php 1,245.00",
    timeLeft: "2h 30m",
    status: "Active",
  },
  {
    auctionID: "2",
    auctionTitle: "Watermelon",
    date: "05/10/2025",
    currentBid: "Php 3,500.00",
    timeLeft: "5h 10m",
    status: "Pending",
  },
  {
    auctionID: "3",
    auctionTitle: "Fighting!",
    date: "05/08/2025",
    currentBid: "Php 2,000.00",
    timeLeft: "1d 2h",
    status: "Suspended",
  },
];

// Populate Auction Table
function populateAuctionTable() {
  const tableBody = document.getElementById("auctionTableBody");
  tableBody.innerHTML = ""; // Clear existing rows

  auctionData.forEach((auction) => {
    const row = document.createElement("tr");

    // Add table cells with data
    row.innerHTML = `
      <td>${auction.auctionID}</td>
      <td>${auction.auctionTitle}</td>
      <td>${auction.date}</td>
      <td>${auction.currentBid}</td>
      <td>${auction.timeLeft}</td>
      <td class="status ${auction.status.toLowerCase()}">${auction.status}</td>
      <td>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </td>
    `;

    tableBody.appendChild(row); // Append the row to the table body
  });
}

// Populate the table on page load
document.addEventListener("DOMContentLoaded", populateAuctionTable);