# Email Professional Rewriter

## Obiettivo

Creare un **servizio web interattivo** che permetta all'utente di inserire un testo grezzo e ottenerne una versione riscritta in formato **email professionale**, con opzioni di personalizzazione per:

- **Tono** (Formale, Semi-formale, Informale)
- **Uso di emoji** (Attivato/Disattivato)
- **Lunghezza** (Breve, Standard, Dettagliata)

---

## Requisiti Tecnici

### Frontend

- **Interfaccia Web** basata su HTML5, CSS3 e JavaScript vanilla (no framework).
- Utilizzo di **Bootstrap 5.3** per lo stile e la responsive design.
- **Input testuale** (textarea) per il testo grezzo.
- **Selettori** per tono, uso emoji e lunghezza.
- **Anteprima in tempo reale** dell'email generata.
- **Pulsanti** per copiare nei clipboard e scaricare come file `.txt` o `.html`.

### Funzionalità

1. **Riscrittura del testo**:
   - Analisi del testo grezzo e formattazione in struttura email (oggetto, saluto, corpo, chiusura, firma).
   - Adattamento del tono in base alla selezione utente.
   - Inserimento condizionale di emoji (es. in tono informale).
   - Regolazione della lunghezza (es. sintesi per "Breve", espansione per "Dettagliata").

2. **Personalizzazione**:
   - **Tono**: 3 opzioni predefinite (Formale, Semi-formale, Informale).
   - **Emoji**: Toggle on/off.
   - **Lunghezza**: 3 opzioni (Breve, Standard, Dettagliata).

3. **Output**:
   - Visualizzazione formattata con stile email (font, margini, allineamento).
   - Copia nei clipboard con un click.
   - Download come file `.txt` o `.html`.

---

## Struttura del Progetto

```
esercizio 1/
├── index.html          # Pagina principale
├── assets/
│   ├── main.css       # Stili personalizzati
│   └── main.js        # Logica dell'applicazione
├── README.md           # Documentazione
└── PLAN.md            # Piano di sviluppo
```

---

## Esempi di Utilizzo

### Input (Testo grezzo)

```
Ciao, mi chiamo Mario. Vorrei informazioni sul corso di programmazione. Grazie.
```

### Output (Tono: Formale, Emoji: Off, Lunghezza: Standard)

```
Oggetto: Richiesta informazioni sul corso

Gentile Team,

Sono interessato/a a ricevere ulteriori informazioni.

Cordiali saluti,
Mario
```

### Output (Tono: Informale, Emoji: On, Lunghezza: Breve)

```
Oggetto: Richiesta informazioni sul corso

Ciao! 👋

Mi servono info. 😊

Grazie! 🙏
Mario
```

---

## Tecnologie Utilizzate

- **HTML5** per la struttura.
- **CSS3 + Bootstrap 5.3** per lo stile.
- **JavaScript Vanilla** per la logica.
- **Clipboard API** per la copia nei clipboard.
- **Blob API** per il download dei file.
