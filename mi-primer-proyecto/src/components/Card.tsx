export function Card({
  name,
  phrase,
  portrait_path,
}: {
  name: string;
  phrase: string;
  portrait_path: string;
}) {
  return (
    <div className="p-6 bg-white shadow-md rounded-xl">
      <img
        className="w-32 h-32 m-auto mb-4 rounded-md shadow-md"
        loading="lazy"
        src={`https://cdn.thesimpsonsapi.com/200${portrait_path}`}
      />
      <p className="mb-4 text-3xl font-light text-center truncate text-neutral-900">{name}</p>
      <p className="text-sm text-center text-neutral-600">{phrase}</p>
    </div>
  );
}
