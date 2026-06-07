/**
 * Student Data Schema
 *
 * This file documents the complete shape of a student record as stored in
 * data/students.json. It is used as a reference by all services and components.
 *
 * Do NOT import this object at runtime — it is documentation only.
 */

export const STUDENT_SCHEMA_EXAMPLE = {
  // ─── Identity ──────────────────────────────────────────────────────────────
  id:            'uuid-v4-string',        // unique identifier, auto-generated
  admissionDate: '2025-06-01',            // ISO date string
  status:        'active',               // 'active' | 'inactive'

  // ─── Personal Details ───────────────────────────────────────────────────────
  personal: {
    name:         'Arjun Kumar',
    gender:       'male',                 // 'male' | 'female' | 'other'
  },

  // ─── Academic Details ───────────────────────────────────────────────────────
  academic: {
    grade:       10,                      // number 1–10
    section:     'A',
    schoolName:  'Sri Vidya Matric School',
  },

  // ─── Parent / Guardian Contact ───────────────────────────────────────────────
  parent: {
    contacts: [
      {
        phone: '9876543210',           // Parent's phone number
        whatsapp: '9876543210',        // WhatsApp number (can be same or different)
        sameAsPhone: true,             // Whether WhatsApp is same as phone
      },
    ],
    address: '12, Anna Nagar, Chennai',  // Address
  },

  // ─── Fee Configuration ───────────────────────────────────────────────────────
  fees: {
    monthlyAmount: 1500,                  // INR, per month

    // One entry per month the student is enrolled
    paymentHistory: [
      {
        month:      '2025-06',            // 'YYYY-MM'
        amountDue:  1500,
        amountPaid: 1500,
        paidOn:     '2025-06-05',         // ISO date, or null if not paid
        mode:       'cash',               // 'cash' | 'online' | 'cheque'
        status:     'paid',               // 'paid' | 'pending' | 'partial'
        receiptNo:  'RCT-001',
      },
    ],
  },
};

/**
 * Creates a fresh empty student object with default values.
 * Populate the fields after calling this factory.
 */
export const createEmptyStudent = () => ({
  id:            null,
  admissionDate: new Date().toISOString().split('T')[0],
  status:        'active', // Default to active
  personal: {
    name:        '',
    gender:      '',
  },
  academic: {
    grade:      '',
    section:    '',
    schoolName: '',
  },
  parent: {
    contacts: [],
    address: '',
  },
  fees: {
    monthlyAmount:  0,
    paymentHistory: [],
  },
});
