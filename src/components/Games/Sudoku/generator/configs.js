import {
  SMALL_SUDOKU_BASE_GRID,
  MINI_SUDOKU_BASE_GRID,
  SUDOKU_BASE_GRID,
  BIG_SUDOKU_BASE_GRID,
} from "./baseGrids";

export const GENERATOR_CONFIG = Object.freeze({
  maxSolutions: 2,
});

export function getConfig(name = "sudoku") {
  switch (name) {
    case "small sudoku":
      return SMALL_SUDOKU_CONFIG;
    case "mini sudoku":
      return MINI_SUDOKU_CONFIG;
    case "sudoku":
      return SUDOKU_CONFIG;
    case "big sudoku":
      return BIG_SUDOKU_CONFIG;
    default:
      return SUDOKU_CONFIG;
  }
}

const SMALL_SUDOKU_CONFIG = {
  name: "small_sudoku",
  grid_size: 4,
  box_rows: 2,
  box_cols: 2,
  valid_digits: [1, 2, 3, 4],
  empty_cell: 0,
  base_grid: SMALL_SUDOKU_BASE_GRID,
};

const MINI_SUDOKU_CONFIG = {
  name: "mini_sudoku",
  grid_size: 6,
  box_rows: 3,
  box_cols: 2,
  valid_digits: [1, 2, 3, 4, 5, 6],
  empty_cell: 0,
  base_grid: MINI_SUDOKU_BASE_GRID,
};

const SUDOKU_CONFIG = {
  name: "sudoku",
  grid_size: 9,
  box_rows: 3,
  box_cols: 3,
  valid_digits: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  empty_cell: 0,
  base_grid: SUDOKU_BASE_GRID,
};

const BIG_SUDOKU_CONFIG = {
  name: "big_sudoku",
  grid_size: 16,
  box_rows: 4,
  box_cols: 4,
  valid_digits: [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F", "G"],
  empty_cell: 0,
  base_grid: BIG_SUDOKU_BASE_GRID,
};
