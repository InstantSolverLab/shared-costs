# Shared costs

Split bills between friends, roommates or trip groups, and settle up in the fewest payments.

**[Open the app](https://instantsolverlab.github.io/shared-costs/)**

Free, with no account and nothing to install. Your bills stay in your browser and are never uploaded.

## What it does

- **Fewest payments.** Combines everyone's debts so the group settles up in as few payments as possible. You can turn this off to see who owes whom directly.
- **Five ways to split.** Equally, by exact amounts, by percentage, by shares, or item by item. When you split by item, tax and tip are spread in proportion to what each person had.
- **More than one payer.** Record a bill that two or more people paid together.
- **51 currencies.** Enter the exchange rate your card charged, and it is saved with that expense.
- **Totals.** See spending by category, and what each person paid, owes and is owed.
- **Settling up.** Copy the list of payments for your group chat, then mark each one as paid.
- **Sharing without a server.** Send the group file to your friends. When you open their copy, both sets of changes are combined.
- **Import and export.** Open a Splitwise CSV export, or save your group as a spreadsheet (CSV).

## How to use it

1. Name your group, choose a main currency and add everyone's name.
2. Press **Add expense** for each bill. Say who paid and how to split it.
3. Read the purple panel to see who pays whom.
4. Press **Copy for the group chat**, then **Mark as paid** as the money comes in.

To look around first, press **Try an example** on the start screen.

## Using it offline

Open the [app](https://instantsolverlab.github.io/shared-costs/) once while you are online. After that, it opens without a connection in browsers that support service workers. Some browsers also offer to install it as an app.

You can also download `index.html` from this repository and open it in your browser. That file is the whole app. A downloaded copy keeps its own separate data, so use a group file to move a group between it and the website.

## Sharing a group

1. Press **Share group file** and send the file to the others.
2. They open it in their own copy, add their bills and send it back.
3. Open their file from **More**, then **Open a file**.

Changes are combined entry by entry. If two people edited the same expense, the newest edit wins. Groups do not sync by themselves, so each change needs a new file.

## Your data

- Groups are saved in your browser's storage, on your device only.
- **Clearing your browser data erases your groups.** Press **Share group file** to keep a backup.
- A group file is not encrypted. Anyone who has it can read the names and expenses in it.
- The page has no tracking or analytics, and its security policy blocks it from sending data to a server.
- The website is hosted on GitHub Pages, so GitHub handles the request when the page loads, as it does for any site it hosts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: code, styles and font |
| `sw.js` | Keeps a copy on the device so the app opens offline |
| `shared-costs.webmanifest` | Name and icons for installing it as an app |

There is no build step. To host your own copy, fork this repository and turn on GitHub Pages, or put these three files in the same folder on any HTTPS website.

## Problems and ideas

Please [open an issue](https://github.com/InstantSolverLab/shared-costs/issues). Say which browser you are using, and leave out real names and amounts.

## Licence

[MIT](LICENSE). The app includes [Preact](https://preactjs.com) (MIT), [htm](https://github.com/developit/htm) (Apache 2.0) and the [Archivo](https://github.com/Omnibus-Type/Archivo) typeface (SIL Open Font License). Their full licences are in `index.html`.

Splitwise is a trademark of its owner. This project is not affiliated with it.
