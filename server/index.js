import express from "express";
import { uploadDirectory, uploadRouter } from "./routes/upload.js";

const app = express();
const port = Number(process.env.PORT ?? 3002);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

app.disable("x-powered-by");

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/upload", uploadRouter);
app.use("/images/products", express.static(uploadDirectory));

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Неизвестный API-маршрут" });
});

app.use((error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const status =
    Number.isInteger(error.status) && error.status >= 400 && error.status <= 599
      ? error.status
      : 500;

  if (status >= 500) {
    console.error(error);
  }

  res.status(status).json({
    error:
      status >= 500
        ? "Внутренняя ошибка сервера"
        : error.message || "Некорректный запрос",
  });
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Image upload API listening on http://127.0.0.1:${port}`);
});