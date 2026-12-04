const days = [
  { day: 'Mon', due: 12 },
  { day: 'Tue', due: 8 },
  { day: 'Wed', due: 15 },
  { day: 'Thu', due: 6 },
  { day: 'Fri', due: 10 },
  { day: 'Sat', due: 4 },
  { day: 'Sun', due: 9 },
];

export default function ProgressChart() {
  const max = Math.max(...days.map(d => d.due));
  return (
    <div className="card">
      <h3 className="font-bold">7 Din Progress</h3>
      <div className="mt-4 space-y-3">
        {days.map(d => (
          <div key={d.day}>
            <div className="flex justify-between text-sm">
              <span>{d.day}</span><span>{d.due} Due</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-black rounded-full" style={{ width: `${(d.due / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t">
        <p className="text-sm">Streak: <b>5 din 🔥</b></p>
        <p className="text-sm mt-1">Mastered: <b>32 / 86</b></p>
        <div className="h-2 bg-gray-100 rounded-full mt-2 overflow-hidden">
          <div className="h-full bg-green-500" style={{ width: '37%' }} />
        </div>
      </div>
    </div>
  );
}