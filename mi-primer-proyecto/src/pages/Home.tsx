import { Caja } from "../components/Caja";
import { cajaArray } from "../data/cajaArray";

export function Home() {
  return (
    <div className="w-full h-[calc(100vh-5rem)] mt-20 bg-neutral-100 overflow-x-hidden overflow-y-auto">
      <h1 className="m-6">Home page</h1>
      {cajaArray.map((caja, index) => (
        <Caja color={caja.color} number={index + 1} />
      ))}
    </div>
  );
}
