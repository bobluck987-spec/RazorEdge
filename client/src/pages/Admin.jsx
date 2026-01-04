import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { user } = useAuth();
  if (user.role !== 'admin') return <p className="p-4">Access denied</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Admin Panel</h1>
      <p>Here you can create, edit, and grade picks.</p>
    </div>
  );
}
