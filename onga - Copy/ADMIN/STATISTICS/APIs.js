const express = require('express');
const app = express();

// Example data
const data = {
  revenue: { total: 500000 },
  activeAuctions: { count: 143 },
  itemsSold: { count: 143 },
  activeUsers: { count: 143 },
  recentActivity: [
    { name: 'John Doe', artwork: 'Sunset', highestBid: 1200 },
    { name: 'Jane Smith', artwork: 'Mountain', highestBid: 1400 },
    
  ],
  topSellers: [
    { name: 'John Doe', revenue: 15000 },
    { name: 'Jane Smith', revenue: 12000 },
  ],
  statistics: {
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [
      {
        label: 'Revenue',
        data: [100, 200, 300],
        borderColor: 'green',
        fill: false,
      },
    ],
  },
};

// Routes
app.get('/api/revenue', (req, res) => res.json(data.revenue));
app.get('/api/active-auctions', (req, res) => res.json(data.activeAuctions));
app.get('/api/items-sold', (req, res) => res.json(data.itemsSold));
app.get('/api/active-users', (req, res) => res.json(data.activeUsers));
app.get('/api/recent-activity', (req, res) => res.json(data.recentActivity));
app.get('/api/top-sellers', (req, res) => res.json(data.topSellers));
app.get('/api/statistics', (req, res) => res.json(data.statistics));

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));