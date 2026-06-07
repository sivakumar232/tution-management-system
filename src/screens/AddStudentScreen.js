import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore        from '../store/useStudentStore';
import useSchoolStore         from '../store/useSchoolStore';
import { createEmptyStudent } from '../schemas/studentSchema';
import { validateStudentForm } from '../utils/validators';
import { GRADES }             from '../constants/classes';
import InputField             from '../components/common/InputField';
import PrimaryButton          from '../components/common/PrimaryButton';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

const GENDER_OPTIONS = ['male', 'female', 'other'];

const AddStudentScreen = ({ navigation, route }) => {
  const { defaultGrade, editStudentId } = route.params || {};
  const { students, addStudent, updateStudent } = useStudentStore();
  const { schools, loadSchools } = useSchoolStore();

  const isEdit = !!editStudentId;
  const existing = isEdit ? students.find((s) => s.id === editStudentId) : null;

  const [form, setForm]         = useState(createEmptyStudent());
  const [errors, setErrors]     = useState({});
  const [saving, setSaving]     = useState(false);
  const [parentPhones, setParentPhones] = useState([{ phone: '', whatsapp: '', sameAsPhone: false }]);
  const [showSchoolDropdown, setShowSchoolDropdown] = useState(false);

  useEffect(() => {
    loadSchools();
    if (isEdit && existing) {
      setForm(existing);
      // Load existing parent contact - handle old and new structures
      if (existing.parent?.contacts && existing.parent.contacts.length > 0) {
        setParentPhones(existing.parent.contacts);
      } else if (existing.parent?.phones && existing.parent.phones.length > 0) {
        // Migrate from simple phone array
        setParentPhones(existing.parent.phones.map(p => ({ 
          phone: p || '', 
          whatsapp: p || '', 
          sameAsPhone: true 
        })));
      } else {
        // Migrate old structure (father/mother or contact fields)
        const oldContacts = [];
        if (existing.parent?.fatherPhone) {
          oldContacts.push({
            phone: existing.parent.fatherPhone || '',
            whatsapp: existing.parent.fatherWhatsapp || existing.parent.fatherPhone || '',
            sameAsPhone: !existing.parent.fatherWhatsapp || existing.parent.fatherWhatsapp === existing.parent.fatherPhone,
          });
        }
        if (existing.parent?.motherPhone) {
          oldContacts.push({
            phone: existing.parent.motherPhone || '',
            whatsapp: existing.parent.motherWhatsapp || existing.parent.motherPhone || '',
            sameAsPhone: !existing.parent.motherWhatsapp || existing.parent.motherWhatsapp === existing.parent.motherPhone,
          });
        }
        // Also check old contact structure
        if (existing.contact?.phone && oldContacts.length === 0) {
          oldContacts.push({
            phone: existing.contact.phone || '',
            whatsapp: existing.contact.whatsapp || existing.contact.phone || '',
            sameAsPhone: !existing.contact.whatsapp || existing.contact.whatsapp === existing.contact.phone,
          });
        }
        setParentPhones(oldContacts.length > 0 ? oldContacts : [{ phone: '', whatsapp: '', sameAsPhone: false }]);
      }
    } else if (defaultGrade) {
      setForm((f) => ({ ...f, academic: { ...f.academic, grade: defaultGrade } }));
    }
  }, []);

  // ── Nested field setter ──────────────────────────────────────────────────
  const set = (section, field, value) =>
    setForm((f) => ({
      ...f,
      [section]: { ...f[section], [field]: value },
    }));

  // ── Parent contact helpers ───────────────────────────────────────────────
  const addParentContact = () => {
    if (parentPhones.length < 5) {
      setParentPhones([...parentPhones, { phone: '', whatsapp: '', sameAsPhone: false }]);
    }
  };

  const removeParentContact = (index) => {
    if (parentPhones.length > 1) {
      setParentPhones(parentPhones.filter((_, i) => i !== index));
    }
  };

  const updateParentContact = (index, field, value) => {
    const updated = [...parentPhones];
    updated[index][field] = value;
    
    // If sameAsPhone is checked, sync whatsapp with phone
    if (field === 'phone' && updated[index].sameAsPhone) {
      updated[index].whatsapp = value;
    }
    
    setParentPhones(updated);
  };

  const toggleSameAsPhone = (index, checked) => {
    const updated = [...parentPhones];
    updated[index].sameAsPhone = checked;
    if (checked) {
      updated[index].whatsapp = updated[index].phone;
    }
    setParentPhones(updated);
  };

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSave = async () => {
    // Validate and clean parent contacts
    const validContacts = parentPhones
      .filter(c => c.phone && c.phone.trim().length > 0)
      .map(c => ({
        phone: c.phone.trim(),
        whatsapp: c.sameAsPhone ? c.phone.trim() : (c.whatsapp || '').trim(),
        sameAsPhone: c.sameAsPhone,
      }));

    // Validate phone format
    for (const contact of validContacts) {
      const phoneDigits = contact.phone.replace(/\D/g, '');
      if (phoneDigits.length !== 10) {
        Alert.alert('Invalid Phone', `"${contact.phone}" is not a valid 10-digit phone number`);
        return;
      }
      
      // Validate WhatsApp if different from phone
      if (!contact.sameAsPhone && contact.whatsapp) {
        const waDigits = contact.whatsapp.replace(/\D/g, '');
        if (waDigits.length !== 10) {
          Alert.alert('Invalid WhatsApp', `"${contact.whatsapp}" is not a valid 10-digit number`);
          return;
        }
      }
    }

    // Check for duplicate phone numbers
    const phones = validContacts.map(c => c.phone);
    const duplicates = phones.filter((phone, index) => phones.indexOf(phone) !== index);
    if (duplicates.length > 0) {
      Alert.alert('Duplicate Number', `Phone number "${duplicates[0]}" appears multiple times`);
      return;
    }

    const formWithContacts = {
      ...form,
      status: form.status || 'active',
      parent: {
        contacts: validContacts,
        address: (form.parent?.address || '').trim(),
      },
    };

    const { valid, errors: errs } = validateStudentForm(formWithContacts);
    if (!valid) { setErrors(errs); return; }

    setSaving(true);
    try {
      if (isEdit) {
        await updateStudent(editStudentId, formWithContacts);
        Alert.alert('Saved', 'Student details updated successfully.');
      } else {
        await addStudent(formWithContacts);
        Alert.alert('Added', 'Student added successfully.');
      }
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="arrow-left" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>{isEdit ? 'Edit Student' : 'Add Student'}</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>

        {/* ── Personal ──────────────────────────────────────────── */}
        <SectionHeader title="Personal Details" />
        <InputField
          label="Full Name *"
          value={form.personal.name}
          onChangeText={(v) => set('personal', 'name', v)}
          placeholder="e.g. Arjun Kumar"
          error={errors['personal.name']}
        />

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Gender</Text>
          <View style={styles.optionRow}>
            {GENDER_OPTIONS.map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.optionBtn, form.personal.gender === g && styles.optionBtnActive]}
                onPress={() => set('personal', 'gender', g)}
              >
                <Text style={[styles.optionText, form.personal.gender === g && styles.optionTextActive]}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Status</Text>
          <View style={styles.optionRow}>
            <TouchableOpacity
              style={[styles.optionBtn, form.status === 'active' && styles.optionBtnActive]}
              onPress={() => setForm({ ...form, status: 'active' })}
            >
              <Text style={[styles.optionText, form.status === 'active' && styles.optionTextActive]}>
                Active
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.optionBtn, form.status === 'inactive' && styles.optionBtnActive]}
              onPress={() => setForm({ ...form, status: 'inactive' })}
            >
              <Text style={[styles.optionText, form.status === 'inactive' && styles.optionTextActive]}>
                Inactive
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.helpText}>
            Inactive students are not counted in reports and fee calculations
          </Text>
        </View>
        {/* ── Academic ──────────────────────────────────────────── */}
        <SectionHeader title="Academic Details" />

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Grade *</Text>
          <View style={styles.gradeRow}>
            {GRADES.map((g) => (
              <TouchableOpacity
                key={g.id}
                style={[styles.gradeBtn,
                  Number(form.academic.grade) === g.id && styles.gradeBtnActive]}
                onPress={() => set('academic', 'grade', g.id)}
              >
                <Text style={[styles.gradeBtnText,
                  Number(form.academic.grade) === g.id && styles.gradeBtnTextActive]}>
                  {g.id}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {errors['academic.grade'] ? (
            <Text style={styles.errorText}>{errors['academic.grade']}</Text>
          ) : null}
        </View>

        {/* School Dropdown */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>School</Text>
          <TouchableOpacity
            style={styles.dropdownBtn}
            onPress={() => setShowSchoolDropdown(!showSchoolDropdown)}
          >
            <Text style={[styles.dropdownText, !form.academic.schoolName && styles.dropdownPlaceholder]}>
              {form.academic.schoolName || 'Select school'}
            </Text>
            <Feather name={showSchoolDropdown ? "chevron-up" : "chevron-down"} size={16} color={Colors.grey600} />
          </TouchableOpacity>
          
          {showSchoolDropdown && (
            <View style={styles.dropdownList}>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  set('academic', 'schoolName', '');
                  setShowSchoolDropdown(false);
                }}
              >
                <Text style={styles.dropdownItemText}>None</Text>
              </TouchableOpacity>
              {schools.map((school) => (
                <TouchableOpacity
                  key={school.id}
                  style={styles.dropdownItem}
                  onPress={() => {
                    set('academic', 'schoolName', school.name);
                    setShowSchoolDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{school.name}</Text>
                  {form.academic.schoolName === school.name && (
                    <Feather name="check" size={16} color={Colors.black} />
                  )}
                </TouchableOpacity>
              ))}
              {schools.length === 0 && (
                <View style={styles.dropdownItem}>
                  <Text style={[styles.dropdownItemText, { color: Colors.textDisabled }]}>
                    No schools added yet
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>



        {/* ── Parent / Guardian Contact ────────────────────────────────────────────── */}
        <SectionHeader title="Contact" />
        <Text style={styles.helpText}>
          Add parent/guardian phone and WhatsApp contact
        </Text>
        
        {parentPhones.map((contact, index) => (
          <View key={index} style={styles.contactCard}>
            <View style={styles.contactHeader}>
              <Text style={styles.contactLabel}>Contact {index + 1}</Text>
              {parentPhones.length > 1 && (
                <TouchableOpacity
                  style={styles.removeContactBtn}
                  onPress={() => removeParentContact(index)}
                >
                  <Feather name="x" size={18} color={Colors.grey600} />
                </TouchableOpacity>
              )}
            </View>

            <InputField
              label="Phone Number"
              value={contact.phone}
              onChangeText={(v) => updateParentContact(index, 'phone', v)}
              placeholder="10-digit mobile number"
              keyboardType="phone-pad"
            />

            <CheckboxRow
              label="WhatsApp same as phone number"
              checked={contact.sameAsPhone}
              onToggle={(checked) => toggleSameAsPhone(index, checked)}
            />

            <InputField
              label="WhatsApp Number"
              value={contact.whatsapp}
              onChangeText={(v) => updateParentContact(index, 'whatsapp', v)}
              placeholder="10-digit WhatsApp number"
              keyboardType="phone-pad"
              editable={!contact.sameAsPhone}
            />
          </View>
        ))}

        {parentPhones.length < 5 && (
          <TouchableOpacity
            style={styles.addContactBtn}
            onPress={addParentContact}
          >
            <Feather name="plus" size={16} color={Colors.black} />
            <Text style={styles.addContactBtnText}>Add Another Contact</Text>
          </TouchableOpacity>
        )}

        <InputField
          label="Address"
          value={form.parent.address}
          onChangeText={(v) => set('parent', 'address', v)}
          placeholder="Door No., Street, Area"
          multiline
          numberOfLines={2}
        />

        {/* ── Fee ───────────────────────────────────────────────── */}
        <SectionHeader title="Fee Configuration" />
        <InputField
          label="Monthly Fee Amount (₹) *"
          value={String(form.fees.monthlyAmount || '')}
          onChangeText={(v) => set('fees', 'monthlyAmount', Number(v) || 0)}
          placeholder="e.g. 1500"
          keyboardType="numeric"
          error={errors['fees.monthlyAmount']}
        />


        {/* ── Save Button ───────────────────────────────────────── */}
        <PrimaryButton
          title={isEdit ? 'Save Changes' : 'Add Student'}
          onPress={handleSave}
          loading={saving}
          style={{ marginTop: Spacing.xxl }}
        />
        <View style={{ height: Spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const SectionHeader = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
  </View>
);

const CheckboxRow = ({ label, checked, onToggle }) => (
  <TouchableOpacity
    style={styles.checkboxRow}
    onPress={() => onToggle(!checked)}
    activeOpacity={0.7}
  >
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <Feather name="check" size={12} color={Colors.white} />}
    </View>
    <Text style={styles.checkboxLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection:     'row',
    alignItems:        'center',
    justifyContent:    'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical:   Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  screenTitle: {
    fontSize:   Typography.fontSizeLG,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  scroll: {
    padding:       Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  sectionHeader: {
    marginTop:         Spacing.xl,
    marginBottom:      Spacing.md,
    paddingBottom:     Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    fontSize:   Typography.fontSizeSM,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.textSecondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  fieldGroup:  { marginBottom: Spacing.lg },
  fieldLabel: {
    fontSize:     Typography.fontSizeSM,
    fontWeight:   Typography.fontWeightMedium,
    color:        Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  optionRow: { flexDirection: 'row', gap: Spacing.sm },
  optionBtn: {
    flex:           1,
    height:         40,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.md,
    alignItems:     'center',
    justifyContent: 'center',
  },
  optionBtnActive: {
    backgroundColor: Colors.black,
    borderColor:     Colors.black,
  },
  optionText:       { fontSize: Typography.fontSizeSM, color: Colors.textSecondary },
  optionTextActive: { color: Colors.white, fontWeight: Typography.fontWeightMedium },

  gradeRow: {
    flexDirection: 'row',
    flexWrap:      'wrap',
    gap:           Spacing.sm,
  },
  gradeBtn: {
    width:          44,
    height:         44,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.md,
    alignItems:     'center',
    justifyContent: 'center',
  },
  gradeBtnActive: {
    backgroundColor: Colors.black,
    borderColor:     Colors.black,
  },
  gradeBtnText:       { fontSize: Typography.fontSizeMD, color: Colors.textSecondary },
  gradeBtnTextActive: { color: Colors.white, fontWeight: Typography.fontWeightBold },

  errorText: {
    marginTop:  Spacing.xs,
    fontSize:   Typography.fontSizeXS,
    color:      Colors.grey800,
  },

  // Checkbox
  checkboxRow: {
    flexDirection:  'row',
    alignItems:     'center',
    marginBottom:   Spacing.lg,
    gap:            Spacing.sm,
  },
  checkbox: {
    width:          20,
    height:         20,
    borderRadius:   4,
    borderWidth:    1.5,
    borderColor:    Colors.borderStrong,
    alignItems:     'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  checkboxChecked: {
    backgroundColor: Colors.black,
    borderColor:     Colors.black,
  },
  checkboxLabel: {
    fontSize:  Typography.fontSizeSM,
    color:     Colors.textSecondary,
    flex:      1,
  },

  // Help text
  helpText: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },

  // Contact cards
  contactCard: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    backgroundColor: Colors.white,
  },
  contactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  contactLabel: {
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightSemiBold,
    color: Colors.textPrimary,
  },
  removeContactBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addContactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderStyle: 'dashed',
    marginBottom: Spacing.lg,
  },
  addContactBtnText: {
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
    color: Colors.black,
  },

  // Dropdown
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
  },
  dropdownText: {
    fontSize: Typography.fontSizeMD,
    color: Colors.textPrimary,
  },
  dropdownPlaceholder: {
    color: Colors.grey400,
  },
  dropdownList: {
    marginTop: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    backgroundColor: Colors.white,
    maxHeight: 200,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownItemText: {
    fontSize: Typography.fontSizeMD,
    color: Colors.textPrimary,
  },
});

export default AddStudentScreen;
