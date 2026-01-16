import type { Question } from "./types";

const BASE_URL = "http://localhost:3001";

export async function fetchQuestions(): Promise<Question[]> {
  const res = await fetch(`${BASE_URL}/questions`);
  if (!res.ok) throw new Error("Failed to fetch questions");

  return res.json();
}
