# Cashyng

[English](README.md) · **Italiano**

Cashyng, come il suono di una cassa che si apre, è un'app web per tenere traccia di spese ed entrate, pensata per iPhone. È gratuita, open source, senza account e senza pubblicità, in italiano e in inglese.

**Apri l'app:** https://giulsms94.github.io/Cashyng/

## Cosa fa

- Registra spese, entrate e giroconti, divisi per categoria
- Tiene un tetto di spesa mensile, con soglie per categoria e categorie escluse
- Mostra grafici, medie e previsioni di saldo, anche per singolo conto
- Stima interessi, cashback e imposta di bollo italiana
- Gestisce movimenti ricorrenti, in programma e da confermare
- Segue gli obiettivi di risparmio
- Esporta un backup JSON, da reimportare, e un CSV per i fogli di calcolo

Le stime sono indicative e non sono consulenza finanziaria o fiscale.

## Installarla su iPhone

1. Apri il link in Safari.
2. Tocca **Condividi**, poi **Aggiungi alla schermata Home**.

La lingua segue quella del telefono. Si cambia in **Altro**. I nomi di conti, categorie e note restano come li hai scritti.

## Privacy

- Movimenti, conti e impostazioni restano nella memoria del browser del dispositivo. L'app non li invia a nessuno, nemmeno a chi l'ha creata.
- Non ci sono account, cookie, statistiche o pubblicità, e l'app non carica nulla da altri siti. Una regola nella pagina (Content Security Policy) blocca le richieste verso altri siti.
- I file dell'app stanno su GitHub Pages: [GitHub registra l'indirizzo IP di chi visita il sito per motivi di sicurezza](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). Non riceve i movimenti.
- Un backup esce dal dispositivo solo quando lo esporti e scegli dove salvarlo. Il file non è cifrato.
- L'app non ha una password: chi usa il dispositivo sbloccato può vedere i dati.
- Le altre pagine pubblicate su giulsms94.github.io, tutte della stessa autrice, usano la stessa area di memoria del browser e tecnicamente potrebbero leggerla.
- Se cancelli i dati del sito, togli l'app dalla Home o cambi telefono, i movimenti possono andare persi. Fai spesso un backup con **Altro → Backup → Esporta JSON**.
- **Altro → Privacy → Cancella tutti i dati** elimina tutto dal dispositivo.

## Come funziona

Cashyng è una sola pagina, senza server e senza programmi da installare.

1. **Dove stanno i dati.** Il browser dà a ogni sito un piccolo archivio, chiamato `localStorage`. L'app ci scrive un unico testo con impostazioni e movimenti, sotto la chiave `mieiConti.v1`. La chiave non va mai cambiata, altrimenti chi usa già l'app la troverebbe vuota.
2. **Come si calcolano i saldi.** I saldi non vengono salvati: ogni volta l'app parte dal saldo iniziale e somma i movimenti fino alla data che serve. Così un movimento corretto sistema da solo tutti i totali.
3. **I movimenti ricorrenti.** L'app ne prepara sei mesi in anticipo. Il mese di ogni ripetizione è scritto nel suo identificativo, così spostarne la data non crea doppioni.
4. **Le due lingue.** Nel codice ogni testo è scritto una volta sola, con le due versioni vicine: `T('Uscite','Expenses')`.
5. **Senza connessione.** `sw.js` tiene una copia dell'app sul dispositivo. Con la rete viene usata la versione online, altrimenti quella salvata.

| File | A cosa serve |
| --- | --- |
| `index.html` | L'app completa |
| `manifest.json` | Nome e icone per la schermata Home |
| `sw.js` | Funzionamento senza connessione |
| `icon-180.png`, `icon-512.png` | Icone |
| `test/check.mjs` | Controlli su lingue, licenze, versione e privacy |
| `CHANGELOG.it.md`, `CHANGELOG.md` | Novità, in italiano e in inglese |

### Aggiornarla

1. Nell'app, fai **Esporta JSON**.
2. Modifica i file e lancia `node test/check.mjs`. Serve solo Node, senza altri pacchetti.
3. Pubblica, riapri l'app e controlla il numero di versione in fondo.

> **Attenzione:** il file di backup contiene tutti i movimenti. Non caricarlo mai in questo repository, che è pubblico.

## Contatti

Usala pure, ne sono felice. Se lo fai, scrivimi due righe e cita da qualche parte che l'hai usata. È una richiesta gentile, non un obbligo di licenza.

- Per salutarmi o farmi una domanda: [LinkedIn](https://www.linkedin.com/in/giulia-gurnari). Se non siamo in contatto, manda una richiesta di collegamento con una breve nota.
- Per gli errori tecnici: [segnalazioni su GitHub](https://github.com/GiulsMs94/Cashyng/issues). Le può leggere chiunque: non scrivere importi e non allegare il backup.

## Licenza

Codice con [licenza MIT](LICENSE), © 2026 Giulia Gurnari. Le icone sono di Phosphor Icons, licenza MIT: vedi [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
