const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

// Oggetto globale per memorizzare l'email generata
let currentEmail = '';

// Estrae il nome del mittente dal testo
const extractName = (text) => {
    // Pattern per trovare nomi dopo "mi chiamo", "son", "sono", "chiamo"
    const patterns = [
        /mi chiamo\s+([A-Z][a-zA-Z]+)/i,
        /son\s+([A-Z][a-zA-Z]+)/i,
        /sono\s+([A-Z][a-zA-Z]+)/i,
        /chiamo\s+([A-Z][a-zA-Z]+)/i,
        /^([A-Z][a-zA-Z]+)/i  // Primo nome all'inizio del testo
    ];
    
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            return match[1];
        }
    }
    return 'Utente';
};

// Genera l'oggetto dell'email dal testo
const extractSubject = (text) => {
    const lowerText = text.toLowerCase();
    
    // Mappa parole chiave a soggetti predefiniti
    if (lowerText.includes('informazioni') || lowerText.includes('info')) {
        if (lowerText.includes('corso')) return 'Richiesta informazioni sul corso';
        if (lowerText.includes('prodotto')) return 'Richiesta informazioni sul prodotto';
        if (lowerText.includes('servizio')) return 'Richiesta informazioni sul servizio';
        if (lowerText.includes('preventivo')) return 'Richiesta preventivo';
        return 'Richiesta informazioni';
    }
    if (lowerText.includes('corso')) return 'Iscizione al corso';
    if (lowerText.includes('appuntamento')) return 'Conferma appuntamento';
    if (lowerText.includes('riunione')) return 'Conferma riunione';
    if (lowerText.includes('domanda')) return 'Domanda';
    if (lowerText.includes('richiesta')) return 'Richiesta';
    if (lowerText.includes('proposta')) return 'Proposta commerciale';
    if (lowerText.includes('offerta')) return 'Richiesta offerta';
    if (lowerText.includes('conferma')) return 'Conferma';
    if (lowerText.includes('disdetta')) return 'Disdetta';
    if (lowerText.includes('pagamento')) return 'Informazioni pagamento';
    if (lowerText.includes('fattura')) return 'Richiesta fattura';
    
    return 'Email professionale';
};

// Genera il saluto in base al tono e all'uso di emoji
const generateGreeting = (tone, emoji) => {
    const greetings = {
        formal: 'Gentile Team',
        'semi-formal': 'Buongiorno',
        informal: emoji ? 'Ciao! 👋' : 'Ciao!'
    };
    return greetings[tone] || greetings['semi-formal'];
};

// Genera la chiusura in base al tono e all'uso di emoji
const generateClosing = (tone, emoji) => {
    const closings = {
        formal: 'Cordiali saluti',
        'semi-formal': 'Saluti',
        informal: emoji ? 'Grazie! 🙏' : 'Grazie!'
    };
    return closings[tone] || closings['semi-formal'];
};

// Genera la firma in base al nome e al tono
const generateSignature = (name, tone) => {
    if (tone === 'formal') {
        return `${name}`;
    } else if (tone === 'semi-formal') {
        return `${name}`;
    } else {
        return name;
    }
};

// Riscrive il corpo del messaggio in base al tono e alla lunghezza
const generateBody = (text, tone, length, emoji) => {
    const lowerText = text.toLowerCase();
    
    // Determina il contesto in base alle parole chiave
    if (lowerText.includes('informazioni') || lowerText.includes('info')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei ricevere le informazioni richieste.' :
                   length === 'detailed' ? 'Desidererei ricevere dettagliate informazioni. Sarei grato/a per un Suo riscontro tempestivo.' :
                   'Sono interessato/a a ricevere ulteriori informazioni.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei informazioni.' :
                   length === 'detailed' ? 'Vorrei sapere di più su questo argomento.' :
                   'Sono interessato a questo argomento.';
        } else {
            return length === 'short' ? 'Mi servono info.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per chiederti info. Fammi sapere!' + (emoji ? ' 😊' : '') :
                   'Ho bisogno di info.' + (emoji ? ' 😊' : '');
        }
    } else if (lowerText.includes('corso')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei iscrivermi al corso.' :
                   length === 'detailed' ? 'Desidererei ricevere informazioni dettagliate sul corso. Sarei grato/a per qualsiasi dettaglio aggiuntivo.' :
                   'Sono interessato/a al corso.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei informazioni sul corso.' :
                   length === 'detailed' ? 'Vorrei sapere di più sul corso. Potresti inviarmi il programma?' :
                   'Sono interessato al corso.';
        } else {
            return length === 'short' ? 'Voglio fare il corso.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per il corso. Fammi sapere come iscrivermi!' + (emoji ? ' 😊' : '') :
                   'Mi interessa il corso.' + (emoji ? ' 😊' : '');
        }
    } else if (lowerText.includes('appuntamento')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei confermare un appuntamento.' :
                   length === 'detailed' ? 'Desidererei confermare un appuntamento per discutere i dettagli. La ringrazio per la disponibilità.' :
                   'Sono interessato/a a confermare un appuntamento.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei confermare l\'appuntamento.' :
                   length === 'detailed' ? 'Vorrei confermare l\'appuntamento. Potresti indicarmi orari disponibili?' :
                   'Sono interessato a confermare l\'appuntamento.';
        } else {
            return length === 'short' ? 'Confermo l\'appuntamento.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per confermare l\'appuntamento. Fammi sapere se va bene!' + (emoji ? ' 😊' : '') :
                   'Confermo!' + (emoji ? ' 😊' : '');
        }
    } else if (lowerText.includes('riunione')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei confermare la riunione.' :
                   length === 'detailed' ? 'Desidererei confermare la riunione per coordinarci al meglio. Resto in attesa di conferma.' :
                   'Sono interessato/a alla riunione.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei confermare la riunione.' :
                   length === 'detailed' ? 'Vorrei confermare la riunione. Potresti inviarmi l\'agenda?' :
                   'Sono interessato alla riunione.';
        } else {
            return length === 'short' ? 'Confermo la riunione.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per confermare la riunione. Fammi sapere!' + (emoji ? ' 😊' : '') :
                   'Confermo!' + (emoji ? ' 😊' : '');
        }
    } else if (lowerText.includes('domanda')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei porre una domanda.' :
                   length === 'detailed' ? 'Desidererei porre una domanda riguardo al servizio offerto. Resto in attesa di risposta.' :
                   'Ho una domanda.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei fare una domanda.' :
                   length === 'detailed' ? 'Vorrei fare una domanda. Potresti aiutarmi?' :
                   'Ho una domanda.';
        } else {
            return length === 'short' ? 'Ho una domanda.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per farti una domanda. Fammi sapere!' + (emoji ? ' 😊' : '') :
                   'Dimmi una cosa...' + (emoji ? ' 😊' : '');
        }
    } else if (lowerText.includes('richiesta')) {
        if (tone === 'formal') {
            return length === 'short' ? 'Desidererei fare una richiesta.' :
                   length === 'detailed' ? 'Desidererei fare una richiesta formale. Sarei grato/a per un riscontro positivo.' :
                   'Ho una richiesta da fare.';
        } else if (tone === 'semi-formal') {
            return length === 'short' ? 'Vorrei fare una richiesta.' :
                   length === 'detailed' ? 'Vorrei fare una richiesta. Potresti considerarla?' :
                   'Ho una richiesta.';
        } else {
            return length === 'short' ? 'Ho una richiesta.' + (emoji ? ' 😊' : '') :
                   length === 'detailed' ? 'Ti scrivo per farti una richiesta. Fammi sapere!' + (emoji ? ' 😊' : '') :
                   'Ti chiedo un favore...' + (emoji ? ' 😊' : '');
        }
    }
    
    // Default generico
    if (tone === 'formal') {
        return length === 'short' ? 'La contatto per una comunicazione.' :
               length === 'detailed' ? 'Desidererei portarle alla Sua attenzione una comunicazione. Resto in attesa di risposta.' :
               'La contatto per una questioni.';
    } else if (tone === 'semi-formal') {
        return length === 'short' ? 'Ti scrivo per una comunicazione.' :
               length === 'detailed' ? 'Vorrei comunicarle qualcosa. Potresti rispondere?' :
               'Ti scrivo.';
    } else {
        return length === 'short' ? 'Ti scrivo.' + (emoji ? ' 😊' : '') :
               length === 'detailed' ? 'Ciao, ti scrivo per dirti una cosa!' + (emoji ? ' 😊' : '') :
               'Ciao!' + (emoji ? ' 😊' : '');
    }
};

// Funzione principale per generare l'email
const generateEmail = () => {
    // Estrai i valori dall'interfaccia
    const rawText = $one('#rawText').value.trim();
    const tone = $one('#toneSelect').value;
    const length = $one('#lengthSelect').value;
    const useEmoji = $one('#emojiToggle').checked;
    
    // Se il testo è vuoto, mostra un messaggio
    if (!rawText) {
        $one('#emailPreview').innerHTML = '<p class="text-muted">Inserisci un testo per generare l\'email.</p>';
        currentEmail = '';
        return;
    }
    
    // Estrai le componenti
    const subject = extractSubject(rawText);
    const name = extractName(rawText);
    const greeting = generateGreeting(tone, useEmoji);
    const body = generateBody(rawText, tone, length, useEmoji);
    const closing = generateClosing(tone, useEmoji);
    const signature = generateSignature(name, tone);
    
    // Costruisci l'email formattata
    const emailHtml = `
        <div class="subject">Oggetto: ${subject}</div>
        <p>${greeting},</p>
        <p>${body}</p>
        <p>${closing}</p>
        <div class="signature">${signature}</div>
    `;
    
    // Visualizza l'anteprima
    $one('#emailPreview').innerHTML = emailHtml;
    
    // Memorizza l'email generata (senza HTML)
    const emailText = `Oggetto: ${subject}\n\n${greeting},\n\n${body}\n\n${closing}\n\n${signature}`;
    currentEmail = emailText;
};

// Copia l'email nei clipboard
const copyToClipboard = async () => {
    if (!currentEmail) {
        showToast('Nessuna email generata', 'bg-warning');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(currentEmail);
        showToast('Email copiata nei clipboard!', 'bg-success');
    } catch (err) {
        // Fallback per browser vecchi
        const textarea = document.createElement('textarea');
        textarea.value = currentEmail;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast('Email copiata nei clipboard!', 'bg-success');
    }
};

// Scarica l'email come file TXT
const downloadAsTxt = () => {
    if (!currentEmail) {
        showToast('Nessuna email generata', 'bg-warning');
        return;
    }
    
    const blob = new Blob([currentEmail], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email_professionale.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('File TXT scaricato!', 'bg-success');
};

// Scarica l'email come file HTML
const downloadAsHtml = () => {
    if (!currentEmail) {
        showToast('Nessuna email generata', 'bg-warning');
        return;
    }
    
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Email Professionale</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; padding: 20px; }
                .subject { font-weight: bold; color: #0d6efd; margin-bottom: 10px; }
                .signature { text-align: right; font-style: italic; color: #6c757d; margin-top: 20px; }
            </style>
        </head>
        <body>
            ${$one('#emailPreview').innerHTML}
        </body>
        </html>
    `;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email_professionale.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('File HTML scaricato!', 'bg-success');
};

// Mostra un toast Bootstrap per il feedback
const showToast = (message, bgClass) => {
    // Rimuovi eventuali toast esistenti
    const existingToast = $one('.toast-container');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Crea il container per il toast
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '11';
    
    // Crea il toast
    const toast = document.createElement('div');
    toast.className = `toast ${bgClass} text-white`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');
    toast.innerHTML = `
        <div class="toast-header">
            <strong class="me-auto">Email Rewriter</strong>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Chiudi"></button>
        </div>
        <div class="toast-body">
            ${message}
        </div>
    `;
    
    toastContainer.appendChild(toast);
    document.body.appendChild(toastContainer);
    
    // Inizializza il toast Bootstrap
    const bsToast = new bootstrap.Toast(toast, { autohide: true, delay: 3000 });
    bsToast.show();
    
    // Rimuovi il toast dopo la chiusura
    toast.addEventListener('hidden.bs.toast', () => {
        toastContainer.remove();
    });
};

// Aggiungi event listener per i pulsanti
document.addEventListener('DOMContentLoaded', () => {
    // Genera email
    $one('#generateBtn').addEventListener('click', generateEmail);
    
    // Copia nei clipboard
    $one('#copyBtn').addEventListener('click', copyToClipboard);
    
    // Scarica come TXT
    $one('#downloadTxtBtn').addEventListener('click', downloadAsTxt);
    
    // Scarica come HTML
    $one('#downloadHtmlBtn').addEventListener('click', downloadAsHtml);
    
    // Genera automaticamente al cambio delle opzioni (opzionale)
    $one('#toneSelect').addEventListener('change', generateEmail);
    $one('#lengthSelect').addEventListener('change', generateEmail);
    $one('#emojiToggle').addEventListener('change', generateEmail);
});
