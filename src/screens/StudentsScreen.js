import React, { useEffect } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore from '../store/useStudentStore';
import { GRADES }      from '../constants/classes';
import { ROUTES }      from '../constants/routes';
import { Colors, Typography, Spacing, Radius, Shadows } from '../constants/theme';

const { width } = Dimensions.get('window');
const TILE_SIZE = (width - Spacing.xl * 2 - Spacing.md) / 2;

const StudentsScreen = ({ navigation }) => {
  const { students, loadStudents, countByGrade } = useStudentStore();

  useEffect(() => { loadStudents(); }, []);

  const counts = countByGrade();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="menu" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Students</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate(ROUTES.ADD_STUDENT)}
        >
          <Feather name="user-plus" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>

      <View style={styles.subheader}>
        <Text style={styles.subheaderText}>
          {students.filter((s) => s.status === 'active').length} total students enrolled
        </Text>
      </View>

      {/* Grade Tiles Grid */}
      <FlatList
        data={GRADES}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const count = counts[item.id] || 0;
          return (
            <TouchableOpacity
              style={styles.tile}
              onPress={() =>
                navigation.navigate(ROUTES.CLASS_DETAIL, { grade: item.id, label: item.label })
              }
              activeOpacity={0.75}
            >
              <Text style={styles.tileGrade}>{item.label}</Text>
              <Text style={styles.tileCount}>{count}</Text>
              <Text style={styles.tileCountLabel}>
                {count === 1 ? 'student' : 'students'}
              </Text>
              <Feather
                name="chevron-right"
                size={14}
                color={Colors.grey400}
                style={styles.tileArrow}
              />
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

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
  subheader: {
    paddingHorizontal: Spacing.xl,
    paddingVertical:   Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  subheaderText: {
    fontSize: Typography.fontSizeSM,
    color:    Colors.textDisabled,
  },

  grid: {
    padding: Spacing.xl,
    gap:     Spacing.md,
  },
  row: {
    gap: Spacing.md,
  },
  tile: {
    width:          TILE_SIZE,
    height:         TILE_SIZE * 0.85,
    borderWidth:    1,
    borderColor:    Colors.border,
    borderRadius:   Radius.lg,
    padding:        Spacing.lg,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    ...Shadows.sm,
  },
  tileGrade: {
    fontSize:   Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  tileCount: {
    fontSize:   Typography.fontSizeHero,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
    lineHeight: 38,
  },
  tileCountLabel: {
    fontSize: Typography.fontSizeXS,
    color:    Colors.textDisabled,
  },
  tileArrow: {
    position: 'absolute',
    top:      Spacing.lg,
    right:    Spacing.lg,
  },
});

export default StudentsScreen;
