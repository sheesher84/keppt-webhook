# Keppt Webhook – Postmark Email Handler

This project is a serverless function deployed to [Vercel](https://vercel.com) that handles inbound emails from [Postmark](https://postmarkapp.com) for the [Keppt](https://keppt.app) platform.

## 📬 Purpose

When a user sends a receipt to their `@keppt.app` address, Postmark forwards the email here. This webhook:

- Accepts the incoming email
- Extracts sender, subject, body, attachments
- Parses receipt data (vendor, amount, date)
- Stores structured data in a Supabase database
- Stores attachments (optional) in Supabase Storage

## ⚙️ Technologies Used

- Node.js (Vercel Serverless Function)
- [Postmark Inbound Webhook](https://postmarkapp.com/developer/user-guide/inbound-email/overview)
- [Supabase](https://supabase.com) (Postgres DB + file storage)
- [OpenAI API](https://platform.openai.com) (optional GPT-powered parsing)
- Vercel (CI/CD + cloud hosting)

## 🚀 Endpoints

| Method | Path                     | Description                   |
|--------|--------------------------|-------------------------------|
| POST   | `/api/postmark-handler`  | Handles Postmark email events |

> ✅ Only POST requests from Postmark will be accepted.

## 🔐 Environment Variables

To function correctly, the following env vars must be set in Vercel:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
LLM_API_KEY=your-llm-api-key
LLM_API_URL=https://api.openai.com/v1/chat/completions
OCR_SPACE_API_KEY=your-ocr-space-api-key
```
