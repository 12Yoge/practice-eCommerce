import Koa from "koa";
import cors from "@koa/cors";
import dotenv from "dotenv";
import bodyParser from "@koa/bodyparser";
import routes from "./routes/index.js";
import serve from "koa-static";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

dotenv.config();

const app = new Koa();
const PORT = process.env.PORT || 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Middlewares ---
app.use(cors());
app.use(bodyParser());
app.use(routes);

// --- Serve static React build ---
app.use(serve(path.join(__dirname, "../client/build")));

// --- Fallback for SPA (only if not /api/*) ---
app.use(async (ctx) => {
  if (ctx.path.startsWith("/api")) return;
  ctx.type = "html";
  ctx.body = fs.createReadStream(
    path.join(__dirname, "../client/build/index.html")
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
