// IBM Quantum Dashboard JavaScript
class QuantumDashboard {
    constructor() {
        this.baseUrl = 'https://cloud.ibm.com/api';
        this.quantumUrl = 'https://quantum.cloud.ibm.com/api/v1';
        this.refreshInterval = null;
        this.charts = {};
        
        // Mock data for demonstration (since we don't have API keys)
        this.mockData = {
            backends: [
                {
                    name: 'ibmq_qasm_simulator',
                    status: 'online',
                    qubits: 32,
                    pending_jobs: 45,
                    running_jobs: 3,
                    max_experiments: 75,
                    processor_type: 'simulator'
                },
                {
                    name: 'ibm_sherbrooke',
                    status: 'online',
                    qubits: 127,
                    pending_jobs: 128,
                    running_jobs: 1,
                    max_experiments: 5,
                    processor_type: 'quantum'
                },
                {
                    name: 'ibm_kyiv',
                    status: 'offline',
                    qubits: 127,
                    pending_jobs: 0,
                    running_jobs: 0,
                    max_experiments: 5,
                    processor_type: 'quantum'
                },
                {
                    name: 'ibm_torino',
                    status: 'online',
                    qubits: 133,
                    pending_jobs: 89,
                    running_jobs: 2,
                    max_experiments: 5,
                    processor_type: 'quantum'
                }
            ],
            jobs: [
                {
                    id: 'cjob7x8k2000...',
                    backend: 'ibm_sherbrooke',
                    status: 'running',
                    created: new Date(Date.now() - 300000), // 5 minutes ago
                    qubits: 5,
                    progress: 65,
                    user: 'public'
                },
                {
                    id: 'cjob9m3n5001...',
                    backend: 'ibmq_qasm_simulator',
                    status: 'queued',
                    created: new Date(Date.now() - 120000), // 2 minutes ago
                    qubits: 12,
                    progress: 0,
                    user: 'public'
                },
                {
                    id: 'cjobk7f2x002...',
                    backend: 'ibm_torino',
                    status: 'completed',
                    created: new Date(Date.now() - 900000), // 15 minutes ago
                    qubits: 8,
                    progress: 100,
                    user: 'public'
                },
                {
                    id: 'cjob5h9d1003...',
                    backend: 'ibm_sherbrooke',
                    status: 'queued',
                    created: new Date(Date.now() - 60000), // 1 minute ago
                    qubits: 15,
                    progress: 0,
                    user: 'public'
                },
                {
                    id: 'cjobw2k8m004...',
                    backend: 'ibmq_qasm_simulator',
                    status: 'running',
                    created: new Date(Date.now() - 480000), // 8 minutes ago
                    qubits: 3,
                    progress: 34,
                    user: 'public'
                }
            ]
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDashboard();
        this.setupAutoRefresh();
        this.initializeCharts();
    }

    setupEventListeners() {
        // Refresh button
        document.getElementById('refreshBtn').addEventListener('click', () => {
            this.loadDashboard();
        });

        // Auto-refresh toggle
        document.getElementById('autoRefresh').addEventListener('change', (e) => {
            if (e.target.checked) {
                this.setupAutoRefresh();
            } else {
                this.clearAutoRefresh();
            }
        });

        // Modal close
        document.getElementById('closeModal').addEventListener('click', () => {
            this.hideError();
        });

        // Retry button
        document.getElementById('retryBtn').addEventListener('click', () => {
            this.hideError();
            this.loadDashboard();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('errorModal');
            if (e.target === modal) {
                this.hideError();
            }
        });
    }

    async loadDashboard() {
        this.updateConnectionStatus('connecting');
        
        try {
            // In a real implementation, you would make actual API calls here
            // For demonstration, we'll use mock data with simulated delays
            
            await this.simulateApiCall(1000); // Simulate API delay
            
            const backends = this.mockData.backends;
            const jobs = this.generateRandomJobs(); // Generate some dynamic data
            
            this.updateOverviewStats(jobs, backends);
            this.updateJobsTable(jobs);
            this.updateBackendsGrid(backends);
            this.updateCharts(jobs, backends);
            this.updateConnectionStatus('connected');
            this.updateLastRefresh();
            
        } catch (error) {
            console.error('Error loading dashboard:', error);
            this.updateConnectionStatus('disconnected');
            this.showError('Failed to load quantum computing data. Please check your connection and try again.');
        }
    }

    generateRandomJobs() {
        // Generate some random variations of the mock data to simulate live updates
        const jobs = [...this.mockData.jobs];
        
        // Randomly update progress for running jobs
        jobs.forEach(job => {
            if (job.status === 'running') {
                job.progress = Math.min(100, job.progress + Math.random() * 10);
                if (job.progress >= 100) {
                    job.status = 'completed';
                }
            }
        });
        
        // Sometimes add a new job
        if (Math.random() < 0.3) {
            const backends = ['ibm_sherbrooke', 'ibmq_qasm_simulator', 'ibm_torino'];
            const newJob = {
                id: 'cjob' + Math.random().toString(36).substr(2, 12) + '...',
                backend: backends[Math.floor(Math.random() * backends.length)],
                status: Math.random() < 0.7 ? 'queued' : 'running',
                created: new Date(),
                qubits: Math.floor(Math.random() * 20) + 1,
                progress: Math.random() < 0.7 ? 0 : Math.floor(Math.random() * 50),
                user: 'public'
            };
            jobs.unshift(newJob);
        }
        
        // Keep only the most recent 10 jobs
        return jobs.slice(0, 10);
    }

    updateOverviewStats(jobs, backends) {
        const activeBackends = backends.filter(b => b.status === 'online').length;
        const runningJobs = jobs.filter(j => j.status === 'running').length;
        const queuedJobs = jobs.filter(j => j.status === 'queued').length;
        const completedToday = jobs.filter(j => 
            j.status === 'completed' && 
            new Date(j.created).toDateString() === new Date().toDateString()
        ).length;

        this.animateCounter('activeBackends', activeBackends);
        this.animateCounter('runningJobs', runningJobs);
        this.animateCounter('queuedJobs', queuedJobs);
        this.animateCounter('completedJobs', completedToday);
    }

    animateCounter(elementId, targetValue) {
        const element = document.getElementById(elementId);
        const currentValue = parseInt(element.textContent) || 0;
        const increment = targetValue > currentValue ? 1 : -1;
        const duration = 1000;
        const steps = Math.abs(targetValue - currentValue);
        const stepTime = steps > 0 ? duration / steps : 0;

        let current = currentValue;
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current;
            
            if (current === targetValue) {
                clearInterval(timer);
            }
        }, stepTime);
    }

    updateJobsTable(jobs) {
        const tbody = document.getElementById('jobsTableBody');
        
        if (jobs.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: #aaa;">
                        No public quantum jobs found
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = jobs.map(job => `
            <tr class="fade-in">
                <td>
                    <code style="font-size: 12px; color: #00d4ff;">${job.id}</code>
                </td>
                <td>
                    <span style="font-weight: 600;">${job.backend}</span>
                </td>
                <td>
                    <span class="status-badge status-${job.status}">${job.status}</span>
                </td>
                <td>
                    <span style="font-size: 14px;">${this.formatTime(job.created)}</span>
                </td>
                <td>
                    <span style="color: #00d4ff; font-weight: 600;">${job.qubits}</span>
                </td>
                <td>
                    <span style="font-size: 14px;">${this.calculateDuration(job.created)}</span>
                </td>
                <td>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${job.progress}%"></div>
                    </div>
                    <span style="font-size: 12px; margin-left: 8px;">${job.progress}%</span>
                </td>
            </tr>
        `).join('');
    }

    updateBackendsGrid(backends) {
        const grid = document.getElementById('backendsGrid');
        
        grid.innerHTML = backends.map(backend => `
            <div class="backend-card fade-in">
                <div class="backend-header">
                    <span class="backend-name">${backend.name}</span>
                    <span class="backend-status ${backend.status}">${backend.status}</span>
                </div>
                <div class="backend-info">
                    <div class="info-item">
                        <span class="info-label">Qubits</span>
                        <span class="info-value">${backend.qubits}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Type</span>
                        <span class="info-value">${backend.processor_type}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Queue</span>
                        <span class="info-value">${backend.pending_jobs}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Running</span>
                        <span class="info-value">${backend.running_jobs}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    initializeCharts() {
        // Initialize status chart
        const statusCtx = document.getElementById('statusChart').getContext('2d');
        this.charts.status = new Chart(statusCtx, {
            type: 'doughnut',
            data: {
                labels: ['Running', 'Queued', 'Completed', 'Error'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    backgroundColor: [
                        'rgba(0, 255, 136, 0.8)',
                        'rgba(255, 170, 0, 0.8)',
                        'rgba(0, 212, 255, 0.8)',
                        'rgba(255, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        '#00ff88',
                        '#ffaa00',
                        '#00d4ff',
                        '#ff4444'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff',
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                }
            }
        });

        // Initialize utilization chart
        const utilizationCtx = document.getElementById('utilizationChart').getContext('2d');
        this.charts.utilization = new Chart(utilizationCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Queue Length',
                    data: [],
                    backgroundColor: 'rgba(0, 212, 255, 0.6)',
                    borderColor: '#00d4ff',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff',
                            maxRotation: 45
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }

    updateCharts(jobs, backends) {
        // Update status chart
        const statusCounts = {
            running: jobs.filter(j => j.status === 'running').length,
            queued: jobs.filter(j => j.status === 'queued').length,
            completed: jobs.filter(j => j.status === 'completed').length,
            error: jobs.filter(j => j.status === 'error').length
        };

        this.charts.status.data.datasets[0].data = [
            statusCounts.running,
            statusCounts.queued,
            statusCounts.completed,
            statusCounts.error
        ];
        this.charts.status.update();

        // Update utilization chart
        const onlineBackends = backends.filter(b => b.status === 'online');
        this.charts.utilization.data.labels = onlineBackends.map(b => b.name.replace('ibm_', ''));
        this.charts.utilization.data.datasets[0].data = onlineBackends.map(b => b.pending_jobs);
        this.charts.utilization.update();
    }

    updateConnectionStatus(status) {
        const statusElement = document.getElementById('connectionStatus');
        const statusText = statusElement.querySelector('span');
        
        statusElement.className = `connection-status ${status}`;
        
        switch (status) {
            case 'connected':
                statusText.textContent = 'Connected';
                break;
            case 'connecting':
                statusText.textContent = 'Connecting...';
                break;
            case 'disconnected':
                statusText.textContent = 'Disconnected';
                break;
        }
    }

    updateLastRefresh() {
        const element = document.getElementById('lastUpdated');
        element.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    }

    setupAutoRefresh() {
        this.clearAutoRefresh();
        this.refreshInterval = setInterval(() => {
            this.loadDashboard();
        }, 30000); // Refresh every 30 seconds
    }

    clearAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }

    showError(message) {
        document.getElementById('errorMessage').textContent = message;
        document.getElementById('errorModal').style.display = 'block';
    }

    hideError() {
        document.getElementById('errorModal').style.display = 'none';
    }

    formatTime(date) {
        const now = new Date();
        const diff = now - new Date(date);
        const minutes = Math.floor(diff / 60000);
        
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes}m ago`;
        
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    }

    calculateDuration(created) {
        const now = new Date();
        const start = new Date(created);
        const diff = now - start;
        const minutes = Math.floor(diff / 60000);
        
        if (minutes < 60) return `${minutes}m`;
        
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}m`;
    }

    async simulateApiCall(delay) {
        return new Promise(resolve => setTimeout(resolve, delay));
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuantumDashboard();
});

// Add some dynamic effects
document.addEventListener('DOMContentLoaded', () => {
    // Add particle effect to background
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: #00d4ff;
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            opacity: 0.6;
            animation: float 10s linear infinite;
        `;
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 10000);
    };

    // Create floating particles
    setInterval(createParticle, 2000);
    
    // Add CSS animation for particles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            to {
                transform: translateY(-${window.innerHeight + 100}px) translateX(${Math.random() * 200 - 100}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});