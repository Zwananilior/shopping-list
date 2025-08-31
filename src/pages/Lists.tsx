
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { addList, deleteList } from '../features/lists/listsSlice';

export default function Lists() {
  const [name, setName] = useState('Groceries');
  const [category, setCategory] = useState('General');
  const lists = useAppSelector(s => s.lists.data);
  const dispatch = useAppDispatch();

  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4">Your Lists</h2>
      <form className="flex gap-2 mb-4" onSubmit={(e)=>{e.preventDefault(); dispatch(addList({ name, category }));}}>
        <input className="border p-2 rounded flex-1" value={name} onChange={e=>setName(e.target.value)} placeholder="List name" />
        <input className="border p-2 rounded" value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category" />
        <button className="bg-purple-600 text-white px-4 rounded">Add</button>
      </form>

      <ul className="space-y-2">
        {lists.map(l => (
          <li key={l.id} className="border p-3 rounded flex items-center justify-between">
            <div>
              <div className="font-semibold">{l.name}</div>
              <div className="text-sm text-gray-600">{l.category} • {new Date(l.createdAt).toLocaleString()}</div>
            </div>
            <button className="text-sm bg-gray-200 px-3 py-1 rounded" onClick={()=>dispatch(deleteList(l.id))}>Delete</button>
          </li>
        ))}
        {lists.length===0 && <p className="text-sm text-gray-600">No lists yet — create one above.</p>}
      </ul>
    </div>
  );
}
