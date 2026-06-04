import express from "express";
import { Request, Response } from "express";
import { createProxyMiddleware } from 'http-proxy-middleware';
import { checkAuth } from "./middleware/checkAuth";

const app = express();

const PORT :number = process.env.PORT ? Number(process.env.PORT) : 3000
const PORTVoiture:number = process.env.PORTVoiture ? Number(process.env.PORTVoiture) : 1992
const PORTSchiste :number = process.env.PORTSchiste ? Number(process.env.PORTSchiste) : 3022
const PORTAuth :number = process.env.PORTAuth ? Number(process.env.PORTAuth) : 3002


app.get("/", (_req, res) => {
  res.json({ message: "API Gateway dsj" });
});


const proxyVoiture = createProxyMiddleware<Request, Response>({
  target: `http://localhost:${PORTVoiture}`,
  changeOrigin: true,
});

const proxyAuth = createProxyMiddleware<Request, Response>({
  target: `http://localhost:${PORTAuth}`,
  changeOrigin: true,
});



const proxyMiddleware = createProxyMiddleware<Request, Response>({
  target: `http://localhost:${PORTSchiste}`,
  changeOrigin: true,
});


app.use("/api/auth", proxyAuth);
app.use("/api/schiste", proxyMiddleware);
app.use("/api/voiture",checkAuth, proxyVoiture)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});