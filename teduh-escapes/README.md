# Teduh Escapes

Website for a fictional luxury resort in Pecatu, Bali. For showing to hotels, resorts and villas.

Demo project. The business, prices, people and reviews are fictional.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev -- -p 3001
```

Open http://localhost:3001 (English) or http://localhost:3001/id (Bahasa Indonesia).

To see it on a phone, connect the phone to the same Wi-Fi and open `http://<your computer's IP>:3001` after `npm run build && npm start -- -p 3001`.

## Pages

- `/` home
- `/villas` four villas with prices and galleries
- `/experiences` spa, pool, dining, culture, day trips
- `/booking` booking form with live price estimate

## Change things

| What | Where |
| --- | --- |
| Name, address, phone, menu links | `src/content/site.ts` |
| All other text, in both languages | `src/content/` |
| Photos (Unsplash, free commercial licence) | `src/content/photos.ts` |
| Colours and type sizes | top of `src/app/globals.css` |
| WhatsApp number, site address, Google indexing | `.env.local` (copy `.env.example`) |

## Before it becomes a real client site

- **Forms:** they are mocks. Connect a real API in `src/lib/submit.ts`; loading, success and error states already work.
- **WhatsApp:** with no number set, links open WhatsApp and let the visitor choose the contact. Set `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **Google:** indexing is off so a fictional business does not appear in search. Set `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- **Content:** replace the sample reviews and photos with the client's own, and remove the demo notice (`ui.demo` in `site.ts`).

## Deploy

Import the folder in Vercel as its own project (Root Directory: `teduh-escapes`) and set `NEXT_PUBLIC_SITE_URL`. No database is needed.
