// One product in the shop.
export interface Product {
  id: number
  name: string
  priceKes: number
}

// One line in the cart: a product plus how many of it.
export interface CartItem extends Product {
  quantity: number
}
