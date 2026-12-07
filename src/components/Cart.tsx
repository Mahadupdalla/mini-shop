import { formatKes } from '../format.ts'
import type { CartItem } from '../types.ts'

type CartProps = {
  items: CartItem[]
  total: number
  onChangeQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
}

export function Cart({ items, total, onChangeQuantity, onRemove }: CartProps) {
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

              <span className="quantity">
                <button
                  type="button"
                  aria-label={`One less ${item.name}`}
                  onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`One more ${item.name}`}
                  onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </span>

              <span className="cart-line-total">{formatKes(item.priceKes * item.quantity)}</span>

              <button
                type="button"
                className="remove-button"
                aria-label={`Remove ${item.name} from the cart`}
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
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
