import { search } from "./search";

export function solve(board) {
  const result = search(board, 2);

  return result?.solutions[0] ?? null;
}
