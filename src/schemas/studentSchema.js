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
    dateOfBirth:  '2010-05-14',           // ISO date string
    gender:       'male',                 // 'male' | 'female' | 'other'
    bloodGroup:   'B+',
  },

  // ─── Academic Details ───────────────────────────────────────────────────────
  academic: {
    grade:       10,                      // number 1–10
    section:     'A',
    schoolName:  'Sri Vidya Matric School',
    subjects:    ['Mathematics', 'Physics', 'Chemistry'],
  },

  // ─── Contact ─────────────────────────────────────────────────────────────────
  contact: {
    address:  '12, Anna Nagar, Chennai',
    city:     'Chennai',
    pincode:  '600040',
  },

  // ─── Parent / Guardian Details ───────────────────────────────────────────────
  parent: {
    fatherName:       'Ramesh Kumar',
    fatherPhone:      '9876543210',        // 10-digit, no +91
    fatherWhatsapp:   '9876543210',
    motherName:       'Priya Kumar',
    motherPhone:      '9123456789',
    motherWhatsapp:   '9123456789',
    emergencyContact: '9876543210',
  },

  // ─── Fee Configuration ───────────────────────────────────────────────────────
  fees: {
    monthlyAmount: 1500,                  // INR, per month
    concession:    0,                     // INR reduction from monthly amount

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
  status:        'active',
  personal: {
    name:        '',
    dateOfBirth: '',
    gender:      '',
    bloodGroup:  '',
  },
  academic: {
    grade:      '',
    section:    '',
    schoolName: '',
    subjects:   [],
  },
  contact: {
    address: '',
    city:    '',
    pincode: '',
  },
  parent: {
    fatherName:       '',
    fatherPhone:      '',
    fatherWhatsapp:   '',
    motherName:       '',
    motherPhone:      '',
    motherWhatsapp:   '',
    emergencyContact: '',
  },
  fees: {
    monthlyAmount:  0,
    concession:     0,
    paymentHistory: [],
  },
});
