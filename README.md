# mediawiki-testing-3

WebdriverIO end-to-end suite (84 tests, 12 specs) for a MediaWiki testbed: core with the Vector skin and the Popups, TextExtracts, PageImages, EventLogging and CentralNotice extensions. It runs against a local wiki, either in local Chrome or on BrowserStack Automate through BrowserStack Local.

Specs live in `tests/specs`, page objects (all selectors) in `tests/pageobjects`, generated upload files in `tests/fixtures`.

## Requirements

- Node.js 20+
- A running wiki, by default `http://localhost:8082/w` with an admin account
- Chrome, for local runs

## Environment

| Variable | Example | Purpose |
| --- | --- | --- |
| `MW_SERVER` | `http://localhost:8082` | Wiki origin |
| `MW_SCRIPT_PATH` | `/w` | Script path of the wiki |
| `MEDIAWIKI_USER` | `Admin` | Admin user the tests log in as |
| `MEDIAWIKI_PASSWORD` | | Password of that user |
| `BROWSERSTACK_USERNAME` | | BrowserStack runs only |
| `BROWSERSTACK_ACCESS_KEY` | | BrowserStack runs only |

`.env.example` lists the wiki keys. Keep credentials in your shell or an untracked `.env`.

## Run locally

```sh
npm install
MW_SERVER=http://localhost:8082 MW_SCRIPT_PATH=/w MEDIAWIKI_USER=Admin MEDIAWIKI_PASSWORD=... npx wdio wdio.conf.js
```

One spec: `npx wdio wdio.conf.js --spec tests/specs/pageediting.js`.

## Run on BrowserStack Automate

```sh
export BROWSERSTACK_USERNAME=... BROWSERSTACK_ACCESS_KEY=...
MW_SERVER=http://localhost:8082 MW_SCRIPT_PATH=/w MEDIAWIKI_USER=Admin MEDIAWIKI_PASSWORD=... npx wdio wdio.browserstack.conf.js
```

`wdio.browserstack.conf.js` runs Chrome latest on Windows 11, starts BrowserStack Local (identifier `mediawiki-testing-3`) so the remote browser can reach the local wiki, and reports to Test Observability under project and build `mediawiki-testing-3`. Uploads go through `browser.uploadFile`, so the file tests work on remote browsers too.
