import express from "express";
import cors from "cors";
import axios from "axios";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.KOALASTORE_BASE_URL || "https://koalastore.digital/api/v1";
const API_KEY = process.env.KOALASTORE_API_KEY;

if (!API_KEY) console.warn("PERINGATAN: KOALASTORE_API_KEY belum diisi.");

const koala = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { "X-API-Key": API_KEY || "", "Content-Type": "application/json" }
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

function cleanParams(query) {
  const params = {};
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") params[key] = value;
  }
  return params;
}

async function proxyGet(req, res, path) {
  try {
    const response = await koala.get(path, { params: cleanParams(req.query) });
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { success: false, message: err.message });
  }
}

async function proxyPost(req, res, path) {
  try {
    const response = await koala.post(path, req.body);
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { success: false, message: err.message });
  }
}

app.get("/api/balance", (req, res) => proxyGet(req, res, "/balance"));
app.get("/api/products", (req, res) => proxyGet(req, res, "/products"));
app.get("/api/products/:code", (req, res) => proxyGet(req, res, `/products/${encodeURIComponent(req.params.code)}`));
app.get("/api/products/:code/variants/:variant/terms", (req, res) =>
  proxyGet(req, res, `/products/${encodeURIComponent(req.params.code)}/variants/${encodeURIComponent(req.params.variant)}/terms`)
);
app.post("/api/checkout", (req, res) => proxyPost(req, res, "/checkout"));
app.get("/api/orders", (req, res) => proxyGet(req, res, "/orders"));
app.post("/api/reports", (req, res) => proxyPost(req, res, "/reports"));

app.listen(PORT, () => console.log(`SAMSUL STORE running on port ${PORT}`));
