export default function SlotSelector({ date, onSelect }) {
  const slots = [
    "06:00", "07:00", "08:00", "09:00",
    "16:00", "17:00", "18:00", "19:00",
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mt-4">
      {slots.map((s) => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          className="border p-4 hover:bg-green-200 rounded"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
