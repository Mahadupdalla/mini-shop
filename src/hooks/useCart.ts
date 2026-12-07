import type { CartItem, Product } from '../types.ts'
import { useLocalStorage } from './useLocalStorage.ts'

// A custom hook that holds the cart and everything that can be done to it.
export function useCart() {
  const [cart, setCart] = useLocalStorage<CartItem[]>('mini-shop-cart', [])

  function addToCart(product: Product) {
    setCart((current) => {
      const alreadyInCart = current.some((item) => item.id === product.id)

      if (alreadyInCart) {
        // map makes a new array, and the spread makes a new object for the changed item
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      // A new array with the new item at the end (no push)
      return [...current, { ...product, quantity: 1 }]
    })
  }

  function removeFromCart(id: number) {
    // filter makes a new array without the removed item
    setCart((current) => current.filter((item) => item.id !== id))
  }

  function changeQuantity(id: number, quantity: number) {
    // Going below 1 takes the item out of the cart
    if (quantity < 1) {
      removeFromCart(id)
      return
    }
    setCart((current) => current.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  const total = cart.reduce((sum, item) => sum + item.priceKes * item.quantity, 0)

  return { cart, total, addToCart, removeFromCart, changeQuantity }
}
