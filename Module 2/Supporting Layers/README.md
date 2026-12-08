# Supporting Layers

This Express API stores articles in memory. Routes compose validators, reusable helpers, and controller functions.

## Quick start

```bash
npm install
npm start
```

The server listens on port 3000 by default. To load local settings on Node.js 20.6 or later, copy `.env.example` to `.env` and run `node --env-file=.env app.js`.

## Where the code lives

- `validators/article.validator.js` exports the create and update validation chains.
- `utils/` contains the shared application error, async wrapper, and validation result handler.
- `config/index.js` reads environment variables. `.env.example` lists the available settings.

Run the configuration audit from this directory. Every match should be in `config/index.js`.

```bash
grep -rn --exclude-dir=node_modules --exclude-dir=.git 'process[.]env' .
```
