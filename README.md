# SAMSUL STORE - Render

Website toko mobile-first yang terhubung ke KOALASTORE.DIGI API.

## Endpoint yang dipakai

- GET /balance
- GET /products
- GET /products/{code}
- POST /checkout
- GET /orders
- POST /reports

## Jalankan lokal

```bash
npm install
copy .env.example .env
npm start
```

Isi `.env` dengan API key Koalastore.

## Deploy Render

1. Upload folder ini ke GitHub.
2. Buka Render > New > Web Service.
3. Connect repository GitHub.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Environment Variables:
   - `KOALASTORE_API_KEY`
   - `KOALASTORE_BASE_URL=https://koalastore.digital/api/v1`
