import { useState } from "react";
import { Link } from "react-router-dom";
import AdminPageHeader from "../../components/Admin/AdminPageHeader";
import ProductForm from "../../components/Admin/Products/ProductForm";
import ErrorMessage from "../../components/UI/ErrorMessage";
import LoadingMessage from "../../components/UI/LoadingMessage";
import SuccessPanel from "../../components/UI/SuccessPanel";
import {
  accentButtonClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "../../components/UI/buttonStyles";
import { createProduct } from "../../api/productsApi";
import { getErrorMessage } from "../../api/http";
import { useCategories } from "../../hooks/useCategories";
import { getCategoryName } from "../../utils/productCategories";
import { formatPrice } from "../../utils/formatPrice";

function AdminAddProduct() {
  const { categories, isLoading, error, refetch } = useCategories();
  const [savedProduct, setSavedProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  async function handleSubmit(product) {
    setIsSaving(true);
    setSaveError(null);

    try {
      setSavedProduct(await createProduct(product));
    } catch (err) {
      setSaveError(`Не удалось сохранить товар. ${getErrorMessage(err)}`);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="space-y-6">
      <AdminPageHeader
        title="Добавление товара"
        description="Заполните данные нового товара интернет-магазина PC Shop"
        backTo="/admin/products"
        backLabel="К списку товаров"
      />

      {isLoading ? (
        <LoadingMessage>Загрузка категорий...</LoadingMessage>
      ) : error ? (
        <ErrorMessage message={error} onRetry={refetch} />
      ) : savedProduct ? (
        <SuccessPanel title="Товар добавлен в каталог">
          {savedProduct.image && (
            <img
              src={savedProduct.image}
              alt={savedProduct.title}
              className="size-32 rounded-lg border border-gray-200 bg-white object-contain"
            />
          )}

          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-gray-500">Наименование</dt>
              <dd className="font-medium text-gray-900">{savedProduct.title}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Бренд</dt>
              <dd className="font-medium text-gray-900">{savedProduct.brand}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Категория</dt>
              <dd className="font-medium text-gray-900">
                {getCategoryName(savedProduct.categoryId, categories)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Стоимость</dt>
              <dd className="font-medium text-gray-900">
                {formatPrice(savedProduct.price)}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Количество</dt>
              <dd className="font-medium text-gray-900">
                {savedProduct.quantity} шт.
                {savedProduct.inStock ? "" : " (нет в наличии)"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500">Описание</dt>
              <dd className="whitespace-pre-line text-gray-900">
                {savedProduct.description}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3">
            <Link to="/admin/products" className={primaryButtonClass}>
              К списку товаров
            </Link>
            <Link to={savedProduct.path} className={secondaryButtonClass}>
              Открыть в каталоге
            </Link>
            <button
              type="button"
              onClick={() => setSavedProduct(null)}
              className={accentButtonClass}
            >
              Добавить ещё
            </button>
          </div>
        </SuccessPanel>
      ) : (
        <ProductForm
          categories={categories}
          onSubmit={handleSubmit}
          isSaving={isSaving}
          submitError={saveError}
        />
      )}
    </section>
  );
}

export default AdminAddProduct;
