import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import XLSX from 'xlsx';
import useStudentStore from '../store/useStudentStore';
import useAppStore     from '../store/useAppStore';
import { calcAmountDue, calcStatus, calcMonthlyTotals } from '../utils/feeCalculator';
import { formatMonth, currentMonth } from '../utils/dateUtils';
import { Colors, Typography, Spacing, Radius, Shadows } from '../constants/theme';

const ReportsScreen = ({ navigation }) => {
  const { students }      = useStudentStore();
  const { selectedMonth } = useAppStore();
  const totals            = calcMonthlyTotals(students, selectedMonth);

  const exportExcel = async () => {
    try {
      // Build rows
      const rows = students
        .filter((s) => s.status === 'active')
        .map((s) => {
          const amtDue = calcAmountDue(s.fees?.monthlyAmount || 0);
          const entry  = (s.fees?.paymentHistory || []).find((p) => p.month === selectedMonth);
          const status = calcStatus(amtDue, entry?.amountPaid || 0);
          return {
            Name:           s.personal?.name || '',
            Grade:          `Grade ${s.academic?.grade}`,
            School:         s.academic?.schoolName || '',
            'Father Phone': s.parent?.fatherPhone || '',
            'Monthly Fee':  amtDue,
            'Amount Paid':  entry?.amountPaid || 0,
            Status:         status.toUpperCase(),
            'Paid On':      entry?.paidOn || '—',
          };
        });

      const ws  = XLSX.utils.json_to_sheet(rows);
      const wb  = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, formatMonth(selectedMonth));
      const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });

      const uri = FileSystem.cacheDirectory + `fees_${selectedMonth}.xlsx`;
      await FileSystem.writeAsStringAsync(uri, wbout, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          dialogTitle: `Fee Report — ${formatMonth(selectedMonth)}`,
        });
      } else {
        Alert.alert('Saved', `Report saved to: ${uri}`);
      }
    } catch (e) {
      Alert.alert('Export Failed', e.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="menu" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Reports</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.content}>
        {/* Current Month Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{formatMonth(selectedMonth)}</Text>
          <Text style={styles.cardSubTitle}>Monthly Fee Summary</Text>

          <View style={styles.statsList}>
            <StatLine label="Total Students" value={students.filter((s) => s.status === 'active').length} />
            <StatLine label="Total Payable"  value={`₹${totals.totalPayable.toLocaleString('en-IN')}`} />
            <StatLine label="Collected"      value={`₹${totals.totalPaid.toLocaleString('en-IN')}`}    />
            <StatLine label="Pending"        value={`₹${totals.totalPending.toLocaleString('en-IN')}`} />
          </View>
        </View>

        {/* Export Actions */}
        <View style={styles.actionsCard}>
          <Text style={styles.cardTitle}>Export</Text>

          <TouchableOpacity style={styles.exportBtn} onPress={exportExcel} activeOpacity={0.8}>
            <Feather name="download" size={18} color={Colors.white} />
            <View style={styles.exportBtnText}>
              <Text style={styles.exportBtnLabel}>Export to Excel</Text>
              <Text style={styles.exportBtnSub}>
                Download .xlsx file for {formatMonth(selectedMonth)}
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.grey400} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const StatLine = ({ label, value }) => (
  <View style={styles.statLine}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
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

  content: { padding: Spacing.xl, gap: Spacing.lg },

  card: {
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.xl,
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  cardTitle:    { fontSize: Typography.fontSizeLG, fontWeight: Typography.fontWeightBold, color: Colors.textPrimary },
  cardSubTitle: { fontSize: Typography.fontSizeXS, color: Colors.textDisabled, marginTop: 2, marginBottom: Spacing.lg },

  statsList: { gap: Spacing.sm },
  statLine: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  statLabel: { fontSize: Typography.fontSizeSM, color: Colors.textSecondary },
  statValue: { fontSize: Typography.fontSizeSM, fontWeight: Typography.fontWeightSemiBold, color: Colors.textPrimary },

  actionsCard: {
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.xl,
    backgroundColor: Colors.white,
    ...Shadows.sm,
  },
  exportBtn: {
    flexDirection:  'row',
    alignItems:     'center',
    marginTop:      Spacing.lg,
    padding:        Spacing.lg,
    backgroundColor: Colors.black,
    borderRadius:   Radius.md,
    gap:            Spacing.md,
  },
  exportBtnText:  { flex: 1 },
  exportBtnLabel: { fontSize: Typography.fontSizeMD, fontWeight: Typography.fontWeightSemiBold, color: Colors.white },
  exportBtnSub:   { fontSize: Typography.fontSizeXS, color: Colors.grey400, marginTop: 2 },
});

export default ReportsScreen;
