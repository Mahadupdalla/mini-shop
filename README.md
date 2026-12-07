# Mini Shop

A small shop page in React (Vite, TypeScript) where products can be added to a
cart and the cart total updates live, for the Delhi College "React Hooks and
state management" build.

| Light | Dark |
|---|---|
| ![The shop in light mode](screenshot.png) | ![The shop in dark mode](screenshot-dark.png) |

## What the app does

- Lists 6 products, each with an **Add to cart** button.
- The cart shows each item with its quantity and line total, and the **total** updates live.
- **Add**, **remove** and **change quantity** (+ and -). Taking the quantity below 1 removes the item.
- The cart is saved in `localStorage` and loaded back when the page opens.
- A **dark / light theme** button. The chosen theme is remembered too.

## How to run it

You need [Node.js](https://nodejs.org) 20 or newer.

```
git clone https://github.com/Mahadupdalla/mini-shop.git
cd mini-shop
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

## How the state is shared (lifting state up)

```
ThemeProvider             shares the theme through context
└── App                   calls useCart(): the cart state lives here
    ├── ThemeToggle       reads the theme with useTheme() (no props)
    ├── ProductList       props: products, onAdd
    └── Cart              props: items, total, onChangeQuantity, onRemove
```

`ProductList` needs to add to the cart and `Cart` needs to show it, so the cart
state is kept in their closest shared parent, `App`. `App` passes the add
function down to `ProductList` and the items down to `Cart`.

| File | What it does |
|---|---|
| `src/App.tsx` | Holds the cart (through `useCart`) and passes it down |
| `src/components/ProductList.tsx` | The products and their Add buttons |
| `src/components/Cart.tsx` | The cart items, quantity buttons, Remove and total |
| `src/hooks/useCart.ts` | Custom hook: the cart, its actions, and saving it |
| `src/hooks/useLocalStorage.ts` | Custom hook: `useState` that is also saved in `localStorage` |
| `src/cartReducer.ts` | The reducer: one `case` per cart action |
| `src/ThemeContext.ts` | The theme context and the `useTheme` hook |
| `src/components/ThemeProvider.tsx` | Provides the theme to the whole app |

## Each hook, in one sentence

| Hook | Where | What it does here |
|---|---|---|
| `useReducer` | `useCart.ts` | Holds the cart and changes it only through named actions (`added`, `removed`, `quantityChanged`) handled in `cartReducer`. |
| `useEffect` | `useCart.ts`, `useLocalStorage.ts` | Saves the value to `localStorage` after every render where it changed. |
| `useState` | `useLocalStorage.ts` | Remembers a value between renders, and loads its first value from `localStorage`. |
| `useContext` | `ThemeContext.ts` | Reads the shared theme, so no component has to pass it down as a prop. |
| `useCart` (custom) | `App.tsx` | Gives `App` the cart, the total and the three cart actions in one call. |
| `useLocalStorage` (custom) | `ThemeProvider.tsx` | Works like `useState`, but keeps the theme after a refresh. |
| `useTheme` (custom) | `App.tsx`, `ThemeToggle.tsx` | Returns the current theme and the function that switches it. |

Loading "on start" does not use an effect. `useReducer(cartReducer, undefined, loadCart)`
calls `loadCart` once, on the first render, so the cart is already filled in
before anything is drawn.

## Why state updates must be immutable

*This is the AI's answer to "explain why state updates must be immutable, with a small example".*

React decides whether to re-render by checking if the state is a **different
object** from before. It does not look inside the array.

```ts
// Wrong: the same array is changed and handed back.
cart.push(newItem)
setCart(cart)          // same array as before, so React sees "no change" and skips the re-render

// Right: a new array is made.
setCart([...cart, newItem])   // different array, so React re-renders and the screen updates
```

With `push`, the item is in the array, but the screen can stay the same. That
is why this app only uses `map`, `filter` and the spread `...`, which all
return new arrays or objects:

- add: `[...cart, { ...product, quantity: 1 }]`
- change quantity: `cart.map((item) => (item.id === id ? { ...item, quantity } : item))`
- remove: `cart.filter((item) => item.id !== id)`

## The dependency array: what would happen with `[]`?

*This is the AI's answer to "what would happen with `[]` instead?", about the effect in `useCart.ts`.*

```ts
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
}, [cart])
```

`[cart]` means "run this again every time `cart` changes", so every add, remove
and quantity change is saved.

With `[]` the effect would run **once**, after the first render, and never
again. It would save the cart as it was when the page opened, and nothing the
user did after that would be saved. After a refresh the cart would go back to
its old contents. The app would look fine until the refresh, which makes this
an easy bug to miss.

## AI tool and prompts

**Tool:** Claude (by Anthropic). It wrote the code one step at a time, ran
`npm run build` after each step, tested the app in a browser, and made the Git
commits (each one carries a `Co-Authored-By: Claude` line).

**Main prompt:** the project brief, given to the AI as the task:

> Build a small shop page in React where products can be added to a cart, with the cart total updating live. Product list and cart in separate components, with the cart state lifted up to their shared parent. Add, remove and change quantity, using immutable updates (no push or direct changes to state). A useEffect that saves the cart to localStorage, and loads it back on start. A custom hook (for example useCart or useLocalStorage). Optional: a dark/light theme with useContext, and useReducer for the cart actions.

**The two questions from the brief:**

> Explain why state updates must be immutable, with a small example.

> What would happen with `[]` instead of `[cart]` in this useEffect?

The answers are in the two sections above.

**How the AI built it, one commit per step:**

1. Set up the Vite `react-ts` project.
2. Product data and `ProductList`.
3. `Cart`, with the cart state in `App` (`useState`), and add to cart.
4. Remove and change quantity.
5. `useEffect` to save the cart, and loading it on start.
6. Moved the cart logic into the custom hooks `useCart` and `useLocalStorage`.
7. Replaced `useState` with `useReducer` for the cart actions.
8. The dark / light theme with `useContext`.
9. Styling for both themes and for phones.
10. Fixed a lint warning (below).

**One thing that had to be fixed:** the first theme file exported both a
component (`ThemeProvider`) and a hook (`useTheme`). `npm run lint` warned that
Vite's fast refresh only works when a file exports only components. The fix was
to split it into `ThemeContext.ts` (the context and the hook) and
`components/ThemeProvider.tsx` (the component).
