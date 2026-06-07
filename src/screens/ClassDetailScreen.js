import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useStudentStore from '../store/useStudentStore';
import { ROUTES }      from '../constants/routes';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import EmptyState from '../components/common/EmptyState';

const ClassDetailScreen = ({ navigation, route }) => {
  const { grade, label } = route.params;
  const { studentsByGrade, loadStudents } = useStudentStore();
  const [query, setQuery] = useState('');

  useEffect(() => { loadStudents(); }, []);

  const all      = studentsByGrade(grade);
  const filtered = query.trim()
    ? all.filter((s) =>
        s.personal?.name?.toLowerCase().includes(query.toLowerCase()),
      )
    : all;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="arrow-left" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>{label}</Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate(ROUTES.ADD_STUDENT, { defaultGrade: grade })
          }
        >
          <Feather name="user-plus" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Feather name="search" size={16} color={Colors.grey400} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search student name..."
          placeholderTextColor={Colors.grey400}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Feather name="x" size={16} color={Colors.grey400} />
          </TouchableOpacity>
        )}
      </View>

      {/* Count */}
      <View style={styles.countRow}>
        <Text style={styles.countText}>{filtered.length} students</Text>
      </View>

      {/* Student List */}
      <FlatList
        data={filtered}
        keyExtractor={(s) => s.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon="users"
            title="No students found"
            subtitle={query ? 'Try a different search term.' : 'Add a student to this class.'}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.studentRow}
            onPress={() =>
              navigation.navigate(ROUTES.STUDENT_DETAIL, { studentId: item.id })
            }
            activeOpacity={0.7}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {(item.personal?.name || '?')[0].toUpperCase()}
              </Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.personal?.name}</Text>
              <Text style={styles.sub}>
                {item.parent?.contacts?.[0]?.phone || 'No contact'} · ₹{item.fees?.monthlyAmount || 0}/mo
                {item.status === 'inactive' && ' · Inactive'}
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.grey400} />
          </TouchableOpacity>
        )}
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

  searchBar: {
    flexDirection:     'row',
    alignItems:        'center',
    margin:            Spacing.xl,
    paddingHorizontal: Spacing.md,
    height:            44,
    borderWidth:       1,
    borderColor:       Colors.border,
    borderRadius:      Radius.md,
    gap:               Spacing.sm,
    backgroundColor:   Colors.grey50,
  },
  searchInput: {
    flex:     1,
    fontSize: Typography.fontSizeMD,
    color:    Colors.textPrimary,
  },

  countRow: {
    paddingHorizontal: Spacing.xl,
    marginBottom:      Spacing.sm,
  },
  countText: {
    fontSize: Typography.fontSizeXS,
    color:    Colors.textDisabled,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  list:      { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.xxxl },
  separator: { height: 1, backgroundColor: Colors.border },

  studentRow: {
    flexDirection:  'row',
    alignItems:     'center',
    paddingVertical: Spacing.md,
  },
  avatar: {
    width:          40,
    height:         40,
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
  info:  { flex: 1 },
  name: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textPrimary,
  },
  sub: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: 2,
  },
});

export default ClassDetailScreen;
