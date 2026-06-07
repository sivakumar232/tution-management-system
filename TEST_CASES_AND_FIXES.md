# Test Cases & Potential Issues

## Critical Issues Found & Fixed

### 1. ❌ Parent Phones Array Not Initialized
**Issue:** When editing existing students with old data structure (father/mother fields), parentPhones state starts empty.

**Test Case:**
- Edit a student created before the parent phones change
- Old structure has `parent.fatherPhone` and `parent.motherPhone`
- New code expects `parent.phones` array
- Result: No phone numbers show up in edit form

**Fix:** Migrate old data structure on load

### 2. ❌ Empty Phone Numbers Saved
**Issue:** User can add empty phone fields and save them

**Test Case:**
- Add 3 phone fields
- Leave 2nd and 3rd empty
- Save student
- Result: Array has empty strings `['9876543210', '', '']`

**Fix:** Filter out empty phones before saving (already done ✅)

### 3. ❌ Duplicate Phone Numbers
**Issue:** User can add same phone number multiple times

**Test Case:**
- Add phone: 9876543210
- Add another: 9876543210
- Both save successfully
- Result: Duplicate parent contacts

**Fix Needed:** Validate for duplicates

### 4. ❌ Invalid Phone Format
**Issue:** No validation on phone number format in parent phones

**Test Case:**
- Add phone: "abc123"
- Add phone: "98765" (only 5 digits)
- Add phone: "98765432109876" (14 digits)
- All save successfully
- Result: Invalid phone numbers stored

**Fix Needed:** Validate each phone before saving

### 5. ❌ School Dropdown State Issues
**Issue:** Dropdown doesn't close when clicking outside

**Test Case:**
- Open school dropdown
- Scroll the form
- Dropdown stays open and moves with scroll
- Hard to close

**Fix Needed:** Close dropdown on scroll or outside click

### 6. ❌ Inactive Student in Fee Calculations
**Issue:** Inactive students should be excluded from all fee calculations

**Test Case:**
- Student has fees.paymentHistory with pending payments
- Mark student as inactive
- Check HomeScreen totals
- Result: Still counting inactive student's fees?

**Fix Needed:** Verify all fee calculations filter by status

### 7. ❌ Status Field Not Required
**Issue:** Status defaults to 'active' but what if undefined?

**Test Case:**
- Old student data without status field
- App crashes or shows undefined
- Fee calculations might fail

**Fix Needed:** Default status to 'active' in schema

### 8. ❌ Grade Count Includes Inactive
**Issue:** Grade tiles might show inactive students in count

**Test Case:**
- Grade 5 has 10 active students
- Mark 3 as inactive
- Grade tile still shows 10 instead of 7

**Fix Needed:** countByGrade() should filter status

### 9. ❌ School Name Changed But Students Not Updated
**Issue:** Students store school name as string, not reference

**Test Case:**
- Add school "ABC School"
- Assign 50 students to "ABC School"
- Rename school to "ABC International School"
- Result: Students still show "ABC School"

**Fix Needed:** Either use school ID reference OR update all students when school renamed

### 10. ❌ Delete School With Students
**Issue:** Can delete school even if students are using it

**Test Case:**
- School has 20 students
- Delete the school
- Students still reference deleted school name
- Dropdown no longer shows it but students have it

**Fix Needed:** Warn before deleting school with students

### 11. ❌ Concurrent Edit Issues
**Issue:** No locking mechanism for edits

**Test Case:**
- User A edits student X
- User B edits student X at same time
- Both save
- Result: Last save wins, other changes lost

**Fix Needed:** Add timestamp/version checking

### 12. ❌ Empty School Name
**Issue:** Can save school with empty name

**Test Case:**
- Click + to add school
- Enter spaces only "   "
- Click save
- Result: Empty school in list

**Fix:** Already handled with .trim() ✅

### 13. ❌ Payment History for Inactive Students
**Issue:** Can still mark fee paid for inactive students

**Test Case:**
- Student marked inactive
- Still shows in FeeScreen pending list
- Can mark fee as paid
- Result: Recording payments for inactive students

**Fix Needed:** Filter inactive students in FeeScreen

### 14. ❌ Negative Fee Amount
**Issue:** No validation for negative numbers

**Test Case:**
- Enter monthly fee: -1000
- Save student
- Result: Negative fees stored
- Calculations break

**Fix:** Validator checks >= 0 ✅

### 15. ❌ Very Large Fee Amount
**Issue:** No upper limit validation

**Test Case:**
- Enter fee: 999999999999999
- Save student
- Result: Display issues, number formatting breaks

**Fix Needed:** Add reasonable upper limit (e.g., 100000)

### 16. ❌ Special Characters in Names
**Issue:** No sanitization of input

**Test Case:**
- Student name: "John <script>alert('xss')</script>"
- School name: "School'; DROP TABLE students;--"
- Save
- Result: Potential security issues if rendered in web view

**Fix Needed:** Sanitize input or escape on display

### 17. ❌ Date Validation
**Issue:** Admission date can be in future

**Test Case:**
- Admission date defaults to today
- But user can edit JSON and set future date
- Result: Student "admitted" in future

**Fix:** Use current date, don't allow edit

### 18. ❌ Grade Mismatch
**Issue:** Student can be assigned to Grade 11

**Test Case:**
- Manually edit JSON
- Set grade: 11 or 0 or -1
- Result: No grade tile exists, student disappears

**Fix:** Validator checks 1-10 ✅

### 19. ❌ File System Permissions
**Issue:** App might not have write permissions

**Test Case:**
- First app launch on device
- Try to save student
- FileSystem.writeAsStringAsync fails
- App crashes

**Fix Needed:** Add error handling in fileSystemHelper

### 20. ❌ JSON Parse Error
**Issue:** Corrupted data file

**Test Case:**
- students.json becomes corrupted (incomplete write)
- readJSON tries to parse invalid JSON
- App crashes on launch

**Fix Needed:** Try-catch in readJSON with fallback

### 21. ❌ Memory Issue with Large Data
**Issue:** Loading 1000+ students at once

**Test Case:**
- Add 1000 students
- Open students screen
- Load all at once
- Result: Slow performance, possible crash

**Fix Needed:** Pagination or virtual list

### 22. ❌ Search Performance
**Issue:** Linear search on large dataset

**Test Case:**
- 500 students in grade
- Search by name
- Filters on every keystroke
- Result: Laggy typing

**Fix:** Already using filter() which is optimized ✅

### 23. ❌ Duplicate School Names
**Issue:** Can add same school twice

**Test Case:**
- Add school "ABC School"
- Add school "abc school" (different case)
- Add school "ABC School " (trailing space)
- Result: Three "same" schools in dropdown

**Fix Needed:** Check for duplicates (case-insensitive, trimmed)

### 24. ❌ Month Format Inconsistency
**Issue:** Month format must be YYYY-MM

**Test Case:**
- Manually edit paymentHistory
- Use format: "06-2026" or "2026/06"
- Result: Date parsing fails, calculations break

**Fix:** Validate month format in payment recording

### 25. ❌ Multiple Payments Same Month
**Issue:** Can record multiple payments for same month

**Test Case:**
- Record payment for June 2026
- Record another payment for June 2026
- Result: Two entries for same month
- Totals calculated incorrectly

**Fix Needed:** Check if month already exists before adding

### 26. ❌ Payment Amount > Fee Amount
**Issue:** Can pay more than monthly fee

**Test Case:**
- Monthly fee: 1000
- Mark paid: 5000
- Result: Overpayment recorded
- Status shows "paid" but amount mismatch

**Fix Needed:** Warning if payment > monthly amount

### 27. ❌ WhatsApp Number Validation
**Issue:** WhatsApp might not be phone number format

**Test Case:**
- Some countries use WhatsApp with different formats
- User enters: +91-9876543210
- Result: Format mismatch, click-to-WhatsApp might fail

**Fix Needed:** Normalize phone numbers before WhatsApp link

### 28. ❌ No Network Connectivity
**Issue:** Excel export needs file sharing

**Test Case:**
- Generate report
- Try to share
- No network connection
- Result: Share fails silently

**Fix:** expo-sharing handles this ✅

### 29. ❌ Student Detail Loading Race
**Issue:** Navigation before data loads

**Test Case:**
- Click student very quickly
- Navigate to detail screen
- Student data still loading
- Result: Undefined errors, blank screen

**Fix Needed:** Loading state on detail screen

### 30. ❌ Delete Student With Payments
**Issue:** Deleting student loses payment history

**Test Case:**
- Student has 6 months of payment history
- Delete student
- Result: All payment records lost forever
- Financial records incomplete

**Fix Needed:** Soft delete OR warning with export option
