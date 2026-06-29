# Assistente Segreteria Virtuale

## Obiettivo
Creare un'applicazione web single-page che trasformi testi grezzi, appunti o note telefoniche in email formali e professionali, basandosi su parametri di personalizzazione.

## Requisiti Tecnici
- **Tipologia**: Single-page application (SPA)
- **Elaborazione**: Lato client (JavaScript puro)
- **Design**: Minimale, lineare, senza fronzoli
- **Framework**: Nessuno (vanilla JavaScript + HTML/CSS)
- **Librerie esterne**: Bootstrap 5.3 per lo stile base

## Funzionalità
1. Input testo grezzo (textarea)
2. Selezione parametri:
   - **TONO**: Formale, Cordiale, Fermo/Sollecito, Interno/Colleghi
   - **LUNGHEZZA**: Breve/Diretta, Media, Dettagliata
   - **EMOJI**: Sì, No, Solo se necessarie
3. Output email formattata (textarea di sola lettura)
4. Pulsante per generare l'email
5. Pulsante per copiare l'email negli appunti

## Specifiche di Comportamento
- Correzione automatica errori grammaticali/sintattici
- Uso segnaposto [Nome], [Data], [Nome Azienda] per dati mancanti
- Formula di apertura e saluti finali professionali
- Adattamento tono e lunghezza secondo parametri
- Inserimento emoji solo se richiesto/necessario

## Struttura File
- `index.html` - Pagina principale
- `assets/main.js` - Logica applicativa
- `assets/main.css` - Stili personalizzati
