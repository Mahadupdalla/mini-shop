import { ProductList } from './components/ProductList.tsx'
import { PRODUCTS } from './products.ts'

function App() {
  return (
    <main className="app">
      <h1>Mini Shop</h1>
      <ProductList products={PRODUCTS} />
    </main>
  )
}

export default App
