# IBM Quantum Computing Dashboard

A modern, real-time dashboard that displays live public quantum computing jobs from IBM Quantum. Built with vanilla HTML, CSS, and JavaScript, featuring a beautiful dark theme with quantum-inspired animations.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-green)

## Features

### 🎯 Core Features
- **Real-time Job Monitoring**: Live display of quantum computing jobs with auto-refresh
- **Backend Status**: Monitor the status and availability of IBM Quantum backends
- **Interactive Visualizations**: Charts showing job status distribution and backend utilization
- **Modern UI**: Beautiful dark theme with quantum-inspired animations and effects
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### 📊 Dashboard Sections
1. **Overview Statistics**: Key metrics at a glance
   - Active backends count
   - Running jobs count
   - Queued jobs count
   - Jobs completed today

2. **Live Jobs Table**: Detailed view of current quantum jobs
   - Job ID and backend information
   - Real-time status updates
   - Progress tracking
   - Creation time and duration

3. **Backend Status Grid**: Monitor quantum computer availability
   - Online/offline status
   - Qubit counts
   - Queue lengths
   - Processor types

4. **Analytics Charts**: Visual insights
   - Job status distribution (doughnut chart)
   - Backend utilization (bar chart)

## 🚀 Quick Start

### Option 1: Simple Setup (Current Implementation)
The dashboard currently uses mock data for demonstration purposes:

1. Clone or download the repository
2. Open `index.html` in your web browser, or
3. Start a local server:
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```

### Option 2: Connect to IBM Quantum (Advanced)
To connect to real IBM Quantum APIs, you'll need to:

1. **Create IBM Quantum Account**
   - Visit [IBM Quantum Platform](https://quantum.cloud.ibm.com/)
   - Sign up for a free account

2. **Generate API Key**
   - Navigate to your dashboard
   - Go to Account Settings
   - Generate an API key

3. **Update Configuration**
   - Replace mock data calls in `dashboard.js`
   - Add your API authentication
   - Implement real API endpoints

## 🔧 API Integration

The dashboard is designed to work with IBM Quantum's REST API. Here's how to integrate:

### Authentication
```javascript
// Generate IAM token
const getIAMToken = async (apiKey) => {
    const response = await fetch('https://iam.cloud.ibm.com/identity/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${apiKey}`
    });
    const data = await response.json();
    return data.access_token;
};
```

### Fetch Jobs
```javascript
// Get quantum jobs
const getJobs = async (token) => {
    const response = await fetch('https://quantum.cloud.ibm.com/api/v1/jobs', {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });
    return response.json();
};
```

### Fetch Backends
```javascript
// Get backend information
const getBackends = async (token) => {
    const response = await fetch('https://quantum.cloud.ibm.com/api/v1/backends', {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });
    return response.json();
};
```

## 📁 File Structure

```
/
├── index.html          # Main dashboard HTML
├── style.css           # Quantum-themed styling
├── dashboard.js        # Dashboard logic and API calls
└── README.md          # Documentation
```

## 🎨 Customization

### Styling
The dashboard uses CSS custom properties for easy theming:
- Primary color: `#00d4ff` (quantum blue)
- Background: Gradient from dark to quantum blue
- Cards: Glass morphism effect with backdrop blur

### Refresh Rate
Auto-refresh interval can be modified in `dashboard.js`:
```javascript
// Change refresh interval (default: 30 seconds)
this.refreshInterval = setInterval(() => {
    this.loadDashboard();
}, 30000); // 30000ms = 30 seconds
```

### Mock Data
Current implementation includes realistic mock data for:
- IBM quantum backends (Sherbrooke, Kyiv, Torino)
- Quantum job statuses and progress
- Dynamic updates and animations

## 🔒 Security Notes

- Never commit API keys to version control
- Use environment variables for sensitive data
- Implement proper CORS handling for production
- Consider rate limiting for API calls

## 🚧 Current Limitations

- Uses mock data (IBM Quantum API requires authentication)
- No real-time WebSocket connections (uses polling)
- Limited to public job information
- No historical data persistence

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js
- **Icons**: Font Awesome
- **Fonts**: Inter (Google Fonts)
- **APIs**: IBM Quantum REST API (ready for integration)

## 📈 Future Enhancements

- [ ] Real IBM Quantum API integration
- [ ] WebSocket connections for true real-time updates
- [ ] Historical data tracking and trends
- [ ] Advanced filtering and search
- [ ] Job submission interface
- [ ] Performance metrics and analytics
- [ ] Mobile app version
- [ ] Email/SMS notifications for job status

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🙋‍♂️ Support

For questions or issues:
- Check the IBM Quantum documentation
- Review the API endpoints documentation
- Open an issue in this repository

---

**Note**: This dashboard currently uses mock data for demonstration. To display actual IBM Quantum jobs, you'll need to implement authentication and API integration as described above.