import { setState } from '../store.js';

const MOCK_MESSAGES = [
    {
        id: '1',
        platform: 'slack',
        sender: 'Sarah Engineering',
        content: 'Hey, can we review the PR for the new feature? It is blocking the release.',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
        isRead: false,
        type: 'mention'
    },
    {
        id: '2',
        platform: 'whatsapp',
        sender: 'Mom',
        content: 'Are you coming for dinner tonight?',
        timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
        isRead: false,
        type: 'dm'
    },
    {
        id: '3',
        platform: 'discord',
        sender: 'GamingGroup',
        content: '@Alex raid starts in 1 hour! Be ready.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
        isRead: true,
        type: 'mention'
    },
    {
        id: '4',
        platform: 'gmail',
        sender: 'AWS Billing',
        content: 'Your invoice for October 2025 is available. Total: $12.50',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        isRead: false,
        type: 'email'
    },
    {
        id: '5',
        platform: 'twitter',
        sender: 'TechDaily',
        content: 'Check out the new AI features in the latest release! #tech #ai',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
        isRead: true,
        type: 'dm'
    }
];

export const seedMockData = () => {
    console.log('Seeding mock data...');
    // In a real app, this would fetch from Firestore
    // For now, we just update the store
    setState({ messages: MOCK_MESSAGES });

    // Start Polling Local API
    setInterval(async () => {
        try {
            const response = await fetch('/api/messages');
            if (response.ok) {
                const newMessages = await response.json();
                if (newMessages.length > 0) {
                    // Merge with existing mock messages
                    // In a real app, we'd handle deduplication properly
                    const currentIds = new Set(MOCK_MESSAGES.map(m => m.id));
                    const uniqueNew = newMessages.filter(m => !currentIds.has(m.id));

                    if (uniqueNew.length > 0) {
                        const allMessages = [...uniqueNew, ...MOCK_MESSAGES];
                        setState({ messages: allMessages });
                    }
                }
            }
        } catch (e) {
            // Ignore errors if server isn't running or API fails
            console.log('Polling failed (expected if no backend):', e);
        }
    }, 2000);
};
