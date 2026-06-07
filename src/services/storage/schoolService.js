/**
 * schoolService.js
 * 
 * CRUD operations for schools data
 */

import uuid from 'react-native-uuid';
import { readJSON, writeJSON } from './fileSystemHelper';

const SCHOOLS_FILE = 'schools.json';

/**
 * Load all schools from storage
 */
export const getAllSchools = async () => {
  const data = await readJSON(SCHOOLS_FILE, { schools: [] });
  return data.schools || [];
};

/**
 * Add a new school
 */
export const addSchool = async (name) => {
  const schools = await getAllSchools();
  const newSchool = {
    id: uuid.v4(),
    name: name.trim(),
    createdAt: new Date().toISOString(),
  };
  schools.push(newSchool);
  await writeJSON(SCHOOLS_FILE, { schools });
  return newSchool;
};

/**
 * Update school name
 */
export const updateSchool = async (id, name) => {
  const schools = await getAllSchools();
  const index = schools.findIndex((s) => s.id === id);
  if (index === -1) return null;
  
  schools[index] = { ...schools[index], name: name.trim() };
  await writeJSON(SCHOOLS_FILE, { schools });
  return schools[index];
};

/**
 * Delete a school
 */
export const deleteSchool = async (id) => {
  const schools = await getAllSchools();
  const filtered = schools.filter((s) => s.id !== id);
  await writeJSON(SCHOOLS_FILE, { schools: filtered });
  return true;
};
