# PratoSmart — istruzioni rapide

## Cosa modificare (e dove)

| Cosa | File |
|---|---|
| Prodotti, titolo, descrizione, benefici, link affiliati, foto, dati tecnici, badge | `assets/products.js` |
| Nome ed email del titolare (privacy), autore, date, barra Black Friday | `assets/products.js` → `SITE_CONFIG` |
| Testi delle guide | `_sorgente/guide.py`, poi rigenera le pagine |
| Colori e stile | `assets/style.css` |

Prodotti e configurazione si aggiornano su tutte le pagine **senza rigenerare nulla**.
Le schede prive di titolo, link affiliato valido o immagine non vengono mostrate.
La validazione del link controlla il formato: verifica anche la destinazione su Amazon.

## Rigenerare le pagine HTML

Serve solo se cambi i testi in `_sorgente/` o il dominio:

```
python3 _sorgente/genera_sito.py
```

Le guide con una data di aggiornamento usano `updated_iso` e `updated_it` nel
relativo articolo in `_sorgente/guide.py`: aggiungile o cambiale solo dopo una
revisione effettiva del contenuto. La sitemap non inventa date di modifica.
Il 2027 nei titoli non garantisce che prezzi, modelli o normative siano stati
verificati nel 2027: controllali prima di presentarli come attuali.

Per verificare le pagine generate:

```
python3 -m unittest discover -s tests
```

## Prima di pubblicare

1. Per ogni prodotto compila manualmente `title`, `description` e `benefits` usando informazioni verificate sulla pagina del prodotto. Il link non importa questi contenuti automaticamente.
2. Compila `affiliateUrl`, `imageUrl` (un solo URL immagine) e `specs` (almeno `area` e `slope`) in `assets/products.js`.
3. Compila `ownerName` e `ownerEmail` in `SITE_CONFIG`.
4. Scrivi il tuo dominio in `SITE_URL` dentro `_sorgente/genera_sito.py` e rigenera:
   così sitemap, robots.txt e canonical usano l'indirizzo giusto.
5. Pubblica la cartella su Vercel. I link sono relativi (`guide.html`, `index.html#quiz`):
   il sito funziona uguale anche aprendo `index.html` dal computer o con Live Server in VS Code.
6. Quando il dominio personalizzato sarà attivo, aggiorna `SITE_URL` e invia la nuova sitemap a Google Search Console.
7. Verifica che ogni link affiliato, foto e dato tecnico corrisponda al prodotto;
   le macchine radiocomandate vanno contrassegnate con `autonomous: false`.
8. Verifica proprietà e sitemap in Search Console, controlla indicizzazione e
   prestazioni sulle pagine pubblicate e aggiorna le guide solo con fonti attendibili.
   Nessuna modifica tecnica garantisce posizioni o citazioni nei motori di ricerca.
