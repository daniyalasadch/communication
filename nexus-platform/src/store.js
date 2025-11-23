// Simple Pub/Sub Store

const state = {
    messages: [],
    filter: {
        platform: 'all',
        type: 'all',
        search: ''
    },
    currentPage: 'inbox', // 'inbox', 'settings', 'pricing', 'calendar'
    events: [],
    user: {
        name: 'Alex User',
        avatar: 'https://i.pravatar.cc/150?u=alex'
    }
};

const listeners = new Set();

export const initStore = () => {
    // Initial setup if needed
};

export const getState = () => state;

export const setState = (newState) => {
    Object.assign(state, newState);
    notify();
};

export const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

const notify = () => {
    listeners.forEach(listener => listener(state));
};
