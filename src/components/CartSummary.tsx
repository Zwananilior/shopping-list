
import { useAppDispatch, useAppSelector } from '../hooks';
import { removeFromCart, clearCart } from '../features/items/itemsSlice';

export default function CartSummary() {
  const { cart, catalog } = useAppSelector(s => s.items);
  const dispatch = useAppDispatch();

  const entries = Object.entries(cart);
  const total = entries.reduce((sum, [id, qty]) => {
    const item = catalog.find(i => i.id === Number(id));
    return sum + (item ? item.price * qty : 0);
  }, 0);

  return (
    <div className="border rounded-2xl p-4 bg-white shadow">
      <h3 className="text-lg font-semibold mb-3">Your Cart</h3>
      {entries.length === 0 && <p className="text-sm text-gray-600">Cart is empty.</p>}
      <ul className="space-y-2">
        {entries.map(([id, qty]) => {
          const item = catalog.find(i => i.id === Number(id));
          if (!item) return null;
          return (
            <li key={id} className="flex justify-between items-center">
              <span>{item.name} × {qty}</span>
              <div className="flex items-center gap-3">
                <span>R{(item.price * qty).toFixed(2)}</span>
                <button
                  className="text-sm px-2 py-1 bg-gray-200 rounded"
                  onClick={() => dispatch(removeFromCart(Number(id)))}
                >
                  Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex justify-between items-center font-semibold">
        <span>Total</span>
        <span>R{total.toFixed(2)}</span>
      </div>
      <button
        className="mt-3 w-full bg-purple-600 text-white py-2 rounded"
        onClick={() => dispatch(clearCart())}
      >Clear Cart</button>
    </div>
  );
}
