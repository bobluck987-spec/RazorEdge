import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-2">Welcome to Razor Edge</h1>
      <p>
        Data-driven sports betting picks, focused on underdogs and performance
        variance.
      </p>
      {user.role === 'guest' && (
        <p className="mt-2 font-semibold">
          Register or Login to see free picks!
        </p>
      )}
    </div>
  );
}
