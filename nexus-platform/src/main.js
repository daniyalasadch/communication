import { renderLayout } from './components/Layout.js';
import { initStore } from './store.js';
import { seedMockData } from './services/mockData.js';

async function initApp() {
    const app = document.getElementById('app');

    // Initialize Store
    initStore();

    // Render Layout
    app.innerHTML = '';
    app.appendChild(renderLayout());

    // Initialize Icons
    lucide.createIcons();

    console.log('Nexus initialized');
}

// Wait for DOM
document.addEventListener('DOMContentLoaded', initApp);
