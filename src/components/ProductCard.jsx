import { API_ORIGIN } from '../services/api';

function ProductCard({ product, onAddToCart, onDelete, canDelete, deleting }) {
  const image = product?.image
    ? `${API_ORIGIN}${product.image}`
    : 'https://placehold.co/800x500/e2e8f0/475569?text=Product';

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:border-gray-300">
      <div className="flex h-52 items-center justify-center overflow-hidden bg-gray-50 p-4">
        <img
          src={image}
          alt={product.productName}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-medium text-gray-800">{product.productName}</h3>
            <p className="mt-1 text-sm leading-6 text-gray-500">{product.description}</p>
          </div>
          <span className="rounded-md bg-gray-50 px-2.5 py-1 text-sm font-medium text-blue-600">
            Rs. {product.price}
          </span>
        </div>

        <div className={`grid gap-2 ${onAddToCart && canDelete ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          {onAddToCart ? (
            <button
              onClick={() => onAddToCart(product)}
              className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Add to Cart
            </button>
          ) : null}

          {canDelete ? (
            <button
              onClick={() => onDelete(product)}
              disabled={deleting}
              className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 text-sm disabled:opacity-60"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
