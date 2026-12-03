import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { updateProduct } from "../../api/productsApi";
import { getErrorMessage } from "../../api/http";
import AdminPageHeader from "../../components/Admin/AdminPageHeader";
import ProductForm from "../../components/Admin/Products/ProductForm";
import ErrorMessage from "../../components/UI/ErrorMessage";
import LoadingMessage from "../../components/UI/LoadingMessage";
import SuccessPanel from "../../components/UI/SuccessPanel";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "../../components/UI/buttonStyles";
import { useCategories } from "../../hooks/useCategories";
import { useProduct } from "../../hooks/useProduct";

function getFormValues(product) {
  return {
    image: product.image ?? "",
    imageName: product.image ? "Текущее фото" : "",
    imageSource: "file",
    imageUrl: "",
    title: product.title ?? "",
    brand: product.brand ?? "",
    categoryId: String(product.categoryId ?? ""),
    price: String(product.price ?? ""),
    quantity: String(product.quantity ?? (product.inStock ? 1 : 0)),
    description: product.description ?? "",
  };
}

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    product,
    isLoading: isProductLoading,
    error: productError,
    isNotFound,
    refetch,
  } = useProduct(id);
  const categoryData = useCategories();
  const [updatedProduct, setUpdatedProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function handleSubmit(values) {
    setIsSaving(true);
    setSaveError("");

    try {
      setUpdatedProduct(await updateProduct(product.id, values));
    } catch (err) {
      setSaveError(`Не удалось сохранить изменения. ${getErrorMessage(err)}`);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="space-y-6">
      <AdminPageHeader
        title="Редактирование товара"
        description="Измените данные товара и сохраните обновления"
        backTo="/admin/products"
        backLabel="К списку товаров"
      />

      {isProductLoading || categoryData.isLoading ? (
        <LoadingMessage>Загрузка товара...</LoadingMessage>
      ) : isNotFound ? (
        <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
          <p className="text-sm text-gray-700">Товар не найден.</p>
          <Link
            to="/admin/products"
            className="inline-flex rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
          >
            К списку товаров
          </Link>
        </div>
      ) : productError ? (
        <ErrorMessage message={productError} onRetry={refetch} />
      ) : categoryData.error ? (
        <ErrorMessage
          message={categoryData.error}
          onRetry={categoryData.refetch}
        />
      ) : updatedProduct ? (
        <SuccessPanel title="Товар успешно обновлён">
          <p className="text-sm text-gray-700">{updatedProduct.title}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/products" className={primaryButtonClass}>
              К списку товаров
            </Link>
            <Link to={updatedProduct.path} className={secondaryButtonClass}>
              Открыть в каталоге
            </Link>
          </div>
        </SuccessPanel>
      ) : (
        <ProductForm
          categories={categoryData.categories}
          initialValues={getFormValues(product)}
          onSubmit={handleSubmit}
          isSaving={isSaving}
          submitError={saveError}
          submitLabel="Сохранить изменения"
          resetLabel="Сбросить изменения"
          onCancel={() => navigate("/admin/products")}
        />
      )}
    </section>
  );
}

export default AdminEditProduct;
