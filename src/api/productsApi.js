import { ApiError, request } from "./http";

const UPLOAD_TIMEOUT_MS = 30000;

function toProduct(item) {
  return {
    ...item,
    id: Number(item.id),
    categoryId: Number(item.categoryId),
    path: `/products/${item.id}`,
    description:
      item.description ??
      "Комплектующее с проверенными характеристиками и совместимостью для вашей сборки.",
  };
}

export async function fetchProducts(signal) {
  const items = await request("/products", { signal });
  return items.map(toProduct);
}

export async function fetchProductById(id, signal) {
  const item = await request(`/products/${encodeURIComponent(id)}`, { signal });
  return toProduct(item);
}

export async function uploadProductImage(file) {
  if (!(file instanceof Blob)) {
    throw new TypeError("Для загрузки необходимо передать файл изображения.");
  }

  const formData = new FormData();
  formData.append("image", file, "product-image");

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
    signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    if (!response.ok) {
      throw new ApiError(response.status);
    }
    throw new Error("Сервер вернул некорректный ответ при загрузке фото.");
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      typeof result?.error === "string" ? result.error : undefined,
    );
  }

  if (
    typeof result?.path !== "string" ||
    !result.path.startsWith("/images/products/") ||
    result.path.includes("..")
  ) {
    throw new Error("Сервер вернул некорректный путь к фото.");
  }

  return result.path;
}

async function prepareProductImage(product) {
  if (
    typeof product.image !== "string" ||
    !product.image.startsWith("data:image/")
  ) {
    return product;
  }

  const imageResponse = await fetch(product.image);
  if (!imageResponse.ok) {
    throw new Error("Не удалось подготовить фото для загрузки.");
  }

  const imageBlob = await imageResponse.blob();
  const imageFile = new File([imageBlob], "product-image", {
    type: imageBlob.type,
  });

  return {
    ...product,
    image: await uploadProductImage(imageFile),
  };
}

export async function createProduct(product) {
  const productWithImagePath = await prepareProductImage(product);
  const created = await request("/products", {
    method: "POST",
    body: JSON.stringify(productWithImagePath),
  });
  return toProduct(created);
}

export async function updateProduct(id, product) {
  const productWithImagePath = await prepareProductImage(product);
  const updated = await request(`/products/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(productWithImagePath),
  });
  return toProduct(updated);
}

export function deleteProduct(id) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
