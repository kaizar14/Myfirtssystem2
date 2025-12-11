async function loadDashboard() {
    try {
        const response = await api.get('/admin/stats');
        const stats = response.data;

        document.getElementById('total-clients').textContent = stats.total_clients;
        document.getElementById('active-clients').textContent = stats.active_clients;
        document.getElementById('total-routines').textContent = stats.total_routines;
    } catch (error) {
        console.error("Failed to load stats", error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadLayout('dashboard');
    loadDashboard();
});
