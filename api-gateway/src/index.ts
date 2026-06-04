import express from "express";
import { Request, Response } from "express";
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT :number = process.env.PORT ? Number(process.env.PORT) : 3000
const PORTVoiture:number = process.env.PORTVoiture ? Number(process.env.PORTVoiture) : 3001
const PORTSchiste :number = process.env.PORTVoiture ? Number(process.env.PORTVoiture) : 3022

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "API Gateway dsj" });
});

const proxyMiddleware = createProxyMiddleware<Request, Response>({
  target: `http://localhost:${PORTSchiste}/qcms`,
  changeOrigin: true,
});

app.use("/api", proxyMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});