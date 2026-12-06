# LUPINVERSE

Official futuristic landing website for the LUPINVERSE digital ecosystem.

## Stack
- React + TypeScript + Vite
- Lucide icons
- Responsive CSS with dark/light theme
- No backend or paid service required

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.
5. In Vercel project **Settings → Domains**, add `lupinverse.site` and `www.lupinverse.site`.
6. Copy the exact DNS records Vercel displays and add/update only the matching root (`@`) and `www` records in Cloudflare.
7. Keep Cloudflare nameservers active. Do not switch to Vercel nameservers.
8. Initially set the Vercel web records to **DNS only** in Cloudflare while verifying. Keep existing MX/TXT email records.

## Subdomains
The project cards link to the planned destinations:
- movies.lupinverse.site
- ai.lupinverse.site
- apps.lupinverse.site
- games.lupinverse.site
- studio.lupinverse.site
- hub.lupinverse.site

Those hosts will only work after their own hosting projects are deployed and DNS records are configured. Until then, their links may show a browser error. This landing page does not claim those services are live.

The API and admin hostnames are intentionally not presented as public working services yet. Configure them only when their actual services exist, with appropriate access controls.

## Contact
Phone / WhatsApp: +48 699 530 153
WhatsApp URL: https://wa.me/48699530153

The displayed email is a suggested contact address only; create and configure that mailbox before relying on it.
