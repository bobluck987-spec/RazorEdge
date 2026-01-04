import { useEffect, useState } from 'react';
import PickCard from '../components/PickCard';
import { useAuth } from '../context/AuthContext';

export default function Picks() {
  const { user } = useAuth();
  const [picks, setPicks] = useState([]);

  useEffect(() => {
    fetch('/api/picks')
      .then((res) => res.json())
      .then((data) => setPicks(data));
  }, []);

  const visiblePicks = picks.filter(
    (pick) =>
      pick.access === 'free' || user.role === 'premium' || user.role === 'admin'
  );

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Picks</h1>
      {visiblePicks.map((pick) => (
        <PickCard key={pick.id} pick={pick} />
      ))}
    </div>
  );
}
