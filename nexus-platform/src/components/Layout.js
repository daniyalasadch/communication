import { renderInbox } from './Inbox.js';
import { openComposeModal } from './Compose.js';
import { summarizeMessages } from '../services/llm.js';
import { renderLLMPanel } from './LLMPanel.js';
import { getState, setState, subscribe } from '../store.js';
import { renderSettings } from './Settings.js';
import { renderPricing } from './Pricing.js';
import { renderCalendar } from './Calendar.js';

export const renderLayout = () => {
    const container = document.createElement('div');
    container.className = 'flex h-full w-full bg-gray-900 text-gray-100';

    const renderContent = (state) => {
        // Clear existing content
        container.innerHTML = '';

        // Sidebar
        const sidebar = document.createElement('aside');
        sidebar.className = 'w-20 md:w-64 bg-gray-800 border-r border-gray-700 flex flex-col';

        const navItemClass = (page) => `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${state.currentPage === page ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`;

        sidebar.innerHTML = `
            <div class="p-4 flex items-center justify-center md:justify-start space-x-3 border-b border-gray-700 h-16">
                <div class="bg-blue-600 p-2 rounded-lg">
                    <i data-lucide="layers" class="w-6 h-6 text-white"></i>
                </div>
                <span class="font-bold text-xl hidden md:block">Nexus</span>
            </div>
            
            <nav class="flex-1 overflow-y-auto py-4">
                <div class="px-2 mb-6">
                    <button id="compose-btn" class="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl flex items-center justify-center md:justify-start space-x-3 transition-all shadow-lg shadow-blue-900/20 group">
                        <i data-lucide="plus" class="w-6 h-6"></i>
                        <span class="hidden md:block font-semibold">Compose</span>
                    </button>
                </div>
                <ul class="space-y-1 px-2">
                    <li>
                        <a href="#" data-page="inbox" class="${navItemClass('inbox')}">
                            <i data-lucide="inbox" class="w-5 h-5"></i>
                            <span class="hidden md:block">Inbox</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" data-page="calendar" class="${navItemClass('calendar')}">
                            <i data-lucide="calendar" class="w-5 h-5"></i>
                            <span class="hidden md:block">Calendar</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded-lg transition-colors">
                            <i data-lucide="send" class="w-5 h-5"></i>
                            <span class="hidden md:block">Sent</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-3 py-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded-lg transition-colors">
                            <i data-lucide="archive" class="w-5 h-5"></i>
                            <span class="hidden md:block">Archived</span>
                        </a>
                    </li>
                </ul>

                <div class="mt-8 px-4 hidden md:block">
                    <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Platforms</h3>
                    <div class="space-y-2">
                        <div class="flex items-center space-x-2 text-gray-400">
                            <div class="w-2 h-2 rounded-full bg-green-500"></div>
                            <span>WhatsApp</span>
                        </div>
                        <div class="flex items-center space-x-2 text-gray-400">
                            <div class="w-2 h-2 rounded-full bg-purple-500"></div>
                            <span>Slack</span>
                        </div>
                        <div class="flex items-center space-x-2 text-gray-400">
                            <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                            <span>Discord</span>
                        </div>
                    </div>
                </div>
            </nav>

            <div class="p-4 border-t border-gray-700 space-y-2">
                <a href="#" data-page="pricing" class="flex items-center space-x-3 px-2 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700 transition-colors">
                    <i data-lucide="credit-card" class="w-5 h-5"></i>
                    <span class="hidden md:block text-sm">Pricing</span>
                </a>
                <a href="#" data-page="settings" class="flex items-center space-x-3 px-2 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700 transition-colors">
                    <i data-lucide="settings" class="w-5 h-5"></i>
                    <span class="hidden md:block text-sm">Settings</span>
                </a>
                <button class="flex items-center space-x-3 w-full p-2 rounded-lg hover:bg-gray-700 transition-colors mt-2">
                    <img src="https://i.pravatar.cc/150?u=alex" alt="User" class="w-8 h-8 rounded-full">
                    <div class="hidden md:block text-left">
                        <p class="text-sm font-medium text-white">Alex User</p>
                        <p class="text-xs text-gray-400">Online</p>
                    </div>
                </button>
            </div>
        `;

        // Main Content Area
        const main = document.createElement('main');
        main.className = 'flex-1 flex flex-col min-w-0 overflow-hidden';

        // Header (Only show on Inbox for now, or make dynamic)
        const headerTitle = state.currentPage === 'inbox' ? 'Unified Inbox' :
            state.currentPage === 'settings' ? 'Settings' :
                state.currentPage === 'pricing' ? 'Pricing' : 'Calendar';

        const header = document.createElement('header');
        header.className = 'h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 md:px-6';
        header.innerHTML = `
            <h1 class="text-lg font-semibold">${headerTitle}</h1>
            <div class="flex items-center space-x-4">
                ${state.currentPage === 'inbox' ? `
                <button id="summarize-btn" class="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 rounded-lg text-sm font-medium transition-colors">
                    <i data-lucide="sparkles" class="w-4 h-4"></i>
                    <span>Summarize</span>
                </button>
                <button class="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700">
                    <i data-lucide="search" class="w-5 h-5"></i>
                </button>
                ` : ''}
                <button class="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700 relative">
                    <i data-lucide="bell" class="w-5 h-5"></i>
                    <span class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
            </div>
        `;

        // Content Body
        const contentBody = document.createElement('div');
        contentBody.className = 'flex-1 overflow-y-auto p-4 md:p-6';
        contentBody.id = 'main-content';

        // Route Logic
        if (state.currentPage === 'inbox') {
            contentBody.appendChild(renderInbox());
        } else if (state.currentPage === 'settings') {
            contentBody.appendChild(renderSettings());
        } else if (state.currentPage === 'pricing') {
            contentBody.appendChild(renderPricing());
        } else if (state.currentPage === 'calendar') {
            contentBody.appendChild(renderCalendar());
        }

        main.appendChild(header);
        main.appendChild(contentBody);

        container.appendChild(sidebar);
        container.appendChild(main);

        // Re-attach Event Listeners
        setTimeout(() => {
            // Navigation
            container.querySelectorAll('a[data-page]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const page = link.getAttribute('data-page');
                    setState({ currentPage: page });
                });
            });

            // Compose
            const composeBtn = container.querySelector('#compose-btn');
            if (composeBtn) {
                composeBtn.addEventListener('click', openComposeModal);
            }

            // Summarize
            const summarizeBtn = container.querySelector('#summarize-btn');
            if (summarizeBtn) {
                summarizeBtn.addEventListener('click', async () => {
                    const originalText = summarizeBtn.innerHTML;
                    summarizeBtn.innerHTML = `<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div><span>Thinking...</span>`;
                    summarizeBtn.disabled = true;

                    try {
                        const messages = getState().messages;
                        const summary = await summarizeMessages(messages);
                        const panel = renderLLMPanel(summary, () => {
                            // On close
                        });
                        document.body.appendChild(panel);
                        lucide.createIcons();
                    } catch (error) {
                        console.error('Summarization failed', error);
                    } finally {
                        summarizeBtn.innerHTML = originalText;
                        summarizeBtn.disabled = false;
                        lucide.createIcons();
                    }
                });
            }

            lucide.createIcons();
        }, 0);
    };

    // Initial Render
    renderContent(getState());

    // Subscribe to store updates
    subscribe(renderContent);

    return container;
};
