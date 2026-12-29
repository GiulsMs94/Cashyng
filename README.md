# Cashyng

**English** · [Italiano](README.it.md)

Cashyng, like the sound of a cash register opening, is a web app for tracking expenses and income, designed for iPhone. It is free and open source, with no accounts and no ads, in English and Italian.

**Open the app:** https://giulsms94.github.io/Cashyng/

## What it does

- Records expenses, income and transfers, by category
- Keeps a monthly spending limit, with limits per category and categories left out
- Shows charts, averages and balance forecasts, for a single account too
- Estimates interest, cashback and Italian stamp duty
- Handles recurring, scheduled and to-be-confirmed transactions
- Tracks savings goals
- Exports a JSON backup you can import again, and a CSV for spreadsheets

Estimates are approximate and are not financial or tax advice.

## Install it on iPhone

1. Open the link in Safari.
2. Tap **Share**, then **Add to Home Screen**.

The language follows your phone. You can change it in **More**. Account names, category names and notes stay as you wrote them.

## Privacy

- Transactions, accounts and settings stay in the device's browser storage. The app sends them to nobody, not even its author.
- There are no accounts, cookies, analytics or ads, and the app loads nothing from other sites. A rule in the page (Content Security Policy) blocks requests to other sites.
- The app's files are hosted on GitHub Pages: [GitHub logs the visitor's IP address for security purposes](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). It does not receive your transactions.
- A backup leaves the device only when you export it and choose where to save it. The file is not encrypted.
- The app has no password: anyone using the unlocked device can see the data.
- Other pages published on giulsms94.github.io, all by the same author, share the same browser storage area and could technically read it.
- If you clear the site's data, remove the app from the Home Screen or change phone, your transactions may be lost. Back up often with **More → Backup → Export JSON**.
- **More → Privacy → Delete all data** removes everything from the device.

## How it works

Cashyng is a single page, with no server and nothing to install.

1. **Where the data lives.** The browser gives each site a small store called `localStorage`. The app writes one piece of text there, with settings and transactions, under the key `mieiConti.v1`. The key must never change, or people already using the app would find it empty.
2. **How balances are worked out.** Balances are not saved: each time, the app starts from the opening balance and adds up transactions to the date it needs. Correct one transaction and every total follows.
3. **Recurring transactions.** The app prepares them six months ahead. The month of each repeat is part of its identifier, so moving its date does not create duplicates.
4. **Two languages.** In the code each text is written once, with both versions side by side: `T('Uscite','Expenses')`.
5. **Offline.** `sw.js` keeps a copy of the app on the device. With a connection the online version is used, otherwise the saved one.

| File | What it is for |
| --- | --- |
| `index.html` | The whole app |
| `manifest.json` | Name and icons for the Home Screen |
| `sw.js` | Offline use |
| `icon-180.png`, `icon-512.png` | Icons |
| `test/check.mjs` | Checks on languages, licences, version and privacy |
| `CHANGELOG.md`, `CHANGELOG.it.md` | What changed, in English and Italian |

### Updating it

1. In the app, choose **Export JSON**.
2. Edit the files and run `node test/check.mjs`. It only needs Node, with no other packages.
3. Publish, reopen the app and check the version number at the bottom.

> **Warning:** the backup file contains every transaction. Never upload it to this repository, which is public.

## Contact

Use it freely, it makes me happy. If you do, please drop me a line and mention somewhere that you used it. It is a kind request, not a licence condition.

- Say hi on [LinkedIn](https://www.linkedin.com/in/giulia-gurnari). Not connected with me yet? Send a connection request with a short note.
- For technical problems, use [GitHub issues](https://github.com/GiulsMs94/Cashyng/issues). Anyone can read them: do not write amounts or attach your backup.

## Licence

Code under the [MIT licence](LICENSE), © 2026 Giulia Gurnari. Icons by Phosphor Icons, MIT licence: see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
