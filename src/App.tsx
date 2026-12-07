import { Cart } from './components/Cart.tsx'
import { ProductList } from './components/ProductList.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import { useCart } from './hooks/useCart.ts'
import { PRODUCTS } from './products.ts'
import { useTheme } from './ThemeContext.tsx'

function App() {
  // The cart state lives here, in the closest parent of ProductList and Cart.
  // ProductList gets the function that adds, Cart gets the items.
  const { cart, total, addToCart, removeFromCart, changeQuantity } = useCart()
  const { theme } = useTheme()

  return (
    <div className={`page theme-${theme}`}>
      <main className="app">
        <header className="top-bar">
          <h1>Mini Shop</h1>
          <ThemeToggle />
        </header>
        <div className="layout">
          <ProductList products={PRODUCTS} onAdd={addToCart} />
          <Cart items={cart} total={total} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />
        </div>
      </main>
    </div>
  )
}

export default App
