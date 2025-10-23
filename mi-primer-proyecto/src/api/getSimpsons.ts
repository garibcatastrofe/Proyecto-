import type { ISimpson } from "../types/Simpsons";
import { BASE_URL } from "./BASE_URL";

export async function getSimpsons(): Promise<ISimpson[]> {
  const data = await fetch(`${BASE_URL}/characters?page=1`);
  const res = await data.json();
  return res.results as ISimpson[];
}
