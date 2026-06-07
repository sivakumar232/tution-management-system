import {
  validateName,
  validatePhone,
  validateGrade,
  validateFeeAmount,
  validateDateOfBirth,
  validateStudentForm,
} from '../../src/utils/validators';

describe('validators', () => {
  // ── validateName ──────────────────────────────────────────────────────────
  describe('validateName', () => {
    it('accepts a valid name', () => {
      expect(validateName('Arjun Kumar').valid).toBe(true);
    });
    it('rejects an empty string', () => {
      expect(validateName('').valid).toBe(false);
    });
    it('rejects a single character', () => {
      expect(validateName('A').valid).toBe(false);
    });
    it('rejects null', () => {
      expect(validateName(null).valid).toBe(false);
    });
  });

  // ── validatePhone ─────────────────────────────────────────────────────────
  describe('validatePhone', () => {
    it('accepts a valid 10-digit number', () => {
      expect(validatePhone('9876543210').valid).toBe(true);
    });
    it('rejects a number with less than 10 digits', () => {
      expect(validatePhone('98765').valid).toBe(false);
    });
    it('rejects a number with more than 10 digits', () => {
      expect(validatePhone('98765432101').valid).toBe(false);
    });
    it('rejects letters', () => {
      expect(validatePhone('9876abcdef').valid).toBe(false);
    });
    it('rejects empty string', () => {
      expect(validatePhone('').valid).toBe(false);
    });
  });

  // ── validateGrade ─────────────────────────────────────────────────────────
  describe('validateGrade', () => {
    it('accepts grade 1', ()  => { expect(validateGrade(1).valid).toBe(true);  });
    it('accepts grade 10', () => { expect(validateGrade(10).valid).toBe(true); });
    it('rejects grade 0', ()  => { expect(validateGrade(0).valid).toBe(false); });
    it('rejects grade 11', () => { expect(validateGrade(11).valid).toBe(false); });
    it('rejects empty', ()    => { expect(validateGrade('').valid).toBe(false); });
    it('rejects a string', () => { expect(validateGrade('abc').valid).toBe(false); });
  });

  // ── validateFeeAmount ─────────────────────────────────────────────────────
  describe('validateFeeAmount', () => {
    it('accepts 0 (free fee)', () => {
      expect(validateFeeAmount(0).valid).toBe(true);
    });
    it('accepts positive amount', () => {
      expect(validateFeeAmount(1500).valid).toBe(true);
    });
    it('rejects negative amount', () => {
      expect(validateFeeAmount(-100).valid).toBe(false);
    });
    it('rejects a string', () => {
      expect(validateFeeAmount('abc').valid).toBe(false);
    });
  });

  // ── validateDateOfBirth ───────────────────────────────────────────────────
  describe('validateDateOfBirth', () => {
    it('accepts a past date', () => {
      expect(validateDateOfBirth('2010-05-14').valid).toBe(true);
    });
    it('rejects a future date', () => {
      const future = new Date();
      future.setFullYear(future.getFullYear() + 1);
      expect(validateDateOfBirth(future.toISOString().split('T')[0]).valid).toBe(false);
    });
    it('rejects empty string', () => {
      expect(validateDateOfBirth('').valid).toBe(false);
    });
    it('rejects invalid date string', () => {
      expect(validateDateOfBirth('not-a-date').valid).toBe(false);
    });
  });

  // ── validateStudentForm ───────────────────────────────────────────────────
  describe('validateStudentForm', () => {
    const validForm = {
      personal: { name: 'Arjun Kumar' },
      academic: { grade: 10 },
      parent:   { fatherPhone: '9876543210' },
      fees:     { monthlyAmount: 1500 },
    };

    it('returns valid for a complete form', () => {
      expect(validateStudentForm(validForm).valid).toBe(true);
    });

    it('catches missing name', () => {
      const form = { ...validForm, personal: { name: '' } };
      const { valid, errors } = validateStudentForm(form);
      expect(valid).toBe(false);
      expect(errors['personal.name']).toBeDefined();
    });

    it('catches invalid grade', () => {
      const form = { ...validForm, academic: { grade: 15 } };
      const { valid, errors } = validateStudentForm(form);
      expect(valid).toBe(false);
      expect(errors['academic.grade']).toBeDefined();
    });

    it('catches invalid phone', () => {
      const form = { ...validForm, parent: { fatherPhone: '123' } };
      const { valid, errors } = validateStudentForm(form);
      expect(valid).toBe(false);
      expect(errors['parent.fatherPhone']).toBeDefined();
    });
  });
});
