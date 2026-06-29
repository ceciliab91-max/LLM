// Helper DOM
const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

// Configurazione API Mistral
const MISTRAL_API_KEY = ""; //inserisci la tua API key
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';
const DEFAULT_MODEL = 'mistral-medium-latest';

// Elementi DOM
const chatForm = $one('#chat-form');
const userInput = $one('#user-input');
const messagesContainer = $one('#messages');
const themeToggle = $one('#theme-toggle');
const loadingIndicator = $one('#loading-indicator');
const errorMessage = $one('#error-message');

// Stato dell'applicazione
let conversationHistory = [];

// Inizializzazione
const init = () => {
    loadTheme();
    setupEventListeners();
    renderInitialMessage();
};

// Carica il tema salvato in localStorage
const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-theme', savedTheme === 'dark');
    updateThemeButton(savedTheme);
};

// Aggiorna l'icona del pulsante del tema
const updateThemeButton = (theme) => {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
};

// Cambia tema
const toggleTheme = () => {
    const isDark = document.body.classList.toggle('dark-theme');
    const newTheme = isDark ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
};

// Renderizza il messaggio iniziale
const renderInitialMessage = () => {
    const welcomeMessage = {
        role: 'assistant',
        content: 'Ciao! Sono il tuo chatbot Mistral AI. Inizia una conversazione scrivendo un messaggio.'
    };
    renderMessage(welcomeMessage);
};

// Renderizza un messaggio nella chat
const renderMessage = (message) => {
    const messageElement = document.createElement('div');

    if (message.role === 'user') {
        messageElement.className = 'd-flex justify-content-end';
        messageElement.innerHTML = `
            <div class="bg-primary text-white p-3 rounded-3" style="max-width: 80%;">
                <p class="m-0">${escapeHtml(message.content)}</p>
            </div>
        `;
    } else {
        messageElement.className = 'd-flex justify-content-start';
        messageElement.innerHTML = `
            <div class="bg-light p-3 rounded-3" style="max-width: 80%;">
                <p class="m-0">${escapeHtml(message.content)}</p>
            </div>
        `;
    }

    messagesContainer.appendChild(messageElement);
    scrollToBottom();
};

// Scorri verso il basso della chat
const scrollToBottom = () => {
    messagesContainer.parentElement.scrollTop = messagesContainer.parentElement.scrollHeight;
};

// Sanitizza l'HTML per prevenire XSS
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

// Mostra/nascondi l'indicatore di caricamento
const setLoading = (isLoading) => {
    loadingIndicator.classList.toggle('d-none', !isLoading);
};

// Mostra un messaggio di errore
const showError = (message) => {
    errorMessage.textContent = message;
    errorMessage.classList.remove('d-none');

    // Nascondi dopo 5 secondi
    setTimeout(() => {
        errorMessage.classList.add('d-none');
    }, 5000);
};

// Invia messaggio all'API di Mistral
const sendMessageToMistral = async (userMessage) => {
    setLoading(true);

    try {
        if (!MISTRAL_API_KEY) {
            throw new Error('Chiave API non configurata. Aggiungi la tua chiave API nel file main.js');
        }

        // Aggiungi il messaggio utente alla storia della conversazione
        conversationHistory.push({ role: 'user', content: userMessage });

        const response = await fetch(MISTRAL_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${MISTRAL_API_KEY}`
            },
            body: JSON.stringify({
                model: DEFAULT_MODEL,
                messages: conversationHistory,
                temperature: 0.7,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Errore nella risposta dell\'API');
        }

        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;

        // Aggiungi la risposta alla storia
        conversationHistory.push({ role: 'assistant', content: assistantMessage });

        return assistantMessage;

    } catch (error) {
        console.error('Errore:', error);
        throw error;
    } finally {
        setLoading(false);
    }
};

// Gestisce l'invio del messaggio
const handleSendMessage = async (e) => {
    e.preventDefault();

    const message = userInput.value.trim();
    if (!message) return;

    // Renderizza il messaggio utente
    renderMessage({ role: 'user', content: message });
    userInput.value = '';
    userInput.focus();

    try {
        // Invia a Mistral e ottieni la risposta
        const response = await sendMessageToMistral(message);

        // Renderizza la risposta
        renderMessage({ role: 'assistant', content: response });

    } catch (error) {
        showError(error.message || 'Si è verificato un errore. Riprova.');

        // Renderizza un messaggio di errore nell'assistente
        renderMessage({
            role: 'assistant',
            content: 'Mi dispiace, si è verificato un errore nel processare la tua richiesta. Riprova tra poco.'
        });
    }
};

// Configura gli event listener
const setupEventListeners = () => {
    // Invio form
    chatForm.addEventListener('submit', handleSendMessage);

    // Toggle tema
    themeToggle.addEventListener('click', toggleTheme);

    // Invio con Enter (già gestito dal form)
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            chatForm.dispatchEvent(new Event('submit'));
        }
    });
};

// Avvia l'applicazione quando il DOM è caricato
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
