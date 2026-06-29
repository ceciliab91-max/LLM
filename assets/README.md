# Chatbot Mistral AI

## Descrizione

Un chatbot web che utilizza le **API di Mistral Cloud** per fornire risposte intelligenti in tempo reale. L'interfaccia è semplice, intuitiva e personalizzabile con temi scuri/chiari.

## Requisiti Tecnici

- **API**: Mistral Cloud (richiede una chiave API valida)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework CSS**: Bootstrap 5.3 per lo stile di base
- **Dipendenze**: Nessuna libreria esterna oltre a Bootstrap

## Funzionalità

✅ Interfaccia web responsive
✅ Integrazione con Mistral Cloud API
✅ Personalizzazione UI (tema scuro/chiaro)
✅ Gestione degli errori di rete e API
✅ Input testuale in tempo reale

## Configurazione

1. Ottieni una **chiave API** da [Mistral AI Platform](https://console.mistral.ai/)
2. Inserisci la chiave nel file `assets/main.js` (variabile `MISTRAL_API_KEY`)
3. Apri `index.html` in un browser moderno

## Struttura del Progetto

```

.
├── index.html          # Pagina principale
├── assets/
│   ├── main.js         # Logica dell'applicazione
│   └── main.css        # Stili personalizzati
├── README.md           # Documentazione
└── PLAN.md            # Piano di sviluppo
```

## Note

- La chiave API **non deve essere esposta pubblicamente** (questo è un esempio locale)
- Per un utilizzo in produzione, considera l'implementazione di un backend per nascondere la chiave API
