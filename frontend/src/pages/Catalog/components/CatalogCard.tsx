import React, { useMemo } from "react";
import { Link } from "react-router-dom";

type RawFeatureObject = {
  label?: string | null;
  name?: string | null;
  value?: string | number | null;
  unit?: string | null;
};

type Feature = string | RawFeatureObject | null | undefined;

type NormalizedFeature = {
  label?: string;
  value: string;
  unit?: string;
};

type Product = {
  id: number;
  slug: string;
  name: string;
  coverImage?: string | null;
  price?: number | string | null;
  keyFeatures?: Feature[] | null;
  inStock?: boolean;
};

// ✅ ИСПРАВЛЕНИЕ: Используем другой, рабочий сервис для заглушек
const PLACEHOLDER_IMG = "https://placehold.co/400x300?text=No+image";

// ✅ СТАТИЧЕСКИЕ ДАННЫЕ ДЛЯ ТЕСТА
const MOCK_PRODUCT: Product = {
  id: 999,
  slug: "test-item",
  name: "Тестовый товар (Работает без API)",
  coverImage: null, // Оставили null, чтобы проверить загрузку новой заглушки
  price: 15500,
  inStock: true,
  keyFeatures: [
    { label: "Бренд", value: "Тест" },
    { label: "Вес", value: "2.5", unit: "кг" },
    { value: "Скрытая характеристика" }
  ]
};

const normalizeFeature = (feature: Feature): NormalizedFeature | null => {
  if (feature == null) return null;

  if (typeof feature === "string") {
    const trimmed = feature.trim();
    if (!trimmed) return null;
    return { value: trimmed };
  }

  if (typeof feature === "object") {
    const rawLabel = feature.label ?? feature.name ?? "";
    const rawValue =
      feature.value === undefined || feature.value === null
        ? ""
        : String(feature.value).trim();
    const rawUnit =
      feature.unit === undefined || feature.unit === null
        ? ""
        : String(feature.unit).trim();

    if (!rawValue) return null;

    const normalized: NormalizedFeature = {
      value: rawValue,
    };

    if (rawLabel) normalized.label = rawLabel;
    if (rawUnit) normalized.unit = rawUnit;

    return normalized;
  }

  return null;
};

// Сделали product необязательным, чтобы родительский компонент не ругался, если мы отключим передачу пропсов
const CatalogCard: React.FC<{ product?: Product }> = ({ product }) => {
  // Используем реальные данные из пропса, fallback — MOCK_PRODUCT
  const currentProduct = product ?? MOCK_PRODUCT;

  const imgSrc = currentProduct.coverImage ?? PLACEHOLDER_IMG;

  const priceNumber =
    typeof currentProduct.price === "number"
      ? currentProduct.price
      : typeof currentProduct.price === "string"
        ? Number(currentProduct.price)
        : NaN;

  const formattedPrice = Number.isFinite(priceNumber)
    ? `${priceNumber.toLocaleString("ru-RU")} ₸`
    : "—";

  const normalizedFeatures = useMemo(() => {
    return (
      currentProduct.keyFeatures
        ?.map((f) => normalizeFeature(f))
        .filter((f): f is NormalizedFeature => !!f)
        .slice(0, 3) ?? []
    );
  }, [currentProduct.keyFeatures]);

  return (
    <Link
      to={`/catalog/product/${currentProduct.slug}`}
      className="bg-white border border-gray-200 p-4 rounded-sm hover:shadow-lg transition flex flex-col h-full group"
      aria-label={currentProduct.name}
    >
      <div className="h-40 flex items-center justify-center mb-4 relative">
        <img
          src={imgSrc}
          alt={currentProduct.name ?? "product image"}
          className="max-h-full object-contain"
          loading="lazy"
        />
      </div>

      <h3 className="text-sm font-extrabold text-gray-800 leading-tight mb-3 group-hover:text-[#DB741F] transition-colors line-clamp-2">
        {currentProduct.name}
      </h3>

      {normalizedFeatures.length > 0 && (
        <div className="mb-3 space-y-1.5">
          {normalizedFeatures.map((nf, idx) => (
            <div key={idx} className="flex items-center text-xs gap-2">
              {nf.label && (
                <span className="text-gray-500 font-medium whitespace-nowrap">
                  {nf.label}:
                </span>
              )}

              <span
                className="text-gray-800 font-semibold truncate min-w-0 flex-1"
                title={`${nf.value}${nf.unit ? ` ${nf.unit}` : ""}`}
              >
                {nf.value}
                {nf.unit ? ` ${nf.unit}` : ""}
              </span>

            </div>
          ))}
        </div>
      )}

      <div className="mt-auto">
        <p className="text-lg font-bold text-gray-900 mb-3">{formattedPrice}</p>
        <button
          type="button"
          className={`w-full py-2 text-sm font-extrabold uppercase rounded-sm transition ${currentProduct.inStock === false
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-[#F58322] text-white hover:bg-[#DB741F]"
            }`}
          disabled={currentProduct.inStock === false}
        >
          {currentProduct.inStock === false ? "Нет в наличии" : "Купить"}
        </button>
      </div>
    </Link>
  );
};

export default CatalogCard;