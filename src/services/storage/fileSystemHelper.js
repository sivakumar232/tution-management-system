/**
 * fileSystemHelper.js
 *
 * Low-level wrapper around expo-file-system for reading and writing JSON files.
 * All paths are relative to the app's document directory (persistent, survives restarts).
 */

import * as FileSystem from 'expo-file-system';

const BASE_DIR = FileSystem.documentDirectory + 'data/';

/** Ensure the /data/ directory exists. Call once at app boot. */
export const ensureDataDirectory = async () => {
  const info = await FileSystem.getInfoAsync(BASE_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(BASE_DIR, { intermediates: true });
  }
};

/**
 * Read a JSON file from the app's document directory.
 * Returns the parsed object, or `fallback` if the file does not exist.
 */
export const readJSON = async (filename, fallback = {}) => {
  try {
    const path = BASE_DIR + filename;
    const info = await FileSystem.getInfoAsync(path);
    if (!info.exists) return fallback;
    const raw = await FileSystem.readAsStringAsync(path);
    return JSON.parse(raw);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return fallback;
  }
};

/**
 * Write a JSON-serialisable object to a file in the app's document directory.
 * The file is created if it does not exist; overwritten otherwise.
 */
export const writeJSON = async (filename, data) => {
  try {
    const path = BASE_DIR + filename;
    await FileSystem.writeAsStringAsync(path, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    throw new Error(`Failed to save data: ${error.message}`);
  }
};
