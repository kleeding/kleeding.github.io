import { validateStoredData } from "./validateStoredData";

let STORAGE_KEY = "game:";

export function loadAppState(config) {
  if (typeof window === "undefined") {
    return {
      data: null,
      warning: "Browser storage is unavailable.",
    };
  }

  let rawData;

  try {
    rawData = window.localStorage.getItem(STORAGE_KEY + config.name + "geheh");
  } catch (error) {
    console.error("Unable to read Sudoku storage:", error);

    return {
      data: null,
      warning: "Unable to access browser storage.",
    };
  }

  if (rawData === null) {
    return {
      data: null,
      warning: null,
    };
  }

  let parsedData;

  try {
    parsedData = JSON.parse(rawData);
  } catch (error) {
    console.error("Unable to parse Sudoku storage:", error);

    return {
      data: null,
      warning: "Saved application data could not be read.",
    };
  }

  return validateStoredData(config, parsedData);
}

export function saveAppState(config, appState) {
  if (!config?.name) return false;

  if (typeof window === "undefined") {
    throw new Error("Browser storage is unavailable.");
  }

  const result = validateStoredData(config, appState);

  if (!result || !result.currentGame) {
    throw new Error("Cannot save invalid Sudoku application data.");
  }

  try {
    const json = JSON.stringify(result.currentGame);

    window.localStorage.setItem(STORAGE_KEY + config.name, json);

    return true;
  } catch (error) {
    console.error("Unable to save Sudoku storage:", error);

    throw new Error(
      "Unable to save your Sudoku progress. " +
        "Your current game is still available until you leave the page.",
    );
  }
}
