import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet, Linking, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore from '../store/useStudentStore';
import { calcAmountDue, calcStatus } from '../utils/feeCalculator';
import { formatMonth, formatDate, formatDateTime, currentMonth } from '../utils/dateUtils';
import { ROUTES }     from '../constants/routes';
import ConfirmModal   from '../components/common/ConfirmModal';
import { Colors, Typography, Spacing, Radius, Shadows } from '../constants/theme';

const StudentDetailScreen = ({ navigation, route }) => {
  const { studentId } = route.params;
  const { students, deleteStudent, recordPayment, loading } = useStudentStore();
  const [deleteModal, setDeleteModal] = useState(false);

  const student = students.find((s) => s.id === studentId);

  useEffect(() => {
    if (!loading && !student) {
      Alert.alert('Student Not Found', 'This student may have been deleted.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    }
  }, [student, loading]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!student) return null;

  const { personal, academic, contact, parent: p, fees } = student;
  const month    = currentMonth();
  const amtDue   = calcAmountDue(fees?.monthlyAmount || 0);
  const entry    = (fees?.paymentHistory || []).find((e) => e.month === month);
  const status   = calcStatus(amtDue, entry?.amountPaid || 0);

  const handleCall    = (num) => Linking.openURL(`tel:${num}`);
  const handleWA      = (num) => Linking.openURL(`https://wa.me/91${num}`);

  const handleMarkPaid = () => {
    Alert.alert('Mark as Paid', `Mark ₹${amtDue} as collected for ${formatMonth(month)}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Mark Paid',
        onPress: async () => {
          await recordPayment(studentId, {
            month,
            amountDue:  amtDue,
            amountPaid: amtDue,
            paidOn:     new Date().toISOString().split('T')[0],
            mode:       'cash',
            status:     'paid',
            receiptNo:  `RCT-${Date.now()}`,
          });
        },
      },
    ]);
  };

  const handleDelete = async () => {
    await deleteStudent(studentId);
    setDeleteModal(false);
    navigation.goBack();
  };

  const statusColor = status === 'paid' ? Colors.black : Colors.grey500;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="arrow-left" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Student Profile</Text>
        <View style={styles.topActions}>
          <TouchableOpacity
            onPress={() => navigation.navigate(ROUTES.ADD_STUDENT, { editStudentId: studentId })}
            style={styles.iconBtn}
          >
            <Feather name="edit-2" size={18} color={Colors.black} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setDeleteModal(true)} style={styles.iconBtn}>
            <Feather name="trash-2" size={18} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>

        {/* ── Profile Header ───────────────────────────────────── */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(personal?.name || '?')[0].toUpperCase()}
            </Text>
          </View>
          <Text style={styles.studentName}>{personal?.name}</Text>
          <Text style={styles.studentSub}>
            Grade {academic?.grade}{academic?.section ? ` · Section ${academic.section}` : ''}
          </Text>
          <View style={[styles.badge, { borderColor: statusColor }]}>
            <Text style={[styles.badgeText, { color: statusColor }]}>
              {formatMonth(month)}: {status.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* ── Fee Action ───────────────────────────────────────── */}
        {status !== 'paid' && (
          <TouchableOpacity style={styles.payBtn} onPress={handleMarkPaid} activeOpacity={0.8}>
            <Feather name="check-circle" size={16} color={Colors.white} />
            <Text style={styles.payBtnText}>Mark Fee Paid — ₹{amtDue}</Text>
          </TouchableOpacity>
        )}

        {/* ── Section: Personal ────────────────────────────────── */}
        <Section title="Personal Details">
          <InfoRow label="Gender" value={personal?.gender || '—'} />
          <InfoRow label="Status" value={student.status === 'active' ? 'Active' : 'Inactive'} />
          <InfoRow label="Admission" value={formatDate(student.admissionDate)} />
        </Section>

        {/* ── Section: Academic ────────────────────────────────── */}
        <Section title="Academic Details">
          {academic?.schoolName ? <InfoRow label="School" value={academic.schoolName} /> : null}
          {academic?.section ? <InfoRow label="Section" value={academic.section} /> : null}
        </Section>

        {/* ── Section: Parent / Contact ──────────────────────────────────── */}
        <Section title="Contact">
          {(p?.contacts || []).map((contact, index) => (
            <View key={index}>
              <ContactRow
                label={`Phone ${index + 1}`}
                number={contact.phone}
                onCall={() => handleCall(contact.phone)}
                onWA={() => handleWA(contact.whatsapp || contact.phone)}
              />
              {contact.whatsapp && contact.whatsapp !== contact.phone && (
                <ContactRow
                  label={`WhatsApp ${index + 1}`}
                  number={contact.whatsapp}
                  onCall={() => handleCall(contact.whatsapp)}
                  onWA={() => handleWA(contact.whatsapp)}
                />
              )}
            </View>
          ))}
          {(!p?.contacts || p.contacts.length === 0) && (
            <InfoRow label="Phone" value="—" />
          )}
          <InfoRow label="Address" value={p?.address || '—'} />
        </Section>

        {/* ── Section: Fee ─────────────────────────────────────── */}
        <Section title="Fee Details">
          <InfoRow label="Monthly Fee" value={`₹${fees?.monthlyAmount || 0}`} />
        </Section>

        {/* ── Section: Payment History ─────────────────────────── */}
        <Section title="Payment History">
          {(fees?.paymentHistory || []).length === 0 ? (
            <Text style={styles.noHistory}>No payments recorded yet.</Text>
          ) : (
            [...(fees?.paymentHistory || [])]
              .sort((a, b) => b.month.localeCompare(a.month))
              .map((record) => (
                <View key={record.month} style={styles.historyRow}>
                  <Text style={styles.historyMonth}>{formatMonth(record.month)}</Text>
                  <Text style={[styles.historyStatus,
                    { color: record.status === 'paid' ? Colors.black : Colors.grey500 }]}>
                    {record.status?.toUpperCase()}
                  </Text>
                  <Text style={styles.historyAmt}>₹{record.amountPaid}</Text>
                </View>
              ))
          )}
        </Section>
      </ScrollView>

      {/* Delete Confirm */}
      <ConfirmModal
        visible={deleteModal}
        title="Delete Student"
        message={`This will permanently remove ${personal?.name}'s record. This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteModal(false)}
        destructive
      />
    </SafeAreaView>
  );
};

// ── Sub-components ─────────────────────────────────────────────────────────────

const Section = ({ title, children }) => (
  <View style={secStyles.wrapper}>
    <Text style={secStyles.title}>{title}</Text>
    <View style={secStyles.card}>{children}</View>
  </View>
);

const InfoRow = ({ label, value }) => (
  <View style={secStyles.row}>
    <Text style={secStyles.label}>{label}</Text>
    <Text style={secStyles.value}>{value || '—'}</Text>
  </View>
);

const ContactRow = ({ label, number, onCall, onWA }) => (
  <View style={secStyles.row}>
    <Text style={secStyles.label}>{label}</Text>
    <View style={secStyles.contactRight}>
      <Text style={secStyles.value}>{number || '—'}</Text>
      {number ? (
        <View style={secStyles.contactBtns}>
          <TouchableOpacity onPress={onCall} style={secStyles.contactBtn}>
            <Feather name="phone" size={14} color={Colors.black} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onWA} style={secStyles.contactBtn}>
            <Feather name="message-circle" size={14} color={Colors.black} />
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  </View>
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
  topActions: { flexDirection: 'row', gap: Spacing.md },
  iconBtn:    { padding: Spacing.xs },

  scroll: { paddingBottom: Spacing.xxxl },

  profileHeader: {
    alignItems:        'center',
    paddingVertical:   Spacing.xxl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: Spacing.xl,
  },
  avatar: {
    width:          72,
    height:         72,
    borderRadius:   Radius.full,
    backgroundColor: Colors.grey200,
    alignItems:     'center',
    justifyContent: 'center',
    marginBottom:   Spacing.md,
  },
  avatarText: {
    fontSize:   Typography.fontSizeXL,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  studentName: {
    fontSize:   Typography.fontSizeXL,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  studentSub: {
    fontSize:  Typography.fontSizeSM,
    color:     Colors.textDisabled,
    marginTop: 4,
  },
  badge: {
    marginTop:       Spacing.md,
    paddingVertical: 4,
    paddingHorizontal: Spacing.md,
    borderWidth:     1,
    borderRadius:    Radius.full,
  },
  badgeText: {
    fontSize:   Typography.fontSizeXS,
    fontWeight: Typography.fontWeightMedium,
    letterSpacing: 0.5,
  },

  payBtn: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            Spacing.sm,
    margin:         Spacing.xl,
    height:         48,
    borderRadius:   Radius.md,
    backgroundColor: Colors.black,
  },
  payBtnText: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.white,
  },

  noHistory: {
    fontSize: Typography.fontSizeSM,
    color:    Colors.textDisabled,
    paddingVertical: Spacing.md,
  },
  historyRow: {
    flexDirection:     'row',
    justifyContent:    'space-between',
    alignItems:        'center',
    paddingVertical:   Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historyMonth: {
    flex:     1,
    fontSize: Typography.fontSizeSM,
    color:    Colors.textPrimary,
  },
  historyStatus: {
    fontSize:    Typography.fontSizeXS,
    fontWeight:  Typography.fontWeightMedium,
    marginRight: Spacing.md,
    letterSpacing: 0.5,
  },
  historyAmt: {
    fontSize:   Typography.fontSizeSM,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.textPrimary,
  },
});

const secStyles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: Spacing.xl,
    marginTop:         Spacing.xl,
  },
  title: {
    fontSize:     Typography.fontSizeXS,
    fontWeight:   Typography.fontWeightMedium,
    color:        Colors.textDisabled,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom:  Spacing.sm,
  },
  card: {
    borderWidth:   1,
    borderColor:   Colors.border,
    borderRadius:  Radius.lg,
    overflow:      'hidden',
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  row: {
    flexDirection:     'row',
    justifyContent:    'space-between',
    alignItems:        'center',
    paddingVertical:   Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  label: {
    fontSize: Typography.fontSizeSM,
    color:    Colors.textSecondary,
    flex:     1,
  },
  value: {
    fontSize:   Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textPrimary,
    flex:       1,
    textAlign:  'right',
  },
  contactRight: {
    flex:       1,
    alignItems: 'flex-end',
    gap:        Spacing.xs,
  },
  contactBtns: {
    flexDirection: 'row',
    gap:           Spacing.sm,
  },
  contactBtn: {
    width:          28,
    height:         28,
    borderRadius:   Radius.sm,
    borderWidth:    1,
    borderColor:    Colors.border,
    alignItems:     'center',
    justifyContent: 'center',
  },
});

export default StudentDetailScreen;
