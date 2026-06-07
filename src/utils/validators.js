/**
 * validators.js
 *
 * Form validation functions.
 * Each function returns { valid: boolean, error: string | null }.
 */

export const validateName = (name) => {
  if (!name || name.trim().length === 0)
    return { valid: false, error: 'Name is required.' };
  if (name.trim().length < 2)
    return { valid: false, error: 'Name must be at least 2 characters.' };
  return { valid: true, error: null };
};

export const validatePhone = (phone, required = true) => {
  if (!phone || phone.trim().length === 0) {
    if (required) {
      return { valid: false, error: 'Phone number is required.' };
    }
    return { valid: true, error: null };
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length !== 10)
    return { valid: false, error: 'Phone number must be 10 digits.' };
  return { valid: true, error: null };
};

export const validateGrade = (grade) => {
  const n = Number(grade);
  if (!grade && grade !== 0)
    return { valid: false, error: 'Grade is required.' };
  if (!Number.isInteger(n) || n < 1 || n > 10)
    return { valid: false, error: 'Grade must be between 1 and 10.' };
  return { valid: true, error: null };
};

export const validateFeeAmount = (amount) => {
  const n = Number(amount);
  if (isNaN(n) || n < 0)
    return { valid: false, error: 'Fee amount must be a positive number.' };
  if (n > 100000)
    return { valid: false, error: 'Fee amount cannot exceed ₹100,000.' };
  return { valid: true, error: null };
};

export const validateDateOfBirth = (dob) => {
  if (!dob) return { valid: false, error: 'Date of birth is required.' };
  const d = new Date(dob);
  if (isNaN(d.getTime()))
    return { valid: false, error: 'Invalid date format.' };
  if (d >= new Date())
    return { valid: false, error: 'Date of birth cannot be in the future.' };
  return { valid: true, error: null };
};

/**
 * Validate the full Add Student form.
 * Returns { valid: boolean, errors: { field: errorMessage } }
 */
export const validateStudentForm = (form) => {
  const errors = {};

  const nameResult = validateName(form.personal?.name);
  if (!nameResult.valid) errors['personal.name'] = nameResult.error;

  const gradeResult = validateGrade(form.academic?.grade);
  if (!gradeResult.valid) errors['academic.grade'] = gradeResult.error;

  // Phone numbers are optional now
  const fatherPhoneResult = validatePhone(form.parent?.fatherPhone, false);
  if (!fatherPhoneResult.valid) errors['parent.fatherPhone'] = fatherPhoneResult.error;

  const feeResult = validateFeeAmount(form.fees?.monthlyAmount);
  if (!feeResult.valid) errors['fees.monthlyAmount'] = feeResult.error;

  return { valid: Object.keys(errors).length === 0, errors };
};
