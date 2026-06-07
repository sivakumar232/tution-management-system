import React, { useEffect, useCallback } from 'react';
import {
  View, Text, ScrollView,
  TouchableOpacity, StyleSheet, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore from '../store/useStudentStore';
import useAppStore     from '../store/useAppStore';
import { calcMonthlyTotals } from '../utils/feeCalculator';
import { formatMonth, currentMonth }  from '../utils/dateUtils';
import { ROUTES }      from '../constants/routes';
import { Colors, Typography, Spacing, Radius, Shadows } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const { students, loadStudents, loading } = useStudentStore();
  const { selectedMonth, setSelectedMonth } = useAppStore();

  useEffect(() => {
    setSelectedMonth(currentMonth());
    loadStudents();
  }, []);

  const onRefresh = useCallback(() => { loadStudents(); }, []);

  const totals   = calcMonthlyTotals(students, selectedMonth);
  const active   = students.filter((s) => s.status === 'active').length;

  // Students with pending fee in selected month
  const pendingStudents = students.filter((s) => {
    if (s.status !== 'active') return false;
    const entry = (s.fees?.paymentHistory || []).find(
      (p) => p.month === selectedMonth,
    );
    return !entry || entry.status !== 'paid';
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ── Top Bar ───────────────────────────────────────────────── */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="menu" size={22} color={Colors.black} />
        </TouchableOpacity>

        <Text style={styles.screenTitle}>Home</Text>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate(ROUTES.STUDENTS, {
            screen: ROUTES.ADD_STUDENT,
          })}
        >
          <Feather name="plus" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={onRefresh} tintColor={Colors.black} />
        }
      >
        {/* ── Month label ───────────────────────────────────────── */}
        <Text style={styles.monthLabel}>{formatMonth(selectedMonth)}</Text>

        {/* ── Fee Summary Cards ─────────────────────────────────── */}
        <View style={styles.summaryRow}>
          <SummaryCard
            label="Total Payable"
            value={totals.totalPayable}
            icon="arrow-up-circle"
          />
          <SummaryCard
            label="Collected"
            value={totals.totalPaid}
            icon="check-circle"
            filled
          />
          <SummaryCard
            label="Pending"
            value={totals.totalPending}
            icon="clock"
          />
        </View>

        {/* ── Student Counts ────────────────────────────────────── */}
        <View style={styles.statRow}>
          <StatBox label="Total Students" value={active} />
          <StatBox label="Pending Fees"   value={pendingStudents.length} />
        </View>

        {/* ── Section: Pending Alerts ───────────────────────────── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Fee Pending</Text>
          <TouchableOpacity onPress={() => navigation.navigate(ROUTES.FEE_MANAGEMENT)}>
            <Text style={styles.sectionLink}>See all</Text>
          </TouchableOpacity>
        </View>

        {pendingStudents.length === 0 ? (
          <View style={styles.emptyAlert}>
            <Feather name="check-circle" size={16} color={Colors.grey400} />
            <Text style={styles.emptyAlertText}>All fees collected for this month</Text>
          </View>
        ) : (
          pendingStudents.slice(0, 5).map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.alertRow}
              onPress={() =>
                navigation.navigate(ROUTES.STUDENTS, {
                  screen: ROUTES.STUDENT_DETAIL,
                  params: { studentId: s.id },
                })
              }
              activeOpacity={0.7}
            >
              <View style={styles.alertAvatar}>
                <Text style={styles.alertAvatarText}>
                  {(s.personal?.name || '?')[0].toUpperCase()}
                </Text>
              </View>
              <View style={styles.alertInfo}>
                <Text style={styles.alertName}>{s.personal?.name}</Text>
                <Text style={styles.alertSub}>
                  Grade {s.academic?.grade} — Due ₹{s.fees?.monthlyAmount || 0}
                </Text>
              </View>
              <Feather name="chevron-right" size={16} color={Colors.grey400} />
            </TouchableOpacity>
          ))
        )}

        {/* ── Quick Actions ─────────────────────────────────────── */}
        <Text style={[styles.sectionTitle, { marginTop: Spacing.xxl }]}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <ActionTile
            icon="user-plus"
            label="Add Student"
            onPress={() =>
              navigation.navigate(ROUTES.STUDENTS, { screen: ROUTES.ADD_STUDENT })
            }
          />
          <ActionTile
            icon="users"
            label="View Students"
            onPress={() => navigation.navigate(ROUTES.STUDENTS)}
          />
          <ActionTile
            icon="credit-card"
            label="Fee Manager"
            onPress={() => navigation.navigate(ROUTES.FEE_MANAGEMENT)}
          />
          <ActionTile
            icon="bar-chart-2"
            label="Reports"
            onPress={() => navigation.navigate(ROUTES.REPORTS)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ── Sub-components ─────────────────────────────────────────────────────────────

const SummaryCard = ({ label, value, icon, filled }) => (
  <View style={[styles.summaryCard, filled && styles.summaryCardFilled]}>
    <Feather name={icon} size={16} color={filled ? Colors.white : Colors.grey500} />
    <Text style={[styles.summaryValue, filled && styles.summaryValueFilled]}>
      ₹{(value || 0).toLocaleString('en-IN')}
    </Text>
    <Text style={[styles.summaryLabel, filled && styles.summaryLabelFilled]}>{label}</Text>
  </View>
);

const StatBox = ({ label, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const ActionTile = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.actionTile} onPress={onPress} activeOpacity={0.75}>
    <Feather name={icon} size={20} color={Colors.black} />
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

// ── Styles ─────────────────────────────────────────────────────────────────────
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
  menuBtn:     { padding: Spacing.xs },
  screenTitle: {
    fontSize:   Typography.fontSizeLG,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  addBtn: {
    width:          36,
    height:         36,
    borderRadius:   Radius.md,
    backgroundColor: Colors.black,
    alignItems:     'center',
    justifyContent: 'center',
  },

  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },

  monthLabel: {
    fontSize:     Typography.fontSizeSM,
    fontWeight:   Typography.fontWeightMedium,
    color:        Colors.textDisabled,
    marginBottom: Spacing.lg,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Summary cards
  summaryRow: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    marginBottom:   Spacing.lg,
    gap:            Spacing.sm,
  },
  summaryCard: {
    flex:           1,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.md,
    alignItems:     'flex-start',
    ...Shadows.sm,
    backgroundColor: Colors.white,
  },
  summaryCardFilled: {
    backgroundColor: Colors.black,
    borderColor:     Colors.black,
  },
  summaryValue: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
    marginTop:  Spacing.sm,
  },
  summaryValueFilled: { color: Colors.white },
  summaryLabel: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: 2,
  },
  summaryLabelFilled: { color: Colors.grey300 },

  // Stat boxes
  statRow: {
    flexDirection:  'row',
    gap:            Spacing.sm,
    marginBottom:   Spacing.xxl,
  },
  statBox: {
    flex:           1,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.lg,
    alignItems:     'center',
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  statValue: {
    fontSize:   Typography.fontSizeXXL,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  statLabel: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: 4,
  },

  // Section header
  sectionHeader: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   Spacing.md,
  },
  sectionTitle: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  sectionLink: {
    fontSize: Typography.fontSizeSM,
    color:    Colors.textSecondary,
  },

  // Pending alerts
  emptyAlert: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           Spacing.sm,
    paddingVertical: Spacing.lg,
  },
  emptyAlertText: {
    fontSize: Typography.fontSizeSM,
    color:    Colors.textDisabled,
  },
  alertRow: {
    flexDirection:  'row',
    alignItems:     'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  alertAvatar: {
    width:          36,
    height:         36,
    borderRadius:   Radius.full,
    backgroundColor: Colors.grey200,
    alignItems:     'center',
    justifyContent: 'center',
    marginRight:    Spacing.md,
  },
  alertAvatarText: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  alertInfo:  { flex: 1 },
  alertName: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textPrimary,
  },
  alertSub: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: 2,
  },

  // Quick actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap:      'wrap',
    gap:           Spacing.sm,
  },
  actionTile: {
    width:          '48%',
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.lg,
    alignItems:     'flex-start',
    gap:            Spacing.sm,
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  actionLabel: {
    fontSize:   Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textPrimary,
  },
});

export default HomeScreen;
