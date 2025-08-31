
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import { login } from '../features/auth/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useAppDispatch();
  const nav = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = dispatch(login({ email, password })).payload as boolean;
    if (ok) nav('/home');
    else alert('Invalid credentials');
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form className="flex flex-col gap-3" onSubmit={onSubmit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="border p-2 rounded" />
        <button className="bg-purple-500 text-white px-4 py-2 rounded">Login</button>
      </form>
      <p className="text-sm mt-3">No account? <Link to="/register" className="text-pink-600">Register</Link></p>
    </div>
  );
}
