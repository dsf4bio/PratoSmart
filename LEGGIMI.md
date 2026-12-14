# PratoSmart — istruzioni rapide

## Cosa modificare (e dove)

| Cosa | File |
|---|---|
| Prodotti, titolo, descrizione, benefici, link affiliati, foto, dati tecnici, badge | `assets/products.js` |
| Nome ed email del titolare (privacy), autore, date, barra Black Friday | `assets/products.js` → `SITE_CONFIG` |
| Testi delle guide | `_sorgente/guide.py`, poi rigenera le pagine |
| Colori e stile | `assets/style.css` |

Prodotti e configurazione si aggiornano su tutte le pagine **senza rigenerare nulla**.

## Rigenerare le pagine HTML

Serve solo se cambi i testi in `_sorgente/` o il dominio:

```
python3 _sorgente/genera_sito.py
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
