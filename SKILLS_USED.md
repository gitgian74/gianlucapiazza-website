# Skill usate

## humanize-copy

- Dove: Mac di Gian, utente gianusa, `~/.claude/skills/synced/b8e33a7c-1cb7-4a56-9b78-9b0db4b75cf3_9ddb52ed-9f1e-471b-9e94-7790f491fee0/humanize-copy/SKILL.md` (+ `references/tells.md`)
- Origine: skill sincronizzata da un plugin Claude (manifest: `source: plugin`, `updatedAt: 2026-08-27`); file sul Mac datati 23/11/2026. URL pubblico non indicato nella skill.
- Perché: richiesta di Gian (7/12) di passare le descrizioni generiche dei clienti, IT e EN, in una skill "humanizer" prima del merge della PR #48.
- Regole applicate: niente trattini lunghi come connettori; niente elenchi in tre per riempire; niente parole gonfie (innovativo, innovative, ecosistema, all'avanguardia); frasi semplici e concrete; fatti invariati; nessun nome di clienti e nessun numero aggiunto. Tolta anche la costruzione "Non sono loghi messi in fila: sono contesti..." / "These are not logos in a row: they are contexts..." (parallelismo negativo).

## writing-rules (supporto)

- Dove: Mac di Gian, utente gianlucapiazza, `~/.claude/skills/writing-rules/SKILL.md` (file datato 11/07/2026)
- Perché: è la guida di stile di Gian per i testi pubblicati del sito gianlucapiazza.com; vieta i trattini lunghi, il vocabolario gonfio e i parallelismi negativi. Usata come controllo incrociato.

## Correzioni audit 11/12/2026 (branch fix/audit-2026-12-11)

Lavoro svolto da Coder (agente Grok Bot). Skill consultate:

- regole-comuni-di-gian: dati con fonte, niente dati inventati, riga finale "Verificato:".
- access-protected-vercel-deployment (plugin Vercel): accesso alle anteprime protette per screenshot e Lighthouse, senza disattivare la protezione.
- code-changes / source-control: gestione di branch e PR; clone sul box come richiesto dal brief.
- web-perf (Cloudflare, plugin): soglie Core Web Vitals e metodo Lighthouse per il confronto produzione/anteprima.
- verification-before-completion (plugin): nessuna dichiarazione di "fatto" senza output dei controlli (lint, build, validatore, 58 URL della preview, Lighthouse).

Non usate: humanize-copy (sta solo sul Mac, non raggiungibile dal box in questo lavoro: le etichette nuove sono minime e senza testi promozionali) e new-branch-and-pr / deployments-cicd (non caricate; branch e PR fatti con git e gh).
