
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Lists from './pages/Lists';
import { useAppSelector } from './hooks';

export default function App() {
  const user = useAppSelector(s => s.auth.user);
  return (
    <div className="min-h-screen flex flex-col bg-animated">
      <Header />
      <main className="flex-1 flex items-center justify-center p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<Home />} />
          <Route path="/lists" element={user ? <Lists /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </main>
    </div>
  );
}
