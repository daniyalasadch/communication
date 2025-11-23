import { getState, subscribe } from '../store.js';
import { renderMessageCard } from './MessageCard.js';

import { renderFilterBar } from './FilterBar.js';

export const renderInbox = () => {
    const container = document.createElement('div');
    container.className = 'max-w-3xl mx-auto';

    // Add Filter Bar
    container.appendChild(renderFilterBar());

    const listContainer = document.createElement('div');
    listContainer.className = 'space-y-4';
    container.appendChild(listContainer);

    const updateList = (state) => {
        listContainer.innerHTML = '';

        const { messages, filter } = state;

        // Apply filters
        const filteredMessages = messages.filter(msg => {
            if (filter.platform !== 'all' && msg.platform !== filter.platform) return false;
            if (filter.type !== 'all' && msg.type !== filter.type) return false;
            return true;
        });

        if (filteredMessages.length === 0) {
            listContainer.innerHTML = `
                <div class="text-center py-12">
                    <div class="bg-gray-800 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <i data-lucide="inbox" class="w-8 h-8 text-gray-500"></i>
                    </div>
                    <h3 class="text-lg font-medium text-gray-300">No messages found</h3>
                    <p class="text-gray-500">Try adjusting your filters</p>
                </div>
            `;
        } else {
            filteredMessages.forEach(msg => {
                listContainer.appendChild(renderMessageCard(msg));
            });
        }

        // Re-initialize icons for new content
        if (window.lucide) {
            lucide.createIcons();
        }
    };

    // Initial render
    updateList(getState());

    // Subscribe to store updates
    subscribe(updateList);

    return container;
};
