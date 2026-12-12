# Zoho Dev AI — Vercel project

A small ChatGPT-style web app for Zoho CRM development questions. It uses a server-side Next.js route to call the Groq Chat Completions API. The Groq key is never sent to the browser.

## Before you deploy

Only connect this app to an AI provider from a personal or company-approved environment. Your employer's policy explicitly blocks AI/ML services on the company laptop/network, so do not use Vercel as a proxy to bypass that restriction. Obtain IT approval before connecting the provider or entering company code/data.

## Deploy to Vercel

1. Put this project in a GitHub repository, or use Vercel's supported project import flow.
2. Import the repository into Vercel.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `GROQ_API_KEY`: your Groq API key
   - `GROQ_MODEL`: a model ID currently available to your Groq account (see https://console.groq.com/docs/models)
4. Redeploy after adding/changing environment variables.
5. Open the deployment URL and send a test prompt containing no confidential information.

Do not add the API key to source files, `NEXT_PUBLIC_*` variables, Git, or browser code.

## Local development (optional)

Requires Node.js 20+ and an environment where installing/running dependencies is permitted.

```bash
npm install
```

Copy `.env.example` to `.env.local`, fill in the values, then:

```bash
npm run dev
```

Open http://localhost:3000.

## Notes

- The app keeps conversation history in browser memory only; refreshing clears it.
- The API route limits each request to 30 messages and 12,000 characters per message.
- Free provider access, rate limits, model availability, and Vercel quotas can change.
- This is a starter project, not an enterprise-secured multi-user application. For broader use, add authentication, rate limiting, abuse controls, and appropriate data-retention/privacy review.
