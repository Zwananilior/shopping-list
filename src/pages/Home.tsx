
import ItemCard from '../components/ItemCard';
import CartSummary from '../components/CartSummary';
import { useAppSelector } from '../hooks';

export default function Home() {
  const catalog = useAppSelector(s => s.items.catalog);
  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      <div className="md:col-span-2 space-y-4">
        <h2 className="text-xl font-bold text-white">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {catalog.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      </div>
      <div>
        <CartSummary />
      </div>
    </div>
  );
}
