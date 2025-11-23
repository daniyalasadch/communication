export const renderPricing = () => {
    const container = document.createElement('div');
    container.className = 'max-w-5xl mx-auto space-y-12 py-8';

    container.innerHTML = `
        <div class="text-center space-y-4">
            <h2 class="text-3xl font-bold text-white">Choose Your Plan</h2>
            <p class="text-gray-400 max-w-xl mx-auto">Connect all your communication channels in one place. Upgrade for business tools and unlimited history.</p>
        </div>
    `;

    const tiers = document.createElement('div');
    tiers.className = 'grid md:grid-cols-2 gap-8 px-4';

    // Free Tier
    tiers.innerHTML += `
        <div class="bg-gray-800 rounded-2xl p-8 border border-gray-700 flex flex-col">
            <div class="mb-6">
                <h3 class="text-xl font-semibold text-white mb-2">Personal</h3>
                <div class="flex items-baseline space-x-1">
                    <span class="text-4xl font-bold text-white">$0</span>
                    <span class="text-gray-400">/month</span>
                </div>
                <p class="text-gray-400 text-sm mt-4">Perfect for managing your social life.</p>
            </div>
            
            <ul class="space-y-4 mb-8 flex-1">
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-green-500"></i>
                    <span>WhatsApp Integration</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-green-500"></i>
                    <span>Discord DMs & Mentions</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-green-500"></i>
                    <span>Twitter / X DMs</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-green-500"></i>
                    <span>Instagram DMs</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-green-500"></i>
                    <span>Facebook Messenger</span>
                </li>
            </ul>

            <button class="w-full py-3 rounded-xl border border-gray-600 text-white font-medium hover:bg-gray-700 transition-colors">
                Current Plan
            </button>
        </div>
    `;

    // Business Tier
    tiers.innerHTML += `
        <div class="bg-gray-800 rounded-2xl p-8 border-2 border-blue-500 relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-blue-900/20">
            <div class="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-wider">
                Recommended
            </div>
            <div class="mb-6">
                <h3 class="text-xl font-semibold text-white mb-2">Business</h3>
                <div class="flex items-baseline space-x-1">
                    <span class="text-4xl font-bold text-white">$12</span>
                    <span class="text-gray-400">/month</span>
                </div>
                <p class="text-gray-400 text-sm mt-4">For power users and professionals.</p>
            </div>
            
            <ul class="space-y-4 mb-8 flex-1">
                <li class="flex items-center space-x-3 text-white font-medium">
                    <div class="bg-blue-500/20 p-1 rounded-full">
                        <i data-lucide="check" class="w-4 h-4 text-blue-400"></i>
                    </div>
                    <span>Everything in Personal</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-blue-500"></i>
                    <span>Slack Workspaces</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-blue-500"></i>
                    <span>Gmail / Outlook Integration</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-blue-500"></i>
                    <span>Microsoft Teams</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-blue-500"></i>
                    <span>AI Summarization (Unlimited)</span>
                </li>
                <li class="flex items-center space-x-3 text-gray-300">
                    <i data-lucide="check" class="w-5 h-5 text-blue-500"></i>
                    <span>Priority Support</span>
                </li>
            </ul>

            <button class="w-full py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/25">
                Upgrade to Business
            </button>
        </div>
    `;

    container.appendChild(tiers);
    return container;
};
