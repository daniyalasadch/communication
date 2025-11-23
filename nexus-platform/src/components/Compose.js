import { setState, getState } from '../store.js';

export const openComposeModal = () => {
    // Check if modal already exists
    if (document.getElementById('compose-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'compose-modal';
    modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 opacity-0 transition-opacity duration-200';

    // Trigger animation after append
    setTimeout(() => modal.classList.remove('opacity-0'), 10);

    const content = document.createElement('div');
    content.className = 'bg-gray-800 rounded-xl border border-gray-700 w-full max-w-lg shadow-2xl transform scale-95 transition-transform duration-200';
    // Trigger animation
    setTimeout(() => content.classList.remove('scale-95'), 10);

    content.innerHTML = `
        <div class="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 class="font-semibold text-lg">New Message</h3>
            <button id="close-compose" class="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-700">
                <i data-lucide="x" class="w-5 h-5"></i>
            </button>
        </div>
        
        <form id="compose-form" class="p-4 space-y-4">
            <div class="space-y-1">
                <label class="text-xs font-medium text-gray-400 uppercase">Platform</label>
                <div class="flex space-x-2">
                    <label class="cursor-pointer">
                        <input type="radio" name="platform" value="slack" class="peer sr-only" checked>
                        <div class="px-3 py-2 rounded-lg bg-gray-700 border border-transparent peer-checked:bg-purple-500/20 peer-checked:border-purple-500 peer-checked:text-purple-400 text-gray-400 text-sm flex items-center space-x-2 transition-all">
                            <i data-lucide="hash" class="w-4 h-4"></i>
                            <span>Slack</span>
                        </div>
                    </label>
                    <label class="cursor-pointer">
                        <input type="radio" name="platform" value="whatsapp" class="peer sr-only">
                        <div class="px-3 py-2 rounded-lg bg-gray-700 border border-transparent peer-checked:bg-green-500/20 peer-checked:border-green-500 peer-checked:text-green-400 text-gray-400 text-sm flex items-center space-x-2 transition-all">
                            <i data-lucide="message-circle" class="w-4 h-4"></i>
                            <span>WhatsApp</span>
                        </div>
                    </label>
                    <label class="cursor-pointer">
                        <input type="radio" name="platform" value="discord" class="peer sr-only">
                        <div class="px-3 py-2 rounded-lg bg-gray-700 border border-transparent peer-checked:bg-indigo-500/20 peer-checked:border-indigo-500 peer-checked:text-indigo-400 text-gray-400 text-sm flex items-center space-x-2 transition-all">
                            <i data-lucide="gamepad-2" class="w-4 h-4"></i>
                            <span>Discord</span>
                        </div>
                    </label>
                </div>
            </div>

            <div class="space-y-1">
                <label class="text-xs font-medium text-gray-400 uppercase">Recipient</label>
                <input type="text" name="recipient" required placeholder="@username or phone" class="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
            </div>

            <div class="space-y-1">
                <label class="text-xs font-medium text-gray-400 uppercase">Message</label>
                <textarea name="content" required rows="4" placeholder="Type your message..." class="w-full bg-gray-900 border border-gray-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"></textarea>
            </div>

            <div class="flex items-center justify-between pt-2">
                <button type="button" class="text-sm text-gray-400 hover:text-white transition-colors">
                    Save as Draft
                </button>
                <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors">
                    <span>Send Message</span>
                    <i data-lucide="send" class="w-4 h-4"></i>
                </button>
            </div>
        </form>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);
    lucide.createIcons();

    // Event Handlers
    const close = () => {
        modal.classList.add('opacity-0');
        content.classList.remove('scale-95'); // Reset scale
        content.classList.add('scale-90'); // Scale down for exit
        setTimeout(() => modal.remove(), 200);
    };

    modal.querySelector('#close-compose').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });

    modal.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newMessage = {
            id: Date.now().toString(),
            platform: formData.get('platform'),
            sender: 'You', // In a real app, this would be the recipient context or "You -> Recipient"
            content: `To ${formData.get('recipient')}: ${formData.get('content')}`,
            timestamp: new Date().toISOString(),
            isRead: true,
            type: 'dm'
        };

        const currentMessages = getState().messages;
        setState({ messages: [newMessage, ...currentMessages] });

        close();
    });
};
