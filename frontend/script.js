// Global utility functions for the Smart Internship Portal

/**
 * Handle user logout
 */
function logout() {
    localStorage.removeItem('userInfo');
    window.location.href = 'login.html';
}

/**
 * Check if user is authenticated and has the correct role
 * @param {string} role - Required role
 */
function checkAuth(role) {
    const user = JSON.parse(localStorage.getItem('userInfo'));
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    if (role && user.role !== role) {
        window.location.href = 'dashboard.html';
        return null;
    }
    return user;
}

/**
 * API base URL
 */
const API_URL = 'http://localhost:5000/api';

/**
 * Format date to string
 * @param {string} dateString 
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Add scroll reveal animations or other UI effects if needed
document.addEventListener('DOMContentLoaded', () => {
    // Basic animation for all cards
    const cards = document.querySelectorAll('.glass');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});
