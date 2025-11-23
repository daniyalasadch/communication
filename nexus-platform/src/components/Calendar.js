import { getState, setState, subscribe } from '../store.js';
import { extractEventsFromMessages } from '../services/llm.js';

export const renderCalendar = () => {
    const container = document.createElement('div');
    container.className = 'max-w-6xl mx-auto h-full flex flex-col';

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between mb-6';
    header.innerHTML = `
        <h2 class="text-2xl font-bold text-white">Smart Calendar</h2>
        <button id="scan-events-btn" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors">
            <i data-lucide="sparkles" class="w-4 h-4"></i>
            <span>Scan Inbox for Events</span>
        </button>
    `;
    container.appendChild(header);

    const grid = document.createElement('div');
    grid.className = 'flex-1 bg-gray-800 rounded-xl border border-gray-700 overflow-hidden flex flex-col';
    container.appendChild(grid);

    const renderGrid = (state) => {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();

        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);

        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay(); // 0 = Sunday

        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        let html = `
            <div class="p-4 border-b border-gray-700 flex items-center justify-between bg-gray-800">
                <h3 class="text-lg font-semibold text-white">${monthNames[currentMonth]} ${currentYear}</h3>
                <div class="flex space-x-2">
                    <button class="p-1 hover:bg-gray-700 rounded"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>
                    <button class="p-1 hover:bg-gray-700 rounded"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>
                </div>
            </div>
            <div class="grid grid-cols-7 bg-gray-700 border-b border-gray-700">
                ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day =>
            `<div class="p-2 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">${day}</div>`
        ).join('')}
            </div>
            <div class="grid grid-cols-7 flex-1 auto-rows-fr bg-gray-800">
        `;

        // Empty cells for previous month
        for (let i = 0; i < startingDay; i++) {
            html += `<div class="border-b border-r border-gray-700/50 min-h-[100px] bg-gray-800/50"></div>`;
        }

        // Days
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isToday = day === today.getDate();

            // Find events for this day
            const dayEvents = state.events.filter(e => e.date === dateStr);

            html += `
                <div class="border-b border-r border-gray-700/50 min-h-[100px] p-2 hover:bg-gray-700/20 transition-colors relative group">
                    <span class="text-sm font-medium ${isToday ? 'bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : 'text-gray-400'}">${day}</span>
                    
                    <div class="mt-2 space-y-1">
                        ${dayEvents.map(event => `
                            <div class="text-xs p-1.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 truncate cursor-pointer hover:bg-blue-500/30 transition-colors" title="${event.title} (${event.platform})">
                                ${event.time} ${event.title}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        html += `</div>`;
        grid.innerHTML = html;
        lucide.createIcons();
    };

    renderGrid(getState());

    // Event Listener for Scan
    const scanBtn = container.querySelector('#scan-events-btn');
    scanBtn.addEventListener('click', async () => {
        const originalText = scanBtn.innerHTML;
        scanBtn.innerHTML = `<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div><span>Scanning...</span>`;
        scanBtn.disabled = true;

        try {
            const messages = getState().messages;
            const newEvents = await extractEventsFromMessages(messages);
            setState({ events: newEvents });
        } catch (error) {
            console.error('Event extraction failed', error);
        } finally {
            scanBtn.innerHTML = originalText;
            scanBtn.disabled = false;
            lucide.createIcons();
        }
    });

    subscribe(renderGrid);

    return container;
};
