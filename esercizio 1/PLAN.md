# Piano di Sviluppo - Email Professional Rewriter

## Milestone 1: Scaffolding del Progetto

- [x] Creare la struttura delle cartelle (`assets/`)
- [x] Creare il file `index.html` con la struttura base HTML5
- [x] Includere Bootstrap 5.3 CSS e JS in `index.html`
- [x] Creare il file `assets/main.css` con placeholder per gli stili
- [x] Creare il file `assets/main.js` con gli helper DOM (`$one`, `$all`)

## Milestone 2: Interfaccia Utente

- [x] Aggiungere il title e la struttura base della pagina in `index.html`
- [x] Creare il container principale con classe Bootstrap `container`
- [x] Aggiungere il titolo dell'applicazione (`h1`)
- [x] Implementare la section per l'input del testo grezzo:
  - [x] Textarea con id `rawText` e classe `form-control`
  - [x] Label descrittiva
  - [x] Placeholder "Inserisci qui il tuo testo grezzo..."
- [x] Implementare la section per le opzioni di personalizzazione:
  - [x] Selettore per il tono (`select` con id `toneSelect`)
    - [x] Opzioni: Formale, Semi-formale, Informale
  - [x] Toggle per l'uso di emoji (`div` con classe `form-check form-switch` e id `emojiToggle`)
  - [x] Selettore per la lunghezza (`select` con id `lengthSelect`)
    - [x] Opzioni: Breve, Standard, Dettagliata
- [x] Implementare la section per l'anteprima:
  - [x] Container con id `previewContainer`
  - [x] Titolo "Anteprima Email"
  - [x] Elemento `div` con id `emailPreview` per visualizzare il risultato
- [x] Implementare la section per le azioni:
  - [x] Pulsante "Genera Email" con id `generateBtn` e classe `btn btn-primary`
  - [x] Pulsante "Copia nei Clipboard" con id `copyBtn` e classe `btn btn-secondary`
  - [x] Pulsante "Scarica come TXT" con id `downloadTxtBtn` e classe `btn btn-outline-success`
  - [x] Pulsante "Scarica come HTML" con id `downloadHtmlBtn` e classe `btn btn-outline-success`

## Milestone 3: Stili Personalizzati

- [x] Aggiungere stili per il container principale (margini, padding)
- [x] Aggiungere stili per la textarea (`min-height: 200px`)
- [x] Aggiungere stili per l'anteprima:
  - [x] Border, padding e background chiaro per `emailPreview`
  - [x] Stile per l'oggetto (grassetto, colore primario)
  - [x] Stile per il corpo del messaggio (font e spaziatura)
  - [x] Stile per la firma (allineamento a destra, colore secondario)
- [x] Aggiungere stili per i pulsanti (margini, spaziatura)
- [x] Aggiungere stili per il toggle emoji (allineamento)

## Milestone 4: Logica di Riscrittura

- [x] Implementare la funzione `generateEmail()` in `main.js`
- [x] Estrarre il testo grezzo da `#rawText`
- [x] Estrare le opzioni selezionate (tono, emoji, lunghezza)
- [x] Implementare la funzione `extractSubject(text)` per generare l'oggetto
- [x] Implementare la funzione `extractName(text)` per estrarre il nome del mittente
- [x] Implementare la funzione `generateBody(text, tone, length)` per riscrivere il corpo
- [x] Implementare la funzione `generateGreeting(tone, emoji)` per generare il saluto
- [x] Implementare la funzione `generateClosing(tone, emoji)` per generare la chiusura
- [x] Implementare la funzione `generateSignature(name, tone)` per generare la firma
- [x] Combinare tutti gli elementi in un'unica stringa formattata
- [x] Visualizzare il risultato in `#emailPreview`

## Milestone 5: Funzionalità Aggiuntive

- [x] Implementare la funzione `copyToClipboard()` per copiare il testo
- [x] Implementare la funzione `downloadAsTxt()` per scaricare come file `.txt`
- [x] Implementare la funzione `downloadAsHtml()` per scaricare come file `.html`
- [x] Aggiungere event listener per il pulsante "Genera Email"
- [x] Aggiungere event listener per il pulsante "Copia nei Clipboard"
- [x] Aggiungere event listener per i pulsanti "Scarica come TXT/HTML"
- [x] Aggiungere feedback visivo (es. toast Bootstrap) per le azioni completate

## Milestone 6: Test e Validazione

- [x] Testare la generazione dell'email con testo breve e lungo
- [x] Testare tutte le combinazioni di tono, emoji e lunghezza
- [x] Testare la copia nei clipboard
- [x] Testare il download dei file (.txt e .html)
- [x] Validare la responsive design su mobile e desktop
- [x] Corregere eventuali bug riscontrati

## Milestone 7: Ottimizzazioni Finali

- [x] Ottimizzare il codice JavaScript (evitare ridondanze)
- [x] Aggiungere commenti chiari nel codice
- [x] Verificare la formattazione (indentazione a 4 spazi)
- [x] Assicurarsi che tutti gli helper DOM (`$one`, `$all`) siano usati correttamente

# Changelog Giornaliero

## 2025-06-25

- Creato file `README.md` con obiettivi, requisiti e esempi del progetto
- Creato file `PLAN.md` con milestone e task dettagliati
- Creata struttura del progetto con cartella `assets/`
- Creato file `index.html` con struttura base HTML5 e inclusioni Bootstrap
- Creato file `assets/main.css` con placeholder per gli stili
- Creato file `assets/main.js` con helper DOM (`$one`, `$all`)
- Implementata interfaccia utente completa in `index.html`:
  - Sezione input testo grezzo
  - Sezione opzioni di personalizzazione (tono, emoji, lunghezza)
  - Sezione anteprima email
  - Sezione azioni con pulsanti
- Implementati stili personalizzati in `assets/main.css`
- Implementate funzioni di riscrittura in `assets/main.js`:
  - `extractName()`, `extractSubject()`, `generateGreeting()`, `generateClosing()`, `generateSignature()`
  - `generateBody()` con adattamento tono e lunghezza
  - `generateEmail()` funzione principale
- Implementate funzioni aggiuntive:
  - `copyToClipboard()`, `downloadAsTxt()`, `downloadAsHtml()`
  - `showToast()` per feedback visivo
- Aggiunti event listener per tutti i pulsanti e opzioni

## 2025-06-29
- **FIX**: Riscritto completamente `extractSubject()` per usare soggetti predefiniti basati su parole chiave, evitando che il testo originale compaia nell'oggetto
- **FIX**: Riscritto completamente `generateBody()` per usare template predefiniti basati su parole chiave e tono, garantendo che il testo originale non compaia mai nel corpo dell'email
- Aggiunto supporto per ulteriori contesti: informazioni, corso, appuntamento, riunione, domanda, richiesta, proposta, offerta, conferma, disdetta, pagamento, fattura
