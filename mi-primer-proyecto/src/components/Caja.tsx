export function Caja({
  color,
  number,
}: {
  color: string;
  number: number;
}) {
  return (
    <div
      className={`p-4 rounded-lg m-4 shadow-md`}
      style={{ backgroundColor: color }}
    >
      <p className="text-4xl font-thin text-neutral-600">Esta es la caja número: {number}</p>
    </div>
  );
}
