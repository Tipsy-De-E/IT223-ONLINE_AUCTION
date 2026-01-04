// Fetch data from APIs and update the dashboard
async function fetchDashboardData() {
  try {
    // Fetch metrics data
    const revenue = await fetch('/api/revenue').then((res) => res.json());
    const activeAuctions = await fetch('/api/active-auctions').then((res) => res.json());
    const itemsSold = await fetch('/api/items-sold').then((res) => res.json());
    const activeUsers = await fetch('/api/active-users').then((res) => res.json());

    // Update the dashboard metrics
    document.getElementById('revenue_value').textContent = `Php ${revenue.total}`;
    document.getElementById('active_auctions').textContent = activeAuctions.count;
    document.getElementById('items_sold').textContent = itemsSold.count;
    document.getElementById('active_users').textContent = activeUsers.count;

    // Fetch recent activity data
    const recentActivity = await fetch('/api/recent-activity').then((res) => res.json());
    updateRecentActivity(recentActivity);

    // Fetch top sellers data
    const topSellers = await fetch('/api/top-sellers').then((res) => res.json());
    updateTopSellers(topSellers);

    // Fetch and render statistics data
    const statistics = await fetch('/api/statistics').then((res) => res.json());
    renderStatisticsChart(statistics);

  } catch (error) {
    console.error('Error fetching dashboard data:', error);
  }
}

// Update Recent Activity Section
function updateRecentActivity(data) {
  const activityContainer = document.getElementById('recent_activity');
  activityContainer.innerHTML = '';
  data.forEach((activity) => {
    const activityItem = document.createElement('div');
    activityItem.textContent = `Name: ${activity.name}, Artwork Sold: ${activity.artwork}, Highest Bid: Php ${activity.highestBid}`;
    activityContainer.appendChild(activityItem);
  });
}

// Update Top Sellers Section
function updateTopSellers(data) {
  const sellersContainer = document.getElementById('top_sellers');
  sellersContainer.innerHTML = '';
  data.forEach((seller) => {
    const sellerItem = document.createElement('div');
    sellerItem.textContent = `Name: ${seller.name}, Total Revenue: Php ${seller.revenue}`;
    sellersContainer.appendChild(sellerItem);
  });
}

// Render Statistics Chart
function renderStatisticsChart(data) {
  const ctx = document.getElementById('statistics_chart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.labels, // e.g., ['Jan', 'Feb', 'Mar']
      datasets: data.datasets, // e.g., [{ label: 'Revenue', data: [100, 200, 300], borderColor: 'red' }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
        },
      },
    },
  });
}

// Call the function to fetch and update the dashboard data
fetchDashboardData();