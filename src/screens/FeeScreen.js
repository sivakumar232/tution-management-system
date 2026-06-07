import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore from '../store/useStudentStore';
import useAppStore     from '../store/useAppStore';
import { calcAmountDue, calcStatus, calcMonthlyTotals } from '../utils/feeCalculator';
import { currentMonth, formatMonth, monthsBetween } from '../utils/dateUtils';
import { ROUTES } from '../constants/routes';
import EmptyState from '../components/common/EmptyState';
import { Colors, Typography, Spacing, Radius, Shadows } from '../constants/theme';

const FeeScreen = ({ navigation }) => {
  const { students, loadStudents, recordPayment } = useStudentStore();
  const { selectedMonth, setSelectedMonth }       = useAppStore();

  useEffect(() => { loadStudents(); }, []);

  const totals  = calcMonthlyTotals(students, selectedMonth);
  const active  = students.filter((s) => s.status === 'active');

  // Build month selector: from 6 months ago to current
  const months  = monthsBetween(
    (() => {
      const d = new Date();
      d.setMonth(d.getMonth() - 5);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    })(),
    currentMonth(),
  ).reverse();

  const handleMarkPaid = (student) => {
    const amtDue = calcAmountDue(student.fees?.monthlyAmount || 0);
    Alert.alert(
      'Collect Fee',
      `Mark ₹${amtDue} collected from ${student.personal?.name} for ${formatMonth(selectedMonth)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            await recordPayment(student.id, {
              month:      selectedMonth,
              amountDue:  amtDue,
              amountPaid: amtDue,
              paidOn:     new Date().toISOString().split('T')[0],
              mode:       'cash',
              status:     'paid',
              receiptNo:  `RCT-${Date.now()}`,
            });
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="menu" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Fee Management</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* Month Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.monthScroll}
      >
        {months.map((m) => (
          <TouchableOpacity
            key={m}
            style={[styles.monthChip, selectedMonth === m && styles.monthChipActive]}
            onPress={() => setSelectedMonth(m)}
          >
            <Text style={[styles.monthChipText, selectedMonth === m && styles.monthChipTextActive]}>
              {formatMonth(m)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Totals row */}
      <View style={styles.totalsRow}>
        <TotalChip label="Payable" value={totals.totalPayable} />
        <TotalChip label="Collected" value={totals.totalPaid}    dark />
        <TotalChip label="Pending"   value={totals.totalPending} />
      </View>

      {/* Student Fee List */}
      <FlatList
        data={active}
        keyExtractor={(s) => s.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState icon="credit-card" title="No students" subtitle="Add a student first." />
        }
        renderItem={({ item }) => {
          const amtDue = calcAmountDue(item.fees?.monthlyAmount || 0);
          const entry   = (item.fees?.paymentHistory || []).find(
            (p) => p.month === selectedMonth,
          );
          const status  = calcStatus(amtDue, entry?.amountPaid || 0);
          const isPaid  = status === 'paid';

          return (
            <View style={styles.feeRow}>
              <View style={styles.feeLeft}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {(item.personal?.name || '?')[0].toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.feeName}>{item.personal?.name}</Text>
                  <Text style={styles.feeSub}>Grade {item.academic?.grade} · ₹{amtDue}</Text>
                </View>
              </View>

              <View style={styles.feeRight}>
                {isPaid ? (
                  <View style={styles.paidBadge}>
                    <Feather name="check" size={12} color={Colors.white} />
                    <Text style={styles.paidBadgeText}>Paid</Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={styles.collectBtn}
                    onPress={() => handleMarkPaid(item)}
                    activeOpacity={0.75}
                  >
                    <Text style={styles.collectBtnText}>Collect</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

const TotalChip = ({ label, value, dark }) => (
  <View style={[styles.totalChip, dark && styles.totalChipDark]}>
    <Text style={[styles.totalLabel, dark && styles.totalLabelDark]}>{label}</Text>
    <Text style={[styles.totalValue, dark && styles.totalValueDark]}>
      ₹{(value || 0).toLocaleString('en-IN')}
    </Text>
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

  monthScroll: {
    paddingHorizontal: Spacing.xl,
    paddingVertical:   Spacing.md,
    gap:               Spacing.sm,
  },
  monthChip: {
    paddingVertical:   Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderWidth:       1,
    borderColor:       Colors.border,
    borderRadius:      Radius.full,
    marginRight:       Spacing.sm,
  },
  monthChipActive: { backgroundColor: Colors.black, borderColor: Colors.black },
  monthChipText:   { fontSize: Typography.fontSizeSM, color: Colors.textSecondary },
  monthChipTextActive: { color: Colors.white },

  totalsRow: {
    flexDirection:     'row',
    paddingHorizontal: Spacing.xl,
    paddingBottom:     Spacing.lg,
    gap:               Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  totalChip: {
    flex:           1,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.md,
    padding:        Spacing.md,
    alignItems:     'center',
  },
  totalChipDark: { backgroundColor: Colors.black, borderColor: Colors.black },
  totalLabel:    { fontSize: Typography.fontSizeXS, color: Colors.textDisabled },
  totalLabelDark: { color: Colors.grey400 },
  totalValue:    { fontSize: Typography.fontSizeMD, fontWeight: Typography.fontWeightBold, color: Colors.textPrimary, marginTop: 2 },
  totalValueDark: { color: Colors.white },

  list:      { paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md },
  separator: { height: 1, backgroundColor: Colors.border },

  feeRow: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'space-between',
    paddingVertical: Spacing.md,
  },
  feeLeft:  { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: {
    width:          36,
    height:         36,
    borderRadius:   Radius.full,
    backgroundColor: Colors.grey200,
    alignItems:     'center',
    justifyContent: 'center',
    marginRight:    Spacing.md,
  },
  avatarText: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  feeName: { fontSize: Typography.fontSizeMD, fontWeight: Typography.fontWeightMedium, color: Colors.textPrimary },
  feeSub:  { fontSize: Typography.fontSizeXS, color: Colors.textDisabled, marginTop: 2 },

  feeRight: { alignItems: 'flex-end' },
  paidBadge: {
    flexDirection:     'row',
    alignItems:        'center',
    gap:               4,
    backgroundColor:   Colors.black,
    paddingVertical:   4,
    paddingHorizontal: Spacing.sm,
    borderRadius:      Radius.full,
  },
  paidBadgeText: { fontSize: Typography.fontSizeXS, color: Colors.white, fontWeight: Typography.fontWeightMedium },
  collectBtn: {
    height:          32,
    paddingHorizontal: Spacing.md,
    borderRadius:    Radius.md,
    borderWidth:     1.5,
    borderColor:     Colors.black,
    alignItems:      'center',
    justifyContent:  'center',
  },
  collectBtnText: { fontSize: Typography.fontSizeSM, fontWeight: Typography.fontWeightSemiBold, color: Colors.black },
});

export default FeeScreen;
