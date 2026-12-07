import { formatKes } from '../format.ts'
import type { CartItem } from '../types.ts'

type CartProps = {
  items: CartItem[]
  onChangeQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
}

export function Cart({ items, onChangeQuantity, onRemove }: CartProps) {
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
