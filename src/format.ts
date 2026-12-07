// Show a number as money, for example 1250 -> "KES 1,250".
export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`
}
