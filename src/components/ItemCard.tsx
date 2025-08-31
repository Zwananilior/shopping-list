
import { Item, addToCart } from '../features/items/itemsSlice';
import { useAppDispatch } from '../hooks';

export default function ItemCard({ item }: { item: Item }) {
  const dispatch = useAppDispatch();
  return (
    <div className="border rounded-xl p-4 bg-white shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <p className="text-sm text-gray-600">R{item.price.toFixed(2)}</p>
        </div>
        <button
          className="px-3 py-1 bg-pink-500 text-white rounded"
          onClick={() => dispatch(addToCart(item.id))}
        >
          Add
        </button>
      </div>
    </div>
  );
}
