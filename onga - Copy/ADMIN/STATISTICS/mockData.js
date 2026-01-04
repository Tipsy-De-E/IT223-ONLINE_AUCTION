// Mock data
const mockData = {
  revenue: { total: 1250000 }, // PHP
  activeAuctions: { count: 143 },
  itemsSold: { count: 385 },
  activeUsers: { count: 97 },
  recentActivity: [
    { name: 'John Doe', artwork: 'Sunset Landscape', highestBid: 1200 },
    { name: 'Jane Smith', artwork: 'Modern Sculpture', highestBid: 2400 },
    { name: 'Alice Johnson', artwork: 'Abstract Painting', highestBid: 1850 }
  ],
  topSellers: [
    { name: 'John Doe', revenue: 15000 },
    { name: 'Jane Smith', revenue: 12000 },
    { name: 'Alice Johnson', revenue: 10500 }
  ],
  statistics: {
    labels: ['January', 'February', 'March', 'April', 'May'],
    datasets: [
      {
        label: 'Revenue',
        data: [200000, 250000, 300000, 325000, 375000],
        borderColor: 'green',
        fill: false
      },
      {
        label: 'Total Items Sold',
        data: [50, 75, 100, 120, 140],
        borderColor: 'blue',
        fill: false
      }
    ]
  }
};

// Function to update the dashboard
function updateDashboard() {
  // Update Revenue
  document.getElementById('revenue_value').textContent = `Php ${mockData.revenue.total.toLocaleString()}`;

  // Update Total Active Auctions
  document.getElementById('active_auctions').textContent = mockData.activeAuctions.count;

  // Update Total Items Sold
  document.getElementById('items_sold').textContent = mockData.itemsSold.count;

  // Update Active Users
  document.getElementById('active_users').textContent = mockData.activeUsers.count;

  // Update Recent Activity
  const recentActivityContainer = document.getElementById('recent_activity');
  recentActivityContainer.innerHTML = '';
  mockData.recentActivity.forEach((activity) => {
    const activityItem = document.createElement('div');
    activityItem.textContent = `Name: ${activity.name}, Artwork Sold: ${activity.artwork}, Highest Bid: Php ${activity.highestBid}`;
    recentActivityContainer.appendChild(activityItem);
  });

  // Update Top Sellers
  const topSellersContainer = document.getElementById('top_sellers');
  topSellersContainer.innerHTML = '';
  mockData.topSellers.forEach((seller) => {
    const sellerItem = document.createElement('div');
    sellerItem.textContent = `Name: ${seller.name}, Total Revenue: Php ${seller.revenue}`;
    topSellersContainer.appendChild(sellerItem);
  });

  // Render Statistics Chart
  renderStatisticsChart(mockData.statistics);
}

// Function to render the statistics chart
function renderStatisticsChart(data) {
  const ctx = document.getElementById('statistics_chart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels,
      datasets: data.datasets
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true
        }
      }
    }
  });
}

// Call the update function to initialize the dashboard
updateDashboard();