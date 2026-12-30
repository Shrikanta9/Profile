# Shrikant Adsule — Next.js Portfolio

Ready-to-deploy Next.js (App Router + Tailwind CSS) profile app built from Shrikant Adsule's resume.

## Adding Your Photo Later
1. Drop your photo into `public/images/photo.jpg`.
2. In `src/data/profile.ts`, change:
   ```ts
   photoPath: "/images/avatar-placeholder.svg",
   ```
   to:
   ```ts
   photoPath: "/images/photo.jpg",
   ```

## Local Development
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep defaults (`Framework Preset: Next.js`) and click **Deploy**.
