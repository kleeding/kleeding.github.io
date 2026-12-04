import { useEffect } from "react";

export function useKeyboardInput({
  config,
  selectedCell,
  selectCell,
  enterValue,
  eraseCell,
  toggleNoteMode,
  enabled = true,
}) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    function handleKeyDown(event) {
      // Do not intercept keys whilst typing into another input.
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      const key = event.key;

      const normalisedKey = key.toUpperCase();
      const validKeys = config.valid_digits.map((item) =>
        String(item).toUpperCase(),
      );

      if (validKeys.includes(normalisedKey)) {
        event.preventDefault();
        const value = isNaN(normalisedKey)
          ? normalisedKey
          : Number(normalisedKey);
        enterValue(value);
        return;
      }

      // Delete or erase.
      if (key === "Backspace" || key === "Delete") {
        event.preventDefault();
        eraseCell();
        return;
      }

      // Toggle notes mode.
      if (key.toLowerCase() === "n" && key.length === 1) {
        event.preventDefault();
        toggleNoteMode();
        return;
      }

      // Cell navigation.
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
        return;
      }

      event.preventDefault();

      const currentRow = selectedCell?.row ?? 0;
      const currentCol = selectedCell?.col ?? 0;

      let nextRow = currentRow;
      let nextCol = currentCol;

      switch (key) {
        case "ArrowUp":
          nextRow = (currentRow + config.grid_size - 1) % config.grid_size;
          break;

        case "ArrowDown":
          nextRow = (currentRow + 1) % config.grid_size;
          break;

        case "ArrowLeft":
          nextCol = (currentCol + config.grid_size - 1) % config.grid_size;
          break;

        case "ArrowRight":
          nextCol = (currentCol + 1) % config.grid_size;
          break;

        default:
          return;
      }

      selectCell(nextRow, nextCol);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    config,
    selectedCell,
    selectCell,
    enterValue,
    eraseCell,
    toggleNoteMode,
    enabled,
  ]);
}
