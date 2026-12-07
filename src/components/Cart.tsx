import { formatKes } from '../format.ts'
import type { CartItem } from '../types.ts'

type CartProps = {
  items: CartItem[]
}

export function Cart({ items }: CartProps) {
  // The total is worked out from the items on every render,
  // so it always matches what is in the cart.
  const total = items.reduce((sum, item) => sum + item.priceKes * item.quantity, 0)

  return (
    <section className="panel">
      <h2>Cart</h2>

      {items.length === 0 ? (
        <p className="empty-message">Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="cart-name">{item.name}</span>
              <span className="cart-quantity">x {item.quantity}</span>
              <span className="cart-line-total">{formatKes(item.priceKes * item.quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="cart-total">
        <span>Total</span>
        <strong>{formatKes(total)}</strong>
      </p>
    </section>
  )
}
