import { useEffect, useState } from "react";
import { Card } from "../components/Card";
import { getSimpsons } from "../api/getSimpsons";
import type { ISimpson } from "../types/Simpsons";

export function Information() {
  const [simpsons, setSimpsons] = useState<ISimpson[]>([]);
  // paginacion

  useEffect(() => {
    const getSim = async () => {
      const data = await getSimpsons();
      setSimpsons(data);
    };
    getSim();
  }, []);

  return (
    <div className="w-full h-[calc(100vh-5rem)] mt-20 pb-20 pt-6 px-6 bg-neutral-100 overflow-x-hidden overflow-y-auto">
      <h1>Information page</h1>
      <div className="grid w-4/5 grid-cols-4 gap-6 m-auto">
        {simpsons.map((person, index) => (
          <Card
            name={person.name}
            phrase={person.phrases[0]}
            portrait_path={person.portrait_path}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
