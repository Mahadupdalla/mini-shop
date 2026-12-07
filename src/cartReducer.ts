import type { CartItem, Product } from './types.ts'

// Every action the cart understands. Each one has a name (type) and its data.
export type CartAction =
  | { type: 'added'; product: Product }
  | { type: 'removed'; id: number }
  | { type: 'quantityChanged'; id: number; quantity: number }

// The reducer takes the current cart and an action, and returns the NEW cart.
// It never changes the cart it was given.
export function cartReducer(cart: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'added': {
      const alreadyInCart = cart.some((item) => item.id === action.product.id)

      if (alreadyInCart) {
        // map makes a new array, and the spread makes a new object for the changed item
        return cart.map((item) =>
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      // A new array with the new item at the end (no push)
      return [...cart, { ...action.product, quantity: 1 }]
    }

    case 'removed':
      // filter makes a new array without the removed item
      return cart.filter((item) => item.id !== action.id)

    case 'quantityChanged':
      // Going below 1 takes the item out of the cart
      if (action.quantity < 1) {
        return cart.filter((item) => item.id !== action.id)
      }
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item,
      )
  }
}
