# Yaa Creations website

Next.js (App Router) and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Configuration

Copy `.env.example` to `.env.local`.

- `ANTHROPIC_API_KEY` shows the "Ask Yaa AI" chat. Set it before building.
- `CONTACT_WEBHOOK_URL` receives contact form submissions as JSON.

## Editing content

- `src/lib/site.ts`: company details, services, products, industries, gallery photos
- `src/lib/posts.ts`: blog articles
- `src/lib/legal.json`: privacy policy and terms
- `public/team/`: photos

Old WordPress URLs are redirected in `next.config.ts`.
