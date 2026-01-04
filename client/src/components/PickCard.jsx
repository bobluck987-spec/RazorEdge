export default function PickCard({ pick }) {
  return (
    <div className="border rounded p-4 shadow mb-2">
      <h3 className="font-bold">
        {pick.sport}: {pick.matchup}
      </h3>
      <p>
        Type: {pick.type} | Odds: {pick.odds} | Status: {pick.status}
      </p>
      <p>Access: {pick.access}</p>
      <p className="text-sm italic">{pick.notes}</p>
    </div>
  );
}
