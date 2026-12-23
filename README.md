# Cashyng

Cashyng, come il suono di una cassa che si apre, è un'app web personale per tenere traccia di uscite ed entrate, pensata per iPhone.
È gratuita, senza account e senza pubblicità.

**Apri l'app:** https://giulsms94.github.io/Cashyng/

## Cosa fa

- Registra spese, entrate e giroconti, divisi per categoria
- Tiene un tetto di spesa mensile, con soglie per categoria e categorie escluse
- Mostra grafici, medie e previsioni di saldo, anche per singolo conto
- Stima interessi, cashback e imposta di bollo
- Gestisce movimenti ricorrenti, in programma e da confermare
- Segue gli obiettivi di risparmio
- Esporta e importa i dati in un file JSON

## I tuoi dati

I movimenti restano solo sul telefono, nella memoria del browser: non vengono inviati a nessun server.
Chi apre lo stesso link parte da zero e vede soltanto i propri dati.

Se cancelli i dati del sito o cambi telefono, i movimenti si perdono: fai spesso un backup con **Altro → Esporta JSON**.

> **Attenzione:** il file di backup contiene tutti i movimenti. Non caricarlo mai in questo repository, che è pubblico.

## Installarla su iPhone

1. Apri il link in Safari.
2. Tocca **Condividi**, poi **Aggiungi alla schermata Home**.

## Aggiornarla

1. Nell'app, fai **Esporta JSON**.
2. Sostituisci `index.html` in questo repository.
3. Riapri l'app e controlla il numero di versione in fondo all'app.

## File

| File | A cosa serve |
| --- | --- |
| `index.html` | L'app completa |
| `manifest.json` | Nome e icone per la schermata Home |
| `sw.js` | Funzionamento senza connessione |
| `CHANGELOG.md` | Novità di ogni versione |
| `icon-180.png`, `icon-512.png` | Icone |
