import { useState } from 'react'
import { Cart } from './components/Cart.tsx'
import { ProductList } from './components/ProductList.tsx'
import { PRODUCTS } from './products.ts'
import type { CartItem, Product } from './types.ts'

function App() {
  // The cart state lives here, in the closest parent of ProductList and Cart.
  // ProductList gets the function that adds, Cart gets the items.
  const [cart, setCart] = useState<CartItem[]>([])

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

  return (
    <main className="app">
      <h1>Mini Shop</h1>
      <div className="layout">
        <ProductList products={PRODUCTS} onAdd={addToCart} />
        <Cart items={cart} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />
      </div>
    </main>
  )
}

export default App
