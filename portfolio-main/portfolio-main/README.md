the portfolio button on navigation bar is not workingThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Ask Me

Edit `utils/profile.ts` for résumé facts and featured projects. The server selects extra facts from `app/api/chat/knowledge.ts` using the visitor's question and most recent exchange. These summaries reflect the December 2026 GitHub review and Ansh's portfolio preferences. Update the relevant notes and matching terms when adding new work. Keep them suitable for public answers.

Ask Me selects context at request time. It does not fine-tune either model, import raw chat archives or automatically sync GitHub.

Set `GEMINI_API_KEY` and `NVIDIA_API_KEY` in `.env.local` next to `package.json`. The optional `GEMINI_MODEL` and `NVIDIA_MODEL` settings override the defaults shown in `.env.example`.

Restart `npm run dev` after changing the settings. For deployment, set the same server environment variables on the host. Keep keys out of the browser and source control.

The five suggested questions have local answers. For other questions, Ask Me sends the portfolio, question and up to four previous exchanges to Google Gemini first. Gemini has an 8-second request limit. If it fails before answering, NVIDIA gets 14 seconds. Visitors can stop a request or retry after 25 seconds of inactivity.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
