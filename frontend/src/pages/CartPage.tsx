import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, getTotal } = useCart()

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-8 text-primary-700">Shopping Cart</h1>
      {items.length === 0 ? (
        <p className="text-secondary-500">Your cart is empty</p>
      ) : (
        <div>
          <p className="text-secondary-500">Total items: {items.length}</p>
          <p className="text-lg font-bold mt-4 text-accent">Total: ${getTotal().toFixed(2)}</p>
        </div>
      )}
    </div>
  )
}
