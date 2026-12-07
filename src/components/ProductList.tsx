import { formatKes } from '../format.ts'
import type { Product } from '../types.ts'

type ProductListProps = {
  products: Product[]
}

export function ProductList({ products }: ProductListProps) {
  return (
    <section className="panel">
      <h2>Products</h2>
      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product">
            <span className="product-name">{product.name}</span>
            <span className="product-price">{formatKes(product.priceKes)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
