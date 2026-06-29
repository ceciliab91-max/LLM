const $one = document.querySelector.bind(document);
const $all = document.querySelectorAll.bind(document);

// Funzione principale per generare l'email
const generaEmail = () => {
    const rawText = $one('#rawText').value.trim();
    const tone = $one('#toneSelect').value;
    const length = $one('#lengthSelect').value;
    const emoji = $one('#emojiSelect').value;

    if (!rawText) {
        $one('#outputEmail').value = '';
        return;
    }

    // Feedback visivo - mostra loading
    const originalGenerateText = $one('#generateBtn').textContent;
    $one('#generateBtn').textContent = 'Generando...';
    $one('#generateBtn').disabled = true;

    // Simula un breve ritardo per mostrare il feedback
    setTimeout(() => {
        const email = creaEmail(rawText, tone, length, emoji);
        $one('#outputEmail').value = email;
        $one('#generateBtn').textContent = originalGenerateText;
        $one('#generateBtn').disabled = false;
    }, 300);
};

// Funzione per creare l'email formattata
const creaEmail = (testo, tono, lunghezza, emoji) => {
    // Correzione base del testo
    const testoCorretto = correggiTesto(testo);

    // Generazione parti dell'email
    const apertura = generaApertura(tono);
    const corpo = generaCorpo(testoCorretto, tono, lunghezza);
    const chiusura = generaChiusura(tono);

    // Combina tutto
    let email = `${apertura}\n\n${corpo}\n\n${chiusura}`;

    // Aggiungi emoji se richiesto
    if (emoji === 'si') {
        email = aggiungiEmoji(email, tono);
    } else if (emoji === 'necessarie') {
        email = aggiungiEmojiSeNecessario(email, tono);
    }

    return email;
};

// Funzione di correzione base del testo
const correggiTesto = (testo) => {
    // Sostituisci doppi spazi con uno solo
    let corretto = testo.replace(/\s+/g, ' ');
    
    // Capitalizza la prima lettera
    corretto = corretto.charAt(0).toUpperCase() + corretto.slice(1);
    
    // Rimuovi spazi prima della punteggiatura
    corretto = corretto.replace(/\s+([,.!?:;])/g, '$1');
    
    // Aggiungi spazio dopo la punteggiatura se manca
    corretto = corretto.replace(/([,.!?:;])([^\s])/g, '$1 $2');
    
    // Sostituisci "x" con "per" (es. "x favore" -> "per favore")
    corretto = corretto.replace(/\bx\b/g, 'per');
    
    // Sostituisci "cmq" con "comunque"
    corretto = corretto.replace(/\bcmq\b/gi, 'comunque');
    
    // Sostituisci "nn" con "non"
    corretto = corretto.replace(/\bnn\b/gi, 'non');
    
    // Sostituisci "ke" con "che"
    corretto = corretto.replace(/\bke\b/gi, 'che');
    
    // Sostituisci "xke" con "perché"
    corretto = corretto.replace(/\bxke\b/gi, 'perché');
    
    return corretto.trim();
};

// Funzione per generare l'apertura
const generaApertura = (tono) => {
    switch (tono) {
        case 'formale':
            return 'Gentile [Nome],';
        case 'cordiale':
            return 'Caro/Cara [Nome],';
        case 'fermo-sollecito':
            return 'Gentile [Nome],';
        case 'interno':
            return 'Ciao a tutti,';
        default:
            return 'Gentile [Nome],';
    }
};

// Funzione per generare il corpo
const generaCorpo = (testo, tono, lunghezza) => {
    let corpo = testo;

    // Applica modifiche basate sulla lunghezza
    switch (lunghezza) {
        case 'breve':
            // Rendi più diretto
            corpo = testo.replace(/\bse possibile\b/gi, '');
            corpo = testo.replace(/\bvi prego di\b/gi, 'provvedete a');
            break;
        case 'media':
            // Lascia il testo così com'è
            break;
        case 'dettagliata':
            // Aggiungi dettagli se necessario
            if (!corpo.includes('Vi informo che') && !corpo.includes('Le comunico che')) {
                corpo = `Vi informo che ${corpo}`;
            }
            break;
    }

    // Applica modifiche basate sul tono
    switch (tono) {
        case 'formale':
            corpo = corpo.replace(/\btu\b/gi, 'Lei');
            corpo = corpo.replace(/\bvoi\b/gi, 'Lei');
            break;
        case 'cordiale':
            // Mantieni informale ma rispettoso
            break;
        case 'fermo-sollecito':
            corpo = corpo.replace(/\bvi prego di\b/gi, 'Vi invitiamo a provvedere con urgenza a');
            corpo = corpo.replace(/\bgrazie\b/gi, 'Rimango in attesa');
            break;
        case 'interno':
            // Mantieni informale
            break;
    }

    return corpo;
};

// Funzione per generare la chiusura
const generaChiusura = (tono) => {
    switch (tono) {
        case 'formale':
            return 'Cordiali saluti,\n[Nome]\n[Ruolo]\n[Nome Azienda]';
        case 'cordiale':
            return 'Un cordiale saluto,\n[Nome]';
        case 'fermo-sollecito':
            return 'In attesa di un Suo riscontro urgente,\nCordiali saluti,\n[Nome]\n[Ruolo]\n[Nome Azienda]';
        case 'interno':
            return 'Grazie per la collaborazione,\n[Nome]';
        default:
            return 'Cordiali saluti,\n[Nome]';
    }
};

// Funzione per aggiungere emoji
const aggiungiEmoji = (email, tono) => {
    // Non aggiungere emoji per tono formale o fermo/sollecito
    if (tono === 'formale' || tono === 'fermo-sollecito') {
        return email;
    }
    
    // Aggiungi emoji all'apertura
    if (tono === 'cordiale') {
        email = email.replace(/^(Caro\/Cara \[Nome\],)/, '👋 $1');
    } else if (tono === 'interno') {
        email = email.replace(/^(Ciao a tutti,)/, '👋 $1');
    }
    
    // Aggiungi emoji alla chiusura
    if (tono === 'cordiale') {
        email = email.replace(/^(Un cordiale saluto,)/, 'Grazie! 😊\n$1');
    } else if (tono === 'interno') {
        email = email.replace(/^(Grazie per la collaborazione,)/, 'Grazie mille! 🙏\n$1');
    }
    
    return email;
};

// Funzione per aggiungere emoji solo se necessarie
const aggiungiEmojiSeNecessario = (email, tono) => {
    // Per tono formale o fermo/sollecito, non aggiungere mai emoji
    if (tono === 'formale' || tono === 'fermo-sollecito') {
        return email;
    }
    
    // Aggiungi emoji solo se il tono è cordiale o interno
    // e se l'email contiene parole chiave positive
    const parolePositive = ['grazie', 'ringrazio', 'perfetto', 'ottimo', 'bene', 'complimenti'];
    const emailLower = email.toLowerCase();
    
    const haParolePositive = parolePositive.some(parola => emailLower.includes(parola));
    
    if (haParolePositive) {
        return aggiungiEmoji(email, tono);
    }
    
    return email;
};

// Funzione per copiare negli appunti
const copiaNegliAppunti = async () => {
    const outputText = $one('#outputEmail').value;
    if (!outputText) return;

    try {
        await navigator.clipboard.writeText(outputText);
        // Mostra feedback visivo
        const originalText = $one('#copyBtn').textContent;
        $one('#copyBtn').textContent = 'Copiato!';
        setTimeout(() => {
            $one('#copyBtn').textContent = originalText;
        }, 2000);
    } catch (err) {
        console.error('Errore nel copiare: ', err);
    }
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    $one('#generateBtn').addEventListener('click', generaEmail);
    $one('#copyBtn').addEventListener('click', copiaNegliAppunti);
});
