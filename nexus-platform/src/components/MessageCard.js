export const renderMessageCard = (message) => {
    const card = document.createElement('div');
    card.className = `bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-blue-500/50 transition-all cursor-pointer group relative ${!message.isRead ? 'bg-gray-800/80 border-l-4 border-l-blue-500' : ''}`;

    const platformColors = {
        slack: 'text-purple-400 bg-purple-400/10',
        whatsapp: 'text-green-400 bg-green-400/10',
        discord: 'text-indigo-400 bg-indigo-400/10',
        gmail: 'text-red-400 bg-red-400/10',
        twitter: 'text-blue-400 bg-blue-400/10',
        instagram: 'text-pink-400 bg-pink-400/10'
    };

    const platformIcons = {
        slack: 'hash',
        whatsapp: 'message-circle',
        discord: 'gamepad-2',
        gmail: 'mail',
        twitter: 'twitter',
        instagram: 'instagram'
    };

    const colorClass = platformColors[message.platform] || 'text-gray-400 bg-gray-400/10';
    const iconName = platformIcons[message.platform] || 'message-square';

    const timeString = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    card.innerHTML = `
        <div class="flex items-start justify-between mb-2">
            <div class="flex items-center space-x-3">
                <div class="p-2 rounded-lg ${colorClass}">
                    <i data-lucide="${iconName}" class="w-4 h-4"></i>
                </div>
                <div>
                    <h4 class="font-medium text-gray-200 text-sm">${message.sender}</h4>
                    <p class="text-xs text-gray-500 capitalize">${message.platform} • ${message.type}</p>
                </div>
            </div>
            <span class="text-xs text-gray-500 font-mono">${timeString}</span>
        </div>
        <p class="text-gray-300 text-sm leading-relaxed line-clamp-2 pl-12">
            ${message.content}
        </p>
        
        <div class="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
            <button class="action-extract p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="Extract Action Items">
                <i data-lucide="list-todo" class="w-4 h-4"></i>
            </button>
            <button class="p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="Reply">
                <i data-lucide="reply" class="w-4 h-4"></i>
            </button>
            <button class="p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="Archive">
                <i data-lucide="archive" class="w-4 h-4"></i>
            </button>
        </div>
    `;

    // Event Listeners
    const extractBtn = card.querySelector('.action-extract');
    if (extractBtn) {
        extractBtn.addEventListener('click', async (e) => {
            e.stopPropagation(); // Prevent card click

            // Dynamic import to avoid circular dependency issues if any, 
            // though here it's fine. But we need to import the functions.
            // Since MessageCard is a pure function, we can't easily import at top if not already there.
            // But we are in a module, so we can import at top.
            // However, to keep it clean, I'll dispatch a custom event or just import.
            // Let's use a custom event for better decoupling, or just import.
            // Import is easier.

            const { extractActionItems } = await import('../services/llm.js');
            const { renderLLMPanel } = await import('./LLMPanel.js');

            const originalIcon = extractBtn.innerHTML;
            extractBtn.innerHTML = `<div class="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>`;

            try {
                const actions = await extractActionItems(message.content);
                const panel = renderLLMPanel(actions);
                document.body.appendChild(panel);
                if (window.lucide) window.lucide.createIcons();
            } catch (err) {
                console.error(err);
            } finally {
                extractBtn.innerHTML = originalIcon;
                if (window.lucide) window.lucide.createIcons();
            }
        });
    }

    return card;
};
