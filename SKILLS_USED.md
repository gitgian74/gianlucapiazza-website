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

## Riposizionamento, blocco 1 — Home (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: non presente in `~/.claude/skills`. Letta come riferimento la SKILL.md del plugin ufficiale (`~/.claude/plugins/marketplaces/claude-plugins-official/plugins/frontend-design/skills/frontend-design/SKILL.md`): gerarchia chiara, un solo punto d'azione per schermata, nessuna decorazione superflua.
- web-design-guidelines, react-best-practices, a11y-audit: non presenti né in `~/.claude/skills` né nei plugin, quindi non usate. Controlli equivalenti fatti con script (`.cache/verifica-blocco-1/`, non nel repo): un solo H1 e testo identico tra DOM e HTML statico, etichette dei campi, `aria-labelledby` del modulo, `aria-expanded`/`aria-controls` sul banner cookie, focus visibile sui link a forma di bottone.
- built-in-browser (anthropic-skills): caricata per misurare banner cookie e hero, ma in questa sessione non c'erano strumenti browser. Misure non fatte: checklist manuale nel report del blocco.
- humanize-copy: non usata, perché i testi sono copiati alla lettera da proposta.md e cta-home.md.

## Riposizionamento, blocco 2 — Servizi (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: ancora assente da `~/.claude/skills` (ricontrollato). Come nel blocco 1, ho preso come riferimento la SKILL.md del plugin ufficiale. Ne ho seguito tre indicazioni:
  - gerarchia chiara;
  - un solo bottone per pagina;
  - nessuna decorazione superflua: sulle card dell'indice ci sono icone, non foto nuove.
- web-design-guidelines, react-best-practices, a11y-audit: non presenti né in `~/.claude/skills` né nei plugin, quindi non usate. Ho fatto controlli equivalenti con lo script `.cache/verifica-blocco-2/check-blocco-2.mjs` (non nel repo, 399 controlli):
  - un solo H1, con testo identico tra DOM e HTML statico, e `aria-label` dell'H1;
  - breadcrumb visibile Home → Servizi → pagina;
  - card dell'indice con un solo link ciascuna verso la pagina servizio;
  - nessun bottone dentro un link;
  - sezione Problem solving con `aria-labelledby` e immagine con alt «Problem solving».
- Sono nel codice, ma senza un controllo automatico dedicato:
  - `aria-current="page"` sull'ultima voce del breadcrumb;
  - FAQ con `<details>`/`<summary>`, usabili da tastiera e con focus visibile;
  - icone decorative con `aria-hidden`.
- humanize-copy: non usata, perché i testi sono copiati alla lettera da proposta.md (generati da script a partire dal file).

## Riposizionamento, blocco 3 — Aree di mercato (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: ancora assente da `~/.claude/skills` (ricontrollato: ci sono solo skill Blender e GP). Riletta come riferimento la SKILL.md del plugin ufficiale. Applicata così alla pagina area:
  - struttura che porta informazione: i punti «Perché quest'area» sono un elenco puntato, non numerato, perché non sono una sequenza;
  - un solo bottone per pagina (la CTA unica) e nessuna etichetta in maiuscolo sopra i titoli;
  - zone e settori come elenco con filo rosso a sinistra, non come altre card, così le uniche card sono i link alle pagine servizio (come nell'indice Servizi);
  - nessuna immagine nuova: per il Nevada nessuna foto, perché quella di Las Vegas mostra insegne leggibili.
- web-design-guidelines, react-best-practices, a11y-audit: non presenti né in `~/.claude/skills` né nei plugin con questi nomi, quindi non usate (nei plugin c'è `design:accessibility-review`, che non è tra quelle richieste: non usata). Ho fatto controlli equivalenti con lo script `.cache/verifica-blocco-3/check-blocco-3.mjs` (non nel repo, 530 controlli):
  - un solo H1, con testo identico tra DOM e HTML statico, e `aria-label` dell'H1 quando c'è;
  - stessi testi nello stesso ordine tra DOM e HTML statico;
  - breadcrumb visibile Home → pagina;
  - un solo link per card servizio, verso la pagina della lingua giusta;
  - un solo bottone CTA nel contenuto, verso /contact o /en/contact.
- Sono nel codice, ma senza un controllo automatico dedicato:
  - sezioni con `aria-labelledby` sul proprio titolo;
  - `aria-current="page"` sull'ultima voce del breadcrumb;
  - FAQ con `<details>`/`<summary>`, focus visibile;
  - icone decorative con `aria-hidden`.
- humanize-copy: non usata, perché nelle pagine area non c'è testo nuovo: H1, title e meta vengono da proposta.md, il resto da frasi già pubblicate nelle pagine città.

## Riposizionamento, blocco 4 — About, Esperienza, Contatti, FAQ, privacy, 404 (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: ancora assente da `~/.claude/skills` (ricontrollato). Riletta come riferimento la SKILL.md del plugin ufficiale. Applicata così:
  - About: al posto della foto un riquadro tipografico con i fatti (§4.4), senza iniziali né sagome che richiamino un ritratto;
  - Esperienza: i 3 progetti tecnologici in una fascia blu scuro a tutta larghezza, card grandi con immagine in alto ed etichetta, per distinguerli dai casi retail (§4.2);
  - FAQ: gruppi a due colonne (titolo con link alla pagina servizio, domande apribili), come le pagine area;
  - un solo bottone per pagina (CTA unica) e, in About, il secondo invito come link testuale.
- web-design-guidelines, react-best-practices, a11y-audit: non presenti né in `~/.claude/skills` né nei plugin con questi nomi, quindi non usate. Ho fatto controlli equivalenti con lo script `.cache/verifica-blocco-4/check-blocco-4.mjs` (non nel repo, 289 controlli):
  - un solo H1 per pagina, con testo identico tra DOM e HTML statico, e `aria-label` dell'H1 quando c'è;
  - stessi testi nello stesso ordine tra DOM e HTML statico;
  - un solo bottone CTA nel contenuto (About, Esperienza, FAQ), nessuno in Contatti oltre al pulsante del modulo;
  - modulo Contatti con campi obbligatori marcati `required` e honeypot;
  - pagina 404 con link a Servizi, FAQ e Contatti nella lingua giusta.
- Sono nel codice, ma senza un controllo automatico dedicato:
  - sezioni con `aria-labelledby` sul proprio titolo;
  - elenchi veri (`<ul>`) per fatti, principi, competenze, risultati e voci di «Cosa abbiamo coordinato»;
  - icone e numeri decorativi con `aria-hidden`; immagine di sfondo dell'hero About con `alt=""`;
  - `autoComplete` sui campi nome, email e azienda; FAQ con `<details>`/`<summary>` e focus visibile;
  - nessun bottone dentro un link (About, Esperienza, 404).
- humanize-copy: non usata, perché i testi sono copiati alla lettera da proposta.md o già pubblicati.

## Riposizionamento, blocco 5 — SEO: title e meta, HTML statico, sitemap, llms, JSON-LD (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills` (ricontrollato: ci sono solo skill Blender e GP). Il blocco non cambia l'interfaccia (solo meta, dati strutturati, file per i crawler e script di controllo), quindi non ho riletto la SKILL.md del plugin frontend-design.
- Controlli equivalenti, con script:
  - `scripts/check_seo_dist.mjs` (nel repo, `pnpm test:seo`): tabella di title e description delle 46 pagine, sitemap, canonical e hreflang, JSON-LD, email, grep dei termini vietati;
  - `.cache/verifica-blocco-5/check-blocco-5.mjs` (non nel repo, 780 controlli): title e meta = proposta §6 e §4bis.1, un solo H1 uguale tra DOM e HTML statico (con `aria-label` dell'H1 quando c'è) sulle 46 URL, meta e JSON-LD che la pagina React imposta = HTML statico, llms.txt e llms-full.txt.
- Skill dei plugin per lo schema (per esempio searchfit-seo:schema-markup): non usate. I dati strutturati vengono dai builder già nel repo e dai testi della proposta, non da un generatore esterno.
- humanize-copy: non usata. Nessun testo nuovo: title, meta e frase di posizionamento sono copiati alla lettera da proposta.md (§1, §6).

## Riposizionamento, blocco 6 — Correzioni dalla revisione Codex (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: ancora assente da `~/.claude/skills` (ricontrollato: ci sono solo skill Blender, GP e quelle sincronizzate dei documenti). Riletta come riferimento la SKILL.md del plugin ufficiale. Il blocco tocca l'interfaccia in tre punti, e l'ho applicata così:
  - una sola azione in evidenza: tolto il bottone CTA dalla barra e dal menu mobile, «Contatti» resta una voce come le altre;
  - soglia minima di qualità: movimento ridotto rispettato (con «riduci movimento» solo il poster), focus visibile sul bottone del video e su «Riprova»;
  - errori che dicono cosa fare: sotto «Invia» lo stato della verifica e, se fallisce o scade, il bottone «Riprova».
- web-design-guidelines, react-best-practices, a11y-audit: non presenti né in `~/.claude/skills` né nei plugin con questi nomi, quindi non usate. Ho fatto controlli equivalenti con lo script `.cache/verifica-blocco-6/check-blocco-6.mjs` (non nel repo, 175 controlli, più una prova negativa):
  - bottone d'invio `disabled` e `aria-disabled="true"` finché Turnstile non dà un token, collegato con `aria-describedby` a una riga di stato `role="status"` `aria-live="polite"`; senza Turnstile configurato il bottone resta attivo;
  - hero resa lato server con un solo H1, il sottotitolo, un solo link (la CTA) e nessun bottone; il bottone del video ha `type="button"`, `aria-label` e `aria-pressed` e sta fuori dal gruppo della CTA;
  - barra senza bottone CTA e con la voce «Contatti» in tutte le pagine rese; un solo link CTA nella home;
  - JSON-LD, title, description, canonical e hreflang uguali tra HTML statico e pagina React sulle 46 URL.
- Sono nel codice, ma senza un controllo automatico dedicato (la checklist manuale è nel report): il comportamento del widget Turnstile vero (token, scadenza, errore di rete), il bottone del video da tastiera e sopra il banner cookie, il cambio di «riduci movimento» con la pagina aperta.
- humanize-copy: non usata. Le stringhe nuove sono etichette brevi e neutre (stato della verifica, «Riprova», etichetta del bottone del video), annotate in AMBIGUITA.md (blocco 6, punti 4–8).

## Riposizionamento, blocco 7 — Correzioni finali e pulizia file approvata (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11):

- frontend-design: ancora assente da `~/.claude/skills` (ricontrollato: ci sono skill Blender e GP). Il plugin ufficiale c'è, ma il blocco non cambia l'aspetto del sito: nessun testo e nessuno stile nuovo, salvo `visibility: hidden` sul bottone del video quando è `inert`. Non l'ho riletta.
- web-design-guidelines, react-best-practices, a11y-audit: non presenti, quindi non usate. Controlli equivalenti con due script (non nel repo):
  - `.cache/verifica-blocco-7/check-blocco-7.mjs` (172 controlli, più una prova negativa): render lato server di home e Contatti con e senza Turnstile; caricatore e widget simulati (timeout, errore dello script, errore e scadenza del widget, «Riprova», reset dopo l'invio, cambio pagina); percorsi, referrer ed eventi di GA4, Vercel e Meta su una 404 con un'email nel percorso; file cancellati, redirect, validatore e PDF;
  - `.cache/verifica-blocco-7/check-browser.py` (27 controlli, Chromium headless con Playwright, rete esterna intercettata): «Riprova» fa davvero una seconda richiesta dello script; in home nessuna richiesta e nessun «Verifica in corso…» prima del focus; dataLayer di GA4 e coda del pixel su una 404, dopo una navigazione e con «Indietro»; bottone del video fuori da Tab e dall'albero di accessibilità (`get_by_role`) quando è invisibile, di nuovo raggiungibile in cima.
- humanize-copy: non usata. Nessun testo nuovo.

## Riposizionamento, blocco 8 — Tracciamento senza URL completi, Turnstile, CTA hero, validatore PDF (12/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11): frontend-design, web-design-guidelines, react-best-practices, a11y-audit non presenti in `~/.claude/skills` (ricontrollato: skill Blender e GP), quindi non usate; il blocco non cambia l'aspetto del sito, salvo `visibility: hidden` sulla CTA dell'hero quando è `inert`. Controlli equivalenti con script non nel repo: `.cache/verifica-blocco-8/check-blocco-8.mjs` (168 controlli più prova negativa), `check-browser.py` (48 controlli, Chromium headless, rete intercettata: richieste vere a GA4, Vercel e Meta lette nei parametri; CTA fuori da Tab e dall'albero di accessibilità quando è sfumata), `prova-pdf.py` (20 controlli sul validatore). humanize-copy: non usata, nessun testo nuovo.

## Riposizionamento, blocco 8b — Referrer di Vercel Analytics, Lead unico, validatore PDF per pagina, redirect rfi (13/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/riposizionamento-home-2026-12-12. Skill richieste dal brief comune (regola 11): frontend-design, web-design-guidelines, react-best-practices, a11y-audit non presenti in `~/.claude/skills` (ricontrollato: skill Blender, GP e quelle sincronizzate dei documenti), quindi non usate. Il blocco non cambia l'aspetto del sito: nessun testo e nessuno stile nuovo. Controlli equivalenti con script non nel repo, in `.cache/verifica-blocco-8b/`: `check-blocco-8b.mjs` (133 controlli più prova negativa: Referrer-Policy, endpoint della libreria, corpo di Vercel, Lead simulato, redirect simulati su apex, www e anteprima, perimetro), `check-browser-8b.py` (36 controlli, Chromium headless con Playwright: richieste reali intercettate dal server e dal browser, header Referer e corpo di ciascuna; Lead dopo uscita e ritorno), `prova-pdf-8b.py` (20 controlli sul validatore, con una pagina quasi vuota e il piè di pagina intatto). humanize-copy: non usata, nessun testo nuovo.

## Blocco 9 — Pagina «Project Management Contract e Furniture», blocco di supporto, modulo con cognome e WhatsApp, privacy (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/blocco9-pm-contract. Skill richieste dal brief comune (regola 11):

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills` (ricontrollato: skill Blender, GP e unslop), quindi non usate. L'unica grafica nuova è il box «Problem solving», fatto con classi e colori già nel sito (`--us-red`, `ServiceSection`), come indicato da Marketing.
- Controlli equivalenti con script non nel repo, in `.cache/verifica-blocco-9/`:
  - `check-blocco-9.mjs` (168 controlli più prova negativa): testi di sito letti dal file di Marketing e confrontati carattere per carattere con dati e HTML statico; title, description, canonical, hreflang, sitemap, JSON-LD e route note della pagina nuova; blocco di supporto nelle 5 pagine; `api/contact.js` chiamata con posta finta (casi validi, 41 rifiuti, CR/LF e caratteri di controllo, lunghezze, Turnstile); perimetro dei file;
  - `check-browser-9.py` (195 controlli più prova negativa, Chromium headless con Playwright, rete esterna e `/api/contact` intercettate): modulo su home e Contatti, in italiano e in inglese (etichette, `autocomplete`, `aria-invalid` e `aria-describedby` sugli errori, focus sul primo campo sbagliato, i 5 casi del brief più email non valida ed errore del server); nessun valore dei campi nelle richieste a GA4, Meta e Vercel; box «Problem solving» (bordo sinistro di 4 px in `--us-red`, badge sopra l'H3, nessun link) e sfondo alternato nelle 5 pagine attività.
- Guardate a occhio quattro schermate prese dal test: box di supporto, pagina nuova intera, modulo con un errore, card della home.
- humanize-copy: non usata. I testi vengono dal file di Marketing del 14/12/2026, alla lettera; le uniche frasi mie sono le due voci di lista della privacy in inglese, annotate in AMBIGUITA.md (blocco 9).

## Blocco 9b — Nuova foto hero della pagina PM Contract, P2 della review di design, stato del modulo dopo l'invio (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/blocco9-pm-contract. Skill richieste dal brief comune (regola 11):

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills` (ricontrollato: skill Blender, GP e unslop), quindi non usate. Le modifiche grafiche sono quelle elencate nella review di design del blocco 9 (righe P0.1 e P2.1–P2.9), con le misure obiettivo scritte lì.
- Controlli equivalenti con script non nel repo, in `.cache/verifica-blocco-9b/`:
  - `check-browser-9b.py` (88 controlli, Chromium headless con Playwright, rete esterna bloccata): contrasto a pixel di H1, sottotitolo e voci della barra sulla foto nuova a 1440×900 e 390×844; P2.1–P2.9 misurati nel DOM (bordi, raggi, colori, spazi del modulo, casella 24×24, aiuto del cellulare, righe dell'H1, briciole di pane, etichette del menu); stati del modulo con Turnstile finto a comando (caricamento, token, invio, successo, errore, retry, scadenza). Lanciato prima delle modifiche dà 50 NO: è la prova che i controlli sanno fallire;
  - `prepara-foto.mjs` e `zoom-loghi.mjs`: ritaglio e controllo dei marchi sulla foto.
- Guardate a occhio le schermate prese dal test: hero della pagina PM a 1440 e a 390, riquadro di supporto, modulo, modulo dopo l'invio, hero della home a 390 con il banner cookie.
- humanize-copy: non usata. Nessun testo di Marketing nuovo: le sole stringhe nuove sono le due etichette del pulsante del menu chieste dal brief (annotate in AMBIGUITA.md, blocco 9b).

## Design fase 1 — P0, quick win, testi PM contract v2 (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/design-fasi-1-3. Riferimento: assessment di design del sito live (sezioni 2 e 3).

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills`, quindi non usate. Le modifiche grafiche sono quelle elencate nell'assessment (P0.1–P0.3, quick win 1–16, P1.5, P1.9, P1.10, P1.13), con le misure obiettivo scritte lì.
- Controlli equivalenti con script non nel repo, in `.cache/verifica-design-fase1/`:
  - `check-contrasto.py` (Chromium headless con Playwright, rete esterna bloccata): contrasto a pixel di H1, sottotitolo e voci della barra su tutte le 24 pagine italiane e 5 inglesi a campione, a 1440×900 e 390×844, prima e dopo le modifiche;
  - `check-fase-1.mjs`: testi PM contract v2 confrontati carattere per carattere con il file di Marketing, accenti delle guide, stringhe tolte, title e description, immagini servite dal sito;
  - `check-browser-fase1.py`: modulo (bordi, fuoco, segnaposto, errore, WhatsApp, invio riuscito con Turnstile finto e `/api/contact` intercettata), testata di /about, schede di /projects, gerarchia dei titoli in home a 390;
  - `foto.mjs`: ritaglio delle due foto nuove e controllo dei marchi a 5x.
- Guardate a occhio le schermate prese dai test: testate di Caraibi, guida food, /about, /projects a 1440 e a 390; modulo con errore.
- humanize-copy: non usata. Nessun testo nuovo: i testi PM contract v2 sono di Marketing, alla lettera; nelle guide solo accenti e righe tolte.

## Design fase 2 — Pagine unificate, barra fissa, CTA nel primo schermo (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/design-fasi-1-3. Riferimento: assessment di design del sito live (P1.1, P1.2, P1.4, P1.7, P1.8, P1.11, P1.12, P1.13).

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills`, quindi non usate. Il modello è la pagina attività già nel sito (ServicePage): i suoi pezzi sono ora in `src/components/shared/PageSections.jsx` e li usano /about, /projects, le guide e le pagine mercato.
- Controlli equivalenti con script non nel repo, in `.cache/verifica-design-fase2/`:
  - `misura-fase2.py` (Chromium headless con Playwright, rete esterna bloccata), lanciato prima e dopo le modifiche sulle 48 pagine a 1440×900 e 390×844: x dell'H1 e del primo contenuto, bottone nella testata sopra il banner dei cookie, primo campo di /contact, altezza della testata di /faq, pillole, sfumature, effetto vetro, icone, colori fuori palette e card annidate su /about, /projects e guide, testi uguali a prima nodo per nodo, barra a 390 (posizione, contenuto, contrasto a pixel a ogni scorrimento, menu aperto), card orfane a 390, 768, 1024 e 1440;
  - `check-fase-2.mjs`: file dei testi e HTML statico identici alla fase 1, perimetro dei file toccati, nessuna immagine da domini esterni.
- Rilanciati gli script delle fasi precedenti (`check-fase-1.mjs`, `check-contrasto.py`, `check-browser-fase1.py`, `check-blocco-9.mjs`, `check-browser-9.py`, `check-browser-9b.py`), con le sole attese cambiate di proposito.
- Guardate a occhio le schermate a 1440 e a 390 di /about, /projects, una guida, /services, /contact, /faq, una pagina attività, una pagina mercato, la home e il menu aperto.
- humanize-copy: non usata. Nessun testo nuovo e nessuna riscrittura: i testi sono quelli di prima, solo spostati.

## Design fase 3 — Libre Franklin, palette, scala tipografica, foto a tema (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/design-fasi-1-3. Riferimento: assessment di design del sito live (direzione 1 «Notturno rifinito», P1.6, P2).

- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills`, quindi non usate. Font, palette e scala sono quelli scritti nel brief; i valori stanno in un posto solo, la testa di `src/index.css` (variabili CSS e token di Tailwind).
- Controlli equivalenti con script non nel repo, in `.cache/verifica-design-fase3/`:
  - `misura-fase3.py` (Chromium headless con Playwright, rete esterna bloccata), lanciato prima e dopo le modifiche sulle 48 pagine a 1440×900 e 390×844: numero di corpi del testo per pagina (al massimo 7), raggi degli angoli in tutto il sito (al massimo 3), spazio delle sezioni (80 e 56 px), colori fuori palette, rosso #e30613 solo come fondo di un'azione, testi e icone rossi in #ff6467, fondo #0a1022, tutto il testo in Libre Franklin caricato dal sito, pesi 400/500/700, interlinea dell'H1 1,08, nessuna richiesta di font a terzi;
  - `check-fase-3.mjs`: file dei font identici a quelli forniti, `@font-face` e fallback metrico nel CSS di dist, un solo preload (file latin) in ogni pagina generata, variabili della palette, classi vietate nei sorgenti, foto (JPEG baseline 1280×720 sotto 200 KB e non più pesanti della foto di prima, crediti), vedute di città su due pagine al massimo, testi e HTML statico identici alla fase 2, perimetro dei file;
  - `metriche-font.py`: larghezza e altezza di Libre Franklin e di Arial misurate nel browser, per i valori del fallback metrico (`size-adjust`, `ascent-override`, `descent-override`);
  - `lighthouse.mjs`: Lighthouse mobile su `vite preview` (home, una pagina attività, /contact), tre giri, mediana, prima e dopo;
  - `foto.mjs`: ritaglio delle quattro foto e controllo dei marchi a 5x.
- Rilanciati gli script delle fasi precedenti (`check-contrasto.py`, `misura-fase2.py`, `check-fase-2.mjs`, `check-fase-1.mjs`, `check-browser-fase1.py`, `check-blocco-9.mjs`, `check-browser-9.py`, `check-browser-9b.py`), con le sole attese cambiate di proposito.
- Guardate a occhio le schermate a 1440 e a 390 di home, pagine attività (le quattro foto nuove), /services, /contact, /about, una guida, una pagina mercato, /privacy.
- humanize-copy: non usata. Nessun testo nuovo e nessuna riscrittura.

## Design fase 4 — Testi di Marketing: fasi design, IT/EN (14/12/2026)

Lavoro svolto da Claude Code sul Mac (utente gianusa), branch feat/design-fasi-1-3. Riferimento: file definitivo di Marketing del 14/12/2026 (punti 1–10 e sezione PM Contract & Furniture v2).

- humanize-copy, copywriting, copy-editing: non usate. I testi sono di Marketing e sono inseriti alla lettera, in IT e in EN; nessuna riscrittura e nessun testo mio.
- frontend-design, web-design-guidelines, react-best-practices, a11y-audit: non presenti in `~/.claude/skills`, quindi non usate. La struttura delle pagine resta quella delle fasi 1–3; cambiano solo i punti che servono ai testi nuovi (paragrafo sotto la testata di /about, tre campi per caso in /projects, occhiello e frase nelle guide, un solo bottone in /services).
- Controlli con script non nel repo, in `.cache/verifica-design-fase4/`:
  - `check-fase-4.mjs`: ogni stringa cambiata nei dati è scritta così nel file di Marketing e ogni testo nuovo del file è nei dati, nella lingua giusta; in `dist` i testi nuovi ci sono e i vecchi no; description e title con i conteggi di Marketing; JSON-LD delle FAQ uguale ai dati; ordine di /about; perimetro dei file. Ha una prova negativa;
  - `fine-fase4.mjs`: lint, `test:seo`, validatore e statici delle fasi 4, 3, 2, 1 e del blocco 9, in fila.
- Rilanciati gli script delle fasi precedenti (statici e nel browser: misure delle fasi 2 e 3, contrasti delle testate, modulo, blocco 9 e 9b), con le sole attese cambiate di proposito.
- Guardate a occhio le schermate a 1440 e a 390 di /about, /projects, area Caraibi, una guida e /services.

## Crediti immagini

| File | Soggetto | Autore | Fonte | Licenza | Scaricata il | Lavorazione |
|---|---|---|---|---|---|---|
| `public/images/heroes/caraibi-tramonto.jpg` | Spiaggia tropicale al tramonto, palme in controluce | Magda Ehlers | Pexels, https://www.pexels.com/photo/tropical-beach-sunset-with-palm-trees-38354952/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | Ritaglio orizzontale 16:9, ridotto a 1600×900, JPEG baseline con ffmpeg (165 KB). Controllata a 5x: nessun marchio, logo o insegna. Sostituisce `caraibi.jpg`, tolta dal repo. |
| `public/images/heroes/guida-food.jpg` | Cuoco di profilo in una cucina in penombra, fiamma viva sul fuoco (persona generica) | DΛVΞ GΛRCIΛ | Pexels, https://www.pexels.com/photo/chef-in-a-dimly-lit-kitchen-with-open-flame-36073022/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | Originale 6000×4000. Ritaglio 16:9 che lascia fuori lo scaffale con le bottiglie (etichette di marca leggibili) e la scritta dell'estintore; ridotto a 1600×900, JPEG baseline con ffmpeg (98 KB). Coperta la targhetta della valvola del gas, unica scritta rimasta leggibile a 5x. |
| `public/images/heroes/contract-furniture.jpg` | Cucina scura con pensili, luce sotto i pensili e piano in marmo (visualizzazione 3D) | Bilal Mansuri | Pexels, https://www.pexels.com/photo/photograph-of-a-kitchen-13722891/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | Originale 2000×2500 verticale. Ritaglio orizzontale 16:9 (fascia y 644–1769), ridotto a 1280×720, JPEG baseline con ffmpeg come le altre foto hero. Coperto il marchio stampato sul ceppo dei coltelli (unico marchio visibile; controllati piano cottura, rubinetto, prese e manici). |
| `public/images/heroes/attivita-canale-vendita.jpg` | Corsia di un magazzino in penombra, scaffali alti con scatole | Othmane Ettalbi | Pexels, https://www.pexels.com/photo/dimly-lit-warehouse-aisle-with-tall-shelves-30341205/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | Originale verticale (file scaricato largo 2400 px). Ritaglio orizzontale 16:9 (fascia da y 1050, alta 1350), ridotto a 1280×720, JPEG baseline con ffmpeg (45 KB, non più della veduta che c'era prima nella pagina). Controllata a 5x: nessun marchio o scritta leggibile sulle scatole. |
| `public/images/heroes/attivita-sede-produttiva.jpg` | Interno di un capannone industriale vuoto, con macchinari | Yetkin Ağaç | Pexels, https://www.pexels.com/photo/spacious-industrial-interior-of-an-empty-factory-34718931/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | File scaricato largo 2400 px. Ritaglio 16:9 (fascia da y 125, alta 1350), ridotto a 1280×720, JPEG baseline con ffmpeg (64 KB, non più della veduta che c'era prima nella pagina). Coperto il nome del costruttore su un macchinario (parte arancione), unica scritta leggibile a 5x. |
| `public/images/heroes/attivita-ufficio-commerciale.jpg` | Riunione in un ufficio moderno di sera (persone generiche, piccole) | Vitaly Gariev | Pexels, https://www.pexels.com/photo/business-meeting-in-modern-office-at-night-36713442/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | File scaricato 2400×1350, già 16:9: inquadratura intera, ridotto a 1280×720, JPEG baseline con ffmpeg (57 KB, non più della veduta che c'era prima nella pagina). Coperto il logo tondo del costruttore sul retro di un monitor; controllati a 5x schermi, portatili e pareti: nessun altro marchio leggibile. |
| `public/images/heroes/attivita-eventi.jpg` | Sala vuota con file di sedie e palco, luce di scena (bianco e nero) | Isaac Taylor | Pexels, https://www.pexels.com/photo/grayscale-photography-of-chairs-in-an-auditorium-2305084/ | Pexels License (uso commerciale ammesso, attribuzione non obbligatoria) | 14/12/2026 | File scaricato largo 2400 px. Ritaglio 16:9 (fascia da y 200, alta 1350), ridotto a 1280×720, JPEG baseline con ffmpeg (95 KB, non più della veduta che c'era prima nella pagina). Controllata a 5x: nessun marchio, logo o insegna. |

Le altre foto di `public/images/heroes/` erano già nel repo senza una scheda dei crediti: non ho dati per compilarla.

## Crediti font

| File | Font | Autori | Fonte | Licenza | Aggiunto il |
|---|---|---|---|---|---|
| `public/fonts/libre-franklin/libre-franklin-latin-var.woff2`, `libre-franklin-latin-ext-var.woff2` | Libre Franklin, variabile (asse del peso), insiemi latin e latin-ext | The Libre Franklin Project Authors (riga di copyright in `OFL.txt`) | File forniti in `assets-design-fasi/fonts/`, copiati senza modifiche | SIL Open Font License 1.1 (testo in `public/fonts/libre-franklin/OFL.txt`) | 14/12/2026 |
