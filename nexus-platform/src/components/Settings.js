import { setState } from '../store.js';

export const renderSettings = () => {
    const container = document.createElement('div');
    container.className = 'max-w-3xl mx-auto space-y-8';

    container.innerHTML = `
        <div class="space-y-2">
            <h2 class="text-2xl font-bold text-white">Settings</h2>
            <p class="text-gray-400">Manage your API keys and integration settings.</p>
        </div>
    `;

    const platforms = [
        { id: 'slack', name: 'Slack', type: 'Webhook URL', icon: 'hash', color: 'text-purple-400' },
        { id: 'whatsapp', name: 'WhatsApp', type: 'API Key', icon: 'message-circle', color: 'text-green-400' },
        { id: 'discord', name: 'Discord', type: 'Bot Token', icon: 'gamepad-2', color: 'text-indigo-400' },
        { id: 'gmail', name: 'Gmail', type: 'OAuth Client ID', icon: 'mail', color: 'text-red-400' },
        { id: 'twitter', name: 'Twitter / X', type: 'API Key', icon: 'twitter', color: 'text-blue-400' },
        { id: 'instagram', name: 'Instagram', type: 'Access Token', icon: 'instagram', color: 'text-pink-400' }
    ];

    const form = document.createElement('form');
    form.className = 'space-y-6';

    platforms.forEach(platform => {
        const savedValue = localStorage.getItem(`nexus_key_${platform.id}`) || '';

        const field = document.createElement('div');
        field.className = 'bg-gray-800 p-6 rounded-xl border border-gray-700';
        field.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center space-x-3">
                    <div class="p-2 rounded-lg bg-gray-700/50 ${platform.color}">
                        <i data-lucide="${platform.icon}" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h3 class="font-medium text-white">${platform.name}</h3>
                        <p class="text-xs text-gray-500">Enter your ${platform.type}</p>
                    </div>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="w-2 h-2 rounded-full ${savedValue ? 'bg-green-500' : 'bg-gray-600'}"></span>
                    <span class="text-xs text-gray-500">${savedValue ? 'Connected' : 'Not Configured'}</span>
                </div>
            </div>
            <div>
                <input type="password" 
                       name="${platform.id}" 
                       value="${savedValue}"
                       placeholder="Enter ${platform.type}..." 
                       class="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-mono text-sm">
            </div>
        `;
        form.appendChild(field);
    });

    const saveBtn = document.createElement('button');
    saveBtn.type = 'submit';
    saveBtn.className = 'fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium shadow-lg shadow-blue-900/20 flex items-center space-x-2 transition-all hover:scale-105';
    saveBtn.innerHTML = `
        <i data-lucide="save" class="w-5 h-5"></i>
        <span>Save Changes</span>
    `;

    form.appendChild(saveBtn);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        platforms.forEach(p => {
            const value = formData.get(p.id);
            if (value) {
                localStorage.setItem(`nexus_key_${p.id}`, value);
            } else {
                localStorage.removeItem(`nexus_key_${p.id}`);
            }
        });

        // Show success feedback
        const originalContent = saveBtn.innerHTML;
        saveBtn.innerHTML = `<i data-lucide="check" class="w-5 h-5"></i><span>Saved!</span>`;
        saveBtn.classList.add('bg-green-600', 'hover:bg-green-700');
        saveBtn.classList.remove('bg-blue-600', 'hover:bg-blue-700');

        setTimeout(() => {
            saveBtn.innerHTML = originalContent;
            saveBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
            saveBtn.classList.add('bg-blue-600', 'hover:bg-blue-700');
            lucide.createIcons();
        }, 2000);

        lucide.createIcons();
    });

    container.appendChild(form);
    return container;
};
