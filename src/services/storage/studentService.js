/**
 * studentService.js
 *
 * CRUD operations for student records.
 * All data is persisted in students.json inside the app's document directory.
 */

import uuid from 'react-native-uuid';
import { readJSON, writeJSON } from './fileSystemHelper';

const FILE = 'students.json';
const DEFAULT = { students: [] };

// ─── Read ─────────────────────────────────────────────────────────────────────

/** Return the full list of all students. */
export const getAllStudents = async () => {
  const data = await readJSON(FILE, DEFAULT);
  return data.students || [];
};

/** Return a single student by their UUID. Returns null if not found. */
export const getStudentById = async (id) => {
  const students = await getAllStudents();
  return students.find((s) => s.id === id) || null;
};

/** Return all students belonging to a specific grade. */
export const getStudentsByGrade = async (grade) => {
  const students = await getAllStudents();
  return students.filter((s) => Number(s.academic?.grade) === Number(grade));
};

// ─── Write ────────────────────────────────────────────────────────────────────

/** Add a new student. Auto-assigns a UUID. Returns the saved student object. */
export const addStudent = async (studentData) => {
  const students = await getAllStudents();
  const newStudent = {
    ...studentData,
    id: uuid.v4(),
    admissionDate: studentData.admissionDate || new Date().toISOString().split('T')[0],
    status: 'active',
  };
  students.push(newStudent);
  await writeJSON(FILE, { students });
  return newStudent;
};

/** Update an existing student by ID. Returns the updated student or null. */
export const updateStudent = async (id, updatedFields) => {
  const students = await getAllStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return null;
  students[index] = { ...students[index], ...updatedFields };
  await writeJSON(FILE, { students });
  return students[index];
};

/** Delete a student by ID. Returns true if deleted, false if not found. */
export const deleteStudent = async (id) => {
  const students = await getAllStudents();
  const filtered = students.filter((s) => s.id !== id);
  if (filtered.length === students.length) return false;
  await writeJSON(FILE, { students: filtered });
  return true;
};

// ─── Fee helpers ──────────────────────────────────────────────────────────────

/**
 * Append a payment entry to a student's paymentHistory.
 * Returns the updated student.
 */
export const recordPayment = async (studentId, paymentEntry) => {
  const student = await getStudentById(studentId);
  if (!student) return null;

  // Add full timestamp to payment entry
  const entryWithTimestamp = {
    ...paymentEntry,
    paidOn: paymentEntry.paidOn || new Date().toISOString(), // Full ISO timestamp
  };

  const history = student.fees?.paymentHistory || [];
  // Replace existing entry for the same month, or append new
  const existingIdx = history.findIndex((p) => p.month === paymentEntry.month);
  if (existingIdx >= 0) {
    history[existingIdx] = entryWithTimestamp;
  } else {
    history.push(entryWithTimestamp);
  }

  return updateStudent(studentId, {
    fees: { ...student.fees, paymentHistory: history },
  });
};
