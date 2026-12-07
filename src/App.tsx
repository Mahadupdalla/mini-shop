import { Cart } from './components/Cart.tsx'
import { ProductList } from './components/ProductList.tsx'
import { useCart } from './hooks/useCart.ts'
import { PRODUCTS } from './products.ts'

function App() {
  // The cart state lives here, in the closest parent of ProductList and Cart.
  // ProductList gets the function that adds, Cart gets the items.
  const { cart, total, addToCart, removeFromCart, changeQuantity } = useCart()

  return (
    <main className="app">
      <h1>Mini Shop</h1>
      <div className="layout">
        <ProductList products={PRODUCTS} onAdd={addToCart} />
        <Cart items={cart} total={total} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />
      </div>
    </main>
  )
}

export default App
