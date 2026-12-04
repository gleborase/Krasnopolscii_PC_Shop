import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const uploadDirectory = fileURLToPath(
  new URL("../../public/images/products/", import.meta.url),
);
const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE, files: 1 },
});

function createHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function detectImageExtension(buffer) {
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return ".jpg";
  }

  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    )
  ) {
    return ".png";
  }

  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return ".webp";
  }

  return null;
}

function parseUpload(req, res, next) {
  upload.single("image")(req, res, (error) => {
    if (!error) {
      next();
      return;
    }

    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        next(createHttpError(413, "Размер файла не должен превышать 5 МБ"));
        return;
      }

      next(createHttpError(400, "Загрузите один файл в поле image"));
      return;
    }

    next(error);
  });
}

router.post("/", parseUpload, async (req, res) => {
  if (!req.file) {
    throw createHttpError(400, "Необходимо выбрать файл image");
  }

  const extension = detectImageExtension(req.file.buffer);
  if (!extension) {
    throw createHttpError(415, "Допустимы только изображения JPEG, PNG или WebP");
  }

  await mkdir(uploadDirectory, { recursive: true });

  const filename = `product-${Date.now()}-${randomBytes(8).toString("hex")}${extension}`;
  await writeFile(path.join(uploadDirectory, filename), req.file.buffer, {
    flag: "wx",
  });

  res.status(201).json({ path: `/images/products/${filename}` });
});

export { router as uploadRouter, uploadDirectory };