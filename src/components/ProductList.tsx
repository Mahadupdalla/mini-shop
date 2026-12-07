import { formatKes } from '../format.ts'
import type { Product } from '../types.ts'

type ProductListProps = {
  products: Product[]
  onAdd: (product: Product) => void
}

export function ProductList({ products, onAdd }: ProductListProps) {
  return (
    <section className="panel">
      <h2>Products</h2>
      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product">
            <span className="product-name">{product.name}</span>
            <span className="product-price">{formatKes(product.priceKes)}</span>
            <button type="button" className="add-button" onClick={() => onAdd(product)}>
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
