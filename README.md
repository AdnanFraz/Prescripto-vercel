# Prescripto - Vercel Monorepo (frontend + admin + serverless API)

This repository contains:
- frontend/  (Vite React app) served at `/`
- admin/     (Vite React admin app) served at `/admin`
- api/       (Vercel serverless functions) served at `/api/*`

Quick steps:
1. Inspect frontend/.env.production and admin/.env.production - they point `VITE_API_URL=/api`.
2. Push this repo to GitHub.
3. In Vercel, import this repository as a single project.
4. Set the environment variables in Vercel project settings (MONGODB_URI, JWT_SECRET, CLOUDINARY_*, RAZORPAY_*).
5. Deploy — Vercel will build frontend and admin and deploy serverless functions from `api/`.