const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
    timeout: 1000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Add response interceptor for global error handling
api.interceptors.response.use(
    response => response,
    error => {
        console.error('API Error:', error);
        alert('An error occurred. Please check console.');
        return Promise.reject(error);
    }
);
