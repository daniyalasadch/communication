import { getState, setState } from '../store.js';

export const renderFilterBar = () => {
    const container = document.createElement('div');
    container.className = 'flex flex-wrap items-center gap-3 mb-6';

    const platforms = ['all', 'slack', 'whatsapp', 'discord', 'gmail', 'twitter', 'instagram'];
    const types = ['all', 'dm', 'mention', 'email'];

    const createSelect = (options, key, label) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'relative';

        const select = document.createElement('select');
        select.className = 'appearance-none bg-gray-800 border border-gray-700 text-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-8 capitalize';

        options.forEach(opt => {
            const option = document.createElement('option');
            option.value = opt;
            option.textContent = opt === 'all' ? `All ${label}s` : opt;
            select.appendChild(option);
        });

        select.value = getState().filter[key];

        select.addEventListener('change', (e) => {
            const currentFilter = getState().filter;
            setState({
                filter: { ...currentFilter, [key]: e.target.value }
            });
        });

        // Custom arrow icon
        const arrow = document.createElement('div');
        arrow.className = 'pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400';
        arrow.innerHTML = `<i data-lucide="chevron-down" class="w-4 h-4"></i>`;

        wrapper.appendChild(select);
        wrapper.appendChild(arrow);
        return wrapper;
    };

    container.appendChild(createSelect(platforms, 'platform', 'Platform'));
    container.appendChild(createSelect(types, 'type', 'Type'));

    return container;
};
