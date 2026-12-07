import { useEffect, useReducer } from 'react'
import { cartReducer } from '../cartReducer.ts'
import type { CartItem, Product } from '../types.ts'

const STORAGE_KEY = 'mini-shop-cart'

// Read the saved cart. useReducer calls this once, on the first render.
function loadCart(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// A custom hook that holds the cart and everything that can be done to it.
export function useCart() {
  // dispatch sends an action to cartReducer, which returns the new cart.
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart)

  // Save the cart after every render where the cart changed.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Storage can be full or blocked. The app still works for this visit.
    }
  }, [cart])

  const total = cart.reduce((sum, item) => sum + item.priceKes * item.quantity, 0)

  return {
    cart,
    total,
    addToCart: (product: Product) => dispatch({ type: 'added', product }),
    removeFromCart: (id: number) => dispatch({ type: 'removed', id }),
    changeQuantity: (id: number, quantity: number) =>
      dispatch({ type: 'quantityChanged', id, quantity }),
  }
}
