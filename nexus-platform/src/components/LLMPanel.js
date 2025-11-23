export const renderLLMPanel = (content, onClose) => {
    const panel = document.createElement('div');
    panel.className = 'fixed inset-y-0 right-0 w-80 bg-gray-800 border-l border-gray-700 shadow-2xl transform transition-transform duration-300 translate-x-full z-40 flex flex-col';

    // Animate in
    requestAnimationFrame(() => {
        panel.classList.remove('translate-x-full');
    });

    panel.innerHTML = `
        <div class="p-4 border-b border-gray-700 flex items-center justify-between bg-gray-800">
            <div class="flex items-center space-x-2 text-blue-400">
                <i data-lucide="sparkles" class="w-5 h-5"></i>
                <h3 class="font-semibold text-white">Gemini Insights</h3>
            </div>
            <button id="close-llm" class="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-700">
                <i data-lucide="x" class="w-5 h-5"></i>
            </button>
        </div>
        <div class="p-4 overflow-y-auto flex-1 prose prose-invert prose-sm">
            ${marked.parse(content)}
        </div>
        <div class="p-4 border-t border-gray-700 bg-gray-800/50">
            <button class="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg text-sm transition-colors">
                Copy to Clipboard
            </button>
        </div>
    `;

    const close = () => {
        panel.classList.add('translate-x-full');
        setTimeout(() => panel.remove(), 300);
        if (onClose) onClose();
    };

    panel.querySelector('#close-llm').addEventListener('click', close);

    return panel;
};
