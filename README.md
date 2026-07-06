# Business Growth Assessment

Touchscreen kiosk demo with Groq AI-powered business analysis.

## Local development

```bash
npm install
cp .env.example .env   # add GROQ_API_KEY
npm run dev
```

- Frontend: http://localhost:4001
- API: http://localhost:4000

## Deploy on Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variable: `GROQ_API_KEY`
4. Deploy — Vercel builds the Vite app and runs `/api` serverless functions

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Yes | API key from console.groq.com |
| `GROQ_MODEL` | No | Default: `openai/gpt-oss-120b` |
